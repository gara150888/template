import { z } from "zod";
import { db } from "@/db";
import { profile } from "@/db/schema";
import { createTRPCRouter, protectedProcedure } from "../init";
import { nanoid } from "nanoid";

export const appRouter = createTRPCRouter({
  user: createTRPCRouter({
    getProfile: protectedProcedure.query(({ ctx }) => {
      return { user: ctx.user };
    }),
  }),
  profile: createTRPCRouter({
    get: protectedProcedure
      .query(async ({ ctx }) => {
        const profile = await db.query.profile.findMany({
          where: (profile, { eq }) => eq(profile.userId, ctx.user.id),
        });
        if (profile.length === 0) return null;
        return profile;
      }),
    create: protectedProcedure
      .input(
        z.object({
          name: z.string(),
          profileImage: z.string().optional(),
          bannerImage: z.string().optional(),
          bio: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const createdProfile = await db
          .insert(profile)
          .values({
            id: nanoid(),
            userId: ctx.user.id,
            name: input.name,
            profileImage: input.profileImage,
            bannerImage: input.bannerImage,
            bio: input.bio,
          })
          .returning();

        return createdProfile;
      })
  }),
});

export type AppRouter = typeof appRouter;
