import { db } from "./db";
import {
  users, sessions, marketplaceListings, schemes,
  type User, type InsertUser,
  type Session, type InsertSession,
  type MarketplaceListing, type InsertMarketplaceListing,
  type Scheme, type InsertScheme
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Sessions
  getSessions(userId: number): Promise<Session[]>;
  createSession(userId: number, session: Omit<InsertSession, "userId">): Promise<Session>;
  
  // Marketplace
  getMarketplaceListings(): Promise<MarketplaceListing[]>;
  createMarketplaceListing(userId: number, listing: Omit<InsertMarketplaceListing, "userId">): Promise<MarketplaceListing>;
  
  // Schemes
  getSchemes(): Promise<Scheme[]>;
  createScheme(scheme: InsertScheme): Promise<Scheme>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getSessions(userId: number): Promise<Session[]> {
    return await db.select().from(sessions).where(eq(sessions.userId, userId)).orderBy(sessions.date);
  }

  async createSession(userId: number, session: Omit<InsertSession, "userId">): Promise<Session> {
    const [newSession] = await db.insert(sessions).values({ ...session, userId }).returning();
    return newSession;
  }

  async getMarketplaceListings(): Promise<MarketplaceListing[]> {
    return await db.select().from(marketplaceListings).where(eq(marketplaceListings.status, 'active'));
  }

  async createMarketplaceListing(userId: number, listing: Omit<InsertMarketplaceListing, "userId">): Promise<MarketplaceListing> {
    const [newListing] = await db.insert(marketplaceListings).values({ ...listing, userId, status: 'active' }).returning();
    return newListing;
  }

  async getSchemes(): Promise<Scheme[]> {
    return await db.select().from(schemes);
  }

  async createScheme(scheme: InsertScheme): Promise<Scheme> {
    const [newScheme] = await db.insert(schemes).values(scheme).returning();
    return newScheme;
  }
}

export const storage = new DatabaseStorage();
