import { pgTable, text, serial, doublePrecision, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  landSize: doublePrecision("land_size").notNull(),
  waterAvailability: doublePrecision("water_availability").notNull(),
  laborAvailability: doublePrecision("labor_availability").notNull(),
});

export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  cropName: text("crop_name").notNull(),
  yield: doublePrecision("yield").notNull(), // tonnes/acre
  presentPrice: doublePrecision("present_price").notNull(), // ₹/tonne
  futurePrice: doublePrecision("future_price").notNull(),
  costOfCultivation: doublePrecision("cost_of_cultivation").notNull(),
  landUsed: doublePrecision("land_used").notNull(),
  netProfit: doublePrecision("net_profit").notNull(),
  roi: doublePrecision("roi").notNull(),
  npv: doublePrecision("npv").notNull(),
  date: timestamp("date").defaultNow().notNull(),
});

export const marketplaceListings = pgTable("marketplace_listings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  cropName: text("crop_name").notNull(),
  quantity: doublePrecision("quantity").notNull(),
  expectedPrice: doublePrecision("expected_price").notNull(),
  imageUrl: text("image_url"),
  status: text("status").default('active').notNull(), // active, sold
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const schemes = pgTable("schemes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  eligibility: text("eligibility").notNull(),
  benefits: text("benefits").notNull(),
  state: text("state").notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  marketplaceListings: many(marketplaceListings),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));

export const marketplaceListingsRelations = relations(marketplaceListings, ({ one }) => ({
  user: one(users, {
    fields: [marketplaceListings.userId],
    references: [users.id],
  }),
}));

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertSessionSchema = createInsertSchema(sessions).omit({ id: true, date: true });
export const insertMarketplaceListingSchema = createInsertSchema(marketplaceListings).omit({ id: true, createdAt: true });
export const insertSchemeSchema = createInsertSchema(schemes).omit({ id: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UserResponse = Omit<User, 'password'>; // Don't leak passwords

export type Session = typeof sessions.$inferSelect;
export type InsertSession = z.infer<typeof insertSessionSchema>;

export type MarketplaceListing = typeof marketplaceListings.$inferSelect;
export type InsertMarketplaceListing = z.infer<typeof insertMarketplaceListingSchema>;

export type Scheme = typeof schemes.$inferSelect;
export type InsertScheme = z.infer<typeof insertSchemeSchema>;
