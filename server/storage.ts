import { db } from "./db";
import { apps, type InsertApp, type App } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getApps(): Promise<App[]>;
  getApp(id: number): Promise<App | undefined>;
  createApp(app: InsertApp): Promise<App>;
}

export class DatabaseStorage implements IStorage {
  async getApps(): Promise<App[]> {
    return await db.select().from(apps).orderBy(desc(apps.createdAt));
  }

  async getApp(id: number): Promise<App | undefined> {
    const [app] = await db.select().from(apps).where(eq(apps.id, id));
    return app;
  }

  async createApp(insertApp: InsertApp): Promise<App> {
    const [app] = await db.insert(apps).values(insertApp).returning();
    return app;
  }
}

export const storage = new DatabaseStorage();
