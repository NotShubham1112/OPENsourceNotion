import { components } from "./_generated/api";
import { ProsemirrorSync } from "@convex-dev/prosemirror-sync";
import { getAuthUserId } from "@convex-dev/auth/server";
import { DataModel, Id } from "./_generated/dataModel";
import { GenericQueryCtx, GenericMutationCtx } from "convex/server";

const prosemirrorSync = new ProsemirrorSync(components.prosemirrorSync);

async function checkPermissions(
  ctx: GenericQueryCtx<DataModel> | GenericMutationCtx<DataModel>,
  id: string
) {
  const userId = await getAuthUserId(ctx);
  if (!userId) {
    throw new Error("Not authenticated");
  }

  // Cast string → Convex document ID
  const document = await ctx.db.get(id as Id<"documents">);
  if (!document) {
    throw new Error("Document not found");
  }

  if (!document.isPublic && document.ownerId !== userId) {
    throw new Error("Unauthorized");
  }
}

export const {
  getSnapshot,
  submitSnapshot,
  latestVersion,
  getSteps,
  submitSteps,
} = prosemirrorSync.syncApi<DataModel>({
  checkRead: checkPermissions,
  checkWrite: checkPermissions,
});
