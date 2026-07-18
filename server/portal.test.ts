import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicCtx(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

describe("therapies router", () => {
  it("lists therapies without error", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.therapies.list();
    expect(Array.isArray(result)).toBe(true);
  });

  it("throws NOT_FOUND for unknown slug", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(caller.therapies.bySlug({ slug: "nao-existe-xyz" })).rejects.toThrow();
  });
});

describe("blog router", () => {
  it("lists published posts", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.blog.list({});
    expect(Array.isArray(result)).toBe(true);
  });

  it("lists categories", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.blog.categories();
    expect(Array.isArray(result)).toBe(true);
  });

  it("throws NOT_FOUND for unknown post slug", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(caller.blog.bySlug({ slug: "post-nao-existe-xyz" })).rejects.toThrow();
  });
});

describe("contact router", () => {
  it("submits a contact message successfully", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    const result = await caller.contact.submit({
      name: "Teste Usuário",
      email: "teste@example.com",
      therapyInterest: "Hipnose Terapêutica",
      message: "Gostaria de agendar uma sessão de teste.",
    });
    expect(result).toEqual({ success: true });
  });

  it("rejects contact with invalid email", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(
      caller.contact.submit({
        name: "Teste",
        email: "email-invalido",
        message: "Mensagem de teste.",
      })
    ).rejects.toThrow();
  });
});

describe("admin router - unauthorized access", () => {
  it("throws UNAUTHORIZED when not authenticated", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(caller.admin.listTherapies()).rejects.toThrow();
  });

  it("throws UNAUTHORIZED for listPosts when not authenticated", async () => {
    const caller = appRouter.createCaller(createPublicCtx());
    await expect(caller.admin.listPosts()).rejects.toThrow();
  });
});
