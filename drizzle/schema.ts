import { boolean, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Analysis sessions – each time a user offers an intention
 */
export const sessions = mysqlTable("sessions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  sessionId: varchar("sessionId", { length: 32 }).notNull().unique(), // MD5 hash
  intention: text("intention").notNull(),
  generalVitality: int("generalVitality").notNull(),
  topRateId: int("topRateId"), // Reference to top rate
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Session = typeof sessions.$inferSelect;
export type InsertSession = typeof sessions.$inferInsert;

/**
 * Individual rates generated during analysis
 */
export const rates = mysqlTable("rates", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull().references(() => sessions.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 64 }).notNull(),
  signature: int("signature").notNull(),
  energeticValue: int("energeticValue").notNull(),
  rank: int("rank").notNull(), // 1-24 based on energetic value
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Rate = typeof rates.$inferSelect;
export type InsertRate = typeof rates.$inferInsert;

/**
 * Sacred ledger – records of all broadcasts/transmissions
 */
export const ledger = mysqlTable("ledger", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  sessionId: int("sessionId").notNull().references(() => sessions.id, { onDelete: "cascade" }),
  action: varchar("action", { length: 32 }).notNull(), // "BROADCAST", "ANALYSIS", etc.
  intention: text("intention").notNull(),
  generalVitality: int("generalVitality").notNull(),
  topRate: varchar("topRate", { length: 128 }).notNull(), // "Chakra-9770" format
  durationSeconds: int("durationSeconds"), // For broadcasts
  rateCount: int("rateCount").notNull(), // How many rates were transmitted
  planesAligned: boolean("planesAligned").default(true).notNull(),
  status: varchar("status", { length: 32 }).default("SANCTIFIED").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LedgerEntry = typeof ledger.$inferSelect;
export type InsertLedgerEntry = typeof ledger.$inferInsert;
