import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { AnalysisService, SACRED_PLANES } from "./services";
import { createSession, createRates, createLedgerEntry, getLedgerByUserId } from "./db";
import { interpretVitality } from "./numerology";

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
    analyze: publicProcedure
      .input(z.object({ intention: z.string().min(1) }))
      .mutation(async ({ input }) => {
        const analysis = AnalysisService.runAnalysis(input.intention);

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
     * Interpret vitality number with numerology
     */
    interpretNumerology: publicProcedure
      .input(z.object({ vitalityScore: z.number().min(0).max(100) }))
      .query(({ input }) => {
        return interpretVitality(input.vitalityScore);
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
