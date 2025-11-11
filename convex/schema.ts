import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

const applicationTables = {
  documents: defineTable({
    title: v.string(),
    ownerId: v.id("users"),
    isPublic: v.boolean(),
  })
    .index("by_owner", ["ownerId"])
    .index("by_public", ["isPublic"])
    .searchIndex("search_title", {
      searchField: "title",
    }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
