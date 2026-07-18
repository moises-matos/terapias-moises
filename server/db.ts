import { and, desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertBlogCategory,
  InsertBlogPost,
  InsertContactMessage,
  InsertTherapy,
  InsertUser,
  blogCategories,
  blogPosts,
  contactMessages,
  therapies,
  users,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ── Therapies ──────────────────────────────────────────────────────────────
export async function listTherapies(includeUnpublished = false) {
  const db = await getDb();
  if (!db) return [];
  if (includeUnpublished) {
    return db.select().from(therapies).orderBy(therapies.sortOrder, therapies.name);
  }
  return db
    .select()
    .from(therapies)
    .where(eq(therapies.published, true))
    .orderBy(therapies.sortOrder, therapies.name);
}

export async function getTherapyBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(therapies).where(eq(therapies.slug, slug)).limit(1);
  return result[0];
}

export async function getTherapyById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(therapies).where(eq(therapies.id, id)).limit(1);
  return result[0];
}

export async function createTherapy(data: InsertTherapy) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(therapies).values(data);
  return result;
}

export async function updateTherapy(id: number, data: Partial<InsertTherapy>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(therapies).set(data).where(eq(therapies.id, id));
}

export async function deleteTherapy(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(therapies).where(eq(therapies.id, id));
}

// ── Blog Categories ────────────────────────────────────────────────────────
export async function listBlogCategories() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(blogCategories).orderBy(blogCategories.name);
}

export async function createBlogCategory(data: InsertBlogCategory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(blogCategories).values(data);
}

export async function deleteBlogCategory(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(blogCategories).where(eq(blogCategories.id, id));
}

// ── Blog Posts ─────────────────────────────────────────────────────────────
export async function listBlogPosts(opts: {
  includeUnpublished?: boolean;
  categoryId?: number;
  therapySlug?: string;
  limit?: number;
} = {}) {
  const db = await getDb();
  if (!db) return [];
  const conditions = [];
  if (!opts.includeUnpublished) conditions.push(eq(blogPosts.published, true));
  if (opts.categoryId) conditions.push(eq(blogPosts.categoryId, opts.categoryId));
  if (opts.therapySlug) conditions.push(eq(blogPosts.therapySlug, opts.therapySlug));
  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const base = db
    .select()
    .from(blogPosts)
    .where(where)
    .orderBy(desc(blogPosts.publishedAt), desc(blogPosts.createdAt));
  if (opts.limit) return base.limit(opts.limit);
  return base;
}

export async function getBlogPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  return result[0];
}

export async function getBlogPostById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  return result[0];
}

export async function createBlogPost(data: InsertBlogPost) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(blogPosts).values(data);
}

export async function updateBlogPost(id: number, data: Partial<InsertBlogPost>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(blogPosts).set(data).where(eq(blogPosts.id, id));
}

export async function deleteBlogPost(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(blogPosts).where(eq(blogPosts.id, id));
}

// ── Contact Messages ───────────────────────────────────────────────────────
export async function createContactMessage(data: InsertContactMessage) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(contactMessages).values(data);
}

export async function listContactMessages() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
}

export async function markContactMessageRead(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(contactMessages).set({ read: true }).where(eq(contactMessages.id, id));
}

export async function deleteContactMessage(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
}
