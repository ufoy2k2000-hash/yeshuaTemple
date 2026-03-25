import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { AnalysisService, SACRED_PLANES } from "./services";
import { createSession, createRates, createLedgerEntry, getLedgerByUserId } from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  radionics: router({
    /**
     * Run analysis on an intention
     */
    analyze: protectedProcedure
      .input(z.object({ intention: z.string().min(1) }))
      .mutation(async ({ ctx, input }) => {
        const analysis = AnalysisService.runAnalysis(input.intention);

        // Create session in database
        await createSession({
          userId: ctx.user.id,
          sessionId: analysis.sessionId,
          intention: input.intention,
          generalVitality: analysis.generalVitality,
        });

        return {
          sessionId: analysis.sessionId,
          intention: analysis.intention,
          rates: analysis.rates,
          generalVitality: analysis.generalVitality,
          topRate: analysis.topRate,
          planesCount: SACRED_PLANES.length,
        };
      }),

    /**
     * Broadcast transmission - record in ledger
     */
    broadcast: protectedProcedure
      .input(
        z.object({
          sessionId: z.string(),
          intention: z.string(),
          generalVitality: z.number(),
          topRate: z.string(),
          durationMinutes: z.number().min(0.1),
          rateCount: z.number().min(1).max(24),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const durationSeconds = Math.floor(input.durationMinutes * 60);

        // Record in ledger
        await createLedgerEntry({
          userId: ctx.user.id,
          sessionId: 1, // Placeholder - in production would link to actual session
          action: "BROADCAST",
          intention: input.intention,
          generalVitality: input.generalVitality,
          topRate: input.topRate,
          durationSeconds,
          rateCount: input.rateCount,
          planesAligned: true,
          status: "SANCTIFIED",
        });

        return {
          success: true,
          message: "Transmission recorded in the Sacred Ledger",
        };
      }),

    /**
     * Get ledger history for current user
     */
    getLedger: protectedProcedure
      .input(z.object({ limit: z.number().min(1).max(100).default(50) }))
      .query(async ({ ctx, input }) => {
        const ledgerEntries = await getLedgerByUserId(ctx.user.id, input.limit);
        return ledgerEntries;
      }),

    /**
     * Get sacred planes
     */
    getPlanesAlignment: publicProcedure.query(() => {
      return SACRED_PLANES;
    }),
  }),
});

export type AppRouter = typeof appRouter;
