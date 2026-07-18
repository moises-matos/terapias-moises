import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import * as db from "./db";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
  return next({ ctx });
});

const therapyInput = z.object({
  slug: z.string().min(1).max(128),
  name: z.string().min(1).max(128),
  tagline: z.string().max(255).optional().nullable(),
  description: z.string().optional().nullable(),
  howItWorks: z.string().optional().nullable(),
  benefits: z.string().optional().nullable(),
  indications: z.string().optional().nullable(),
  faq: z.string().optional().nullable(),
  iconName: z.string().max(64).optional().nullable(),
  coverImage: z.string().max(512).optional().nullable(),
  sortOrder: z.number().int().optional(),
  published: z.boolean().optional(),
});

const blogPostInput = z.object({
  slug: z.string().min(1).max(255),
  title: z.string().min(1).max(255),
  excerpt: z.string().optional().nullable(),
  content: z.string().optional().nullable(),
  coverImage: z.string().max(512).optional().nullable(),
  categoryId: z.number().int().optional().nullable(),
  therapySlug: z.string().max(128).optional().nullable(),
  tags: z.string().optional().nullable(),
  metaTitle: z.string().max(255).optional().nullable(),
  metaDescription: z.string().optional().nullable(),
  published: z.boolean().optional(),
});

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  therapies: router({
    list: publicProcedure.query(() => db.listTherapies()),
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const therapy = await db.getTherapyBySlug(input.slug);
        if (!therapy || !therapy.published) throw new TRPCError({ code: "NOT_FOUND" });
        return therapy;
      }),
  }),

  blog: router({
    list: publicProcedure
      .input(
        z
          .object({
            categoryId: z.number().int().optional(),
            therapySlug: z.string().max(128).optional(),
            limit: z.number().int().optional(),
          })
          .optional()
      )
      .query(({ input }) =>
        db.listBlogPosts({
          categoryId: input?.categoryId,
          therapySlug: input?.therapySlug,
          limit: input?.limit,
        })
      ),
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const post = await db.getBlogPostBySlug(input.slug);
        if (!post || !post.published) throw new TRPCError({ code: "NOT_FOUND" });
        return post;
      }),
    categories: publicProcedure.query(() => db.listBlogCategories()),
  }),

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1).max(128),
          email: z.string().email().max(320),
          therapyInterest: z.string().max(128).optional(),
          message: z.string().min(1).max(5000),
        })
      )
      .mutation(async ({ input }) => {
        await db.createContactMessage(input);
        // Notify the owner about the new contact (best-effort)
        try {
          await notifyOwner({
            title: `Novo contato de ${input.name}`,
            content: `Terapia de interesse: ${input.therapyInterest || "Não informada"}\nE-mail: ${input.email}\n\n${input.message}`,
          });
        } catch (e) {
          console.warn("[Contact] Failed to notify owner:", e);
        }
        return { success: true } as const;
      }),
  }),

  admin: router({
    // Therapies management
    listTherapies: adminProcedure.query(() => db.listTherapies(true)),
    getTherapy: adminProcedure
      .input(z.object({ id: z.number().int() }))
      .query(async ({ input }) => {
        const therapy = await db.getTherapyById(input.id);
        if (!therapy) throw new TRPCError({ code: "NOT_FOUND" });
        return therapy;
      }),
    createTherapy: adminProcedure.input(therapyInput).mutation(async ({ input }) => {
      await db.createTherapy(input);
      return { success: true } as const;
    }),
    updateTherapy: adminProcedure
      .input(therapyInput.partial().extend({ id: z.number().int() }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await db.updateTherapy(id, data);
        return { success: true } as const;
      }),
    deleteTherapy: adminProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input }) => {
        await db.deleteTherapy(input.id);
        return { success: true } as const;
      }),

    // Blog posts management
    listPosts: adminProcedure.query(() => db.listBlogPosts({ includeUnpublished: true })),
    getPost: adminProcedure
      .input(z.object({ id: z.number().int() }))
      .query(async ({ input }) => {
        const post = await db.getBlogPostById(input.id);
        if (!post) throw new TRPCError({ code: "NOT_FOUND" });
        return post;
      }),
    createPost: adminProcedure.input(blogPostInput).mutation(async ({ input }) => {
      await db.createBlogPost({
        ...input,
        publishedAt: input.published ? new Date() : null,
      });
      return { success: true } as const;
    }),
    updatePost: adminProcedure
      .input(blogPostInput.partial().extend({ id: z.number().int() }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        const existing = await db.getBlogPostById(id);
        if (!existing) throw new TRPCError({ code: "NOT_FOUND" });
        const patch: Record<string, unknown> = { ...data };
        if (data.published === true && !existing.publishedAt) {
          patch.publishedAt = new Date();
        }
        await db.updateBlogPost(id, patch);
        return { success: true } as const;
      }),
    deletePost: adminProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input }) => {
        await db.deleteBlogPost(input.id);
        return { success: true } as const;
      }),

    // Categories management
    createCategory: adminProcedure
      .input(z.object({ slug: z.string().min(1).max(128), name: z.string().min(1).max(128), description: z.string().optional().nullable() }))
      .mutation(async ({ input }) => {
        await db.createBlogCategory(input);
        return { success: true } as const;
      }),
    deleteCategory: adminProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input }) => {
        await db.deleteBlogCategory(input.id);
        return { success: true } as const;
      }),

    // Contact messages
    listMessages: adminProcedure.query(() => db.listContactMessages()),
    markMessageRead: adminProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input }) => {
        await db.markContactMessageRead(input.id);
        return { success: true } as const;
      }),
    deleteMessage: adminProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input }) => {
        await db.deleteContactMessage(input.id);
        return { success: true } as const;
      }),
  }),
});

export type AppRouter = typeof appRouter;
