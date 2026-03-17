import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Create a new game ID entry
export const create = mutation({
  args: {
    uid: v.string(),
    gameId: v.optional(v.string()),
    profileImageId: v.optional(v.id("_storage")),
    sellerName: v.string(),
    sellerNumber: v.string(),
    sellerRegion: v.optional(v.string()),
    sellerReason: v.string(),
    gmailId: v.string(),
    password: v.string(),
    backupGmail: v.optional(v.string()),
    backupPassword: v.optional(v.string()),
    buyingPrice: v.number(),
    expectedSellingPrice: v.number(),
  },
  handler: async (ctx, args) => {
    const gameId = await ctx.db.insert("gameIds", {
      ...args,
      status: "available",
      createdAt: Date.now(),
    });
    return gameId;
  },
});

// Get all game IDs
export const list = query({
  args: {
    status: v.optional(v.union(v.literal("available"), v.literal("sold"), v.literal("reserved"), v.literal("in_progress"))),
  },
  handler: async (ctx, args) => {
    if (args.status !== undefined) {
      return await ctx.db
        .query("gameIds")
        .withIndex("by_status", (q) => q.eq("status", args.status!))
        .order("desc")
        .collect();
    }
    return await ctx.db.query("gameIds").order("desc").collect();
  },
});

// Get a single game ID
export const get = query({
  args: { id: v.id("gameIds") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Update game ID
export const update = mutation({
  args: {
    id: v.id("gameIds"),
    uid: v.optional(v.string()),
    gameId: v.optional(v.string()),
    profileImageId: v.optional(v.id("_storage")),
    sellerName: v.optional(v.string()),
    sellerNumber: v.optional(v.string()),
    sellerRegion: v.optional(v.string()),
    sellerReason: v.optional(v.string()),
    buyerName: v.optional(v.string()),
    buyerNumber: v.optional(v.string()),
    buyerRegion: v.optional(v.string()),
    buyerReason: v.optional(v.string()),
    buyerInstaId: v.optional(v.string()),
    gmailId: v.optional(v.string()),
    password: v.optional(v.string()),
    backupGmail: v.optional(v.string()),
    backupPassword: v.optional(v.string()),
    buyingPrice: v.optional(v.number()),
    expectedSellingPrice: v.optional(v.number()),
    realSellPrice: v.optional(v.number()),
    paymentMethod: v.optional(v.union(v.literal("online"), v.literal("cash"))),
    paymentHandler: v.optional(v.union(v.literal("Thilak"), v.literal("Shubam"))),
    paymentNumber: v.optional(v.string()),
    paymentNote: v.optional(v.string()),
    status: v.optional(v.union(v.literal("available"), v.literal("sold"), v.literal("reserved"), v.literal("in_progress"))),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

// Mark as sold
export const markAsSold = mutation({
  args: {
    id: v.id("gameIds"),
    buyerName: v.string(),
    buyerNumber: v.string(),
    buyerRegion: v.optional(v.string()),
    buyerReason: v.string(),
    buyerInstaId: v.optional(v.string()),
    realSellPrice: v.number(),
    paymentMethod: v.union(v.literal("online"), v.literal("cash")),
    paymentHandler: v.union(v.literal("Thilak"), v.literal("Shubam")),
    paymentNumber: v.optional(v.string()),
    paymentNote: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...saleInfo } = args;
    await ctx.db.patch(id, {
      ...saleInfo,
      status: "sold",
      soldAt: Date.now(),
    });
  },
});

// Change status (for in_progress, reserved, etc.)
export const changeStatus = mutation({
  args: {
    id: v.id("gameIds"),
    status: v.union(v.literal("available"), v.literal("sold"), v.literal("reserved"), v.literal("in_progress")),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});

// Delete game ID
export const remove = mutation({
  args: { id: v.id("gameIds") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
