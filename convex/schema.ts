import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  gameIds: defineTable({
    // Game ID Info
    uid: v.string(),
    gameId: v.optional(v.string()),
    profileImage: v.optional(v.string()), // Old URL field (backward compatible)
    profileImageId: v.optional(v.id("_storage")), // New storage ID field
    
    // Seller Info
    sellerName: v.string(),
    sellerNumber: v.string(),
    sellerRegion: v.optional(v.string()),
    sellerReason: v.string(),
    
    // Buyer Info
    buyerName: v.optional(v.string()),
    buyerNumber: v.optional(v.string()),
    buyerRegion: v.optional(v.string()),
    buyerReason: v.optional(v.string()),
    buyerInstaId: v.optional(v.string()),
    
    // Account Credentials
    gmailId: v.string(),
    password: v.string(),
    backupGmail: v.optional(v.string()),
    backupPassword: v.optional(v.string()),
    
    // Pricing
    buyingPrice: v.number(),
    expectedSellingPrice: v.number(),
    realSellPrice: v.optional(v.number()),
    
    // Payment Info
    paymentMethod: v.optional(v.union(v.literal("online"), v.literal("cash"))),
    paymentHandler: v.optional(v.union(v.literal("Thilak"), v.literal("Shubam"))),
    paymentNumber: v.optional(v.string()),
    paymentNote: v.optional(v.string()),
    
    // Status
    status: v.union(v.literal("available"), v.literal("sold"), v.literal("reserved"), v.literal("in_progress")),
    
    // Timestamps
    createdAt: v.number(),
    soldAt: v.optional(v.number()),
  })
    .index("by_status", ["status"])
    .index("by_uid", ["uid"]),
});
