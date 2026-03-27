import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";
import { systemRouter } from "./_core/systemRouter";
import { AnalysisService } from "./services";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
  }),

  radionics: router({
    analyze: publicProcedure
      .input(z.object({ intention: z.string() }))
      .mutation(async ({ input }) => {
        const analysis = AnalysisService.runAnalysis(input.intention);
        return {
          sessionId: analysis.sessionId,
          intention: analysis.intention,
          rates: analysis.rates,
          generalVitality: analysis.generalVitality,
          topRate: analysis.topRate,
          planesCount: 6,
        };
      }),
  }),

  botResponse: publicProcedure
    .input(
      z.object({
        userMessage: z.string(),
        vitality: z.number(),
        topRates: z.array(z.number()),
        allRates: z.array(z.number()),
        intention: z.string(),
        conversationHistory: z.array(
          z.object({
            role: z.enum(["user", "bot"]),
            content: z.string(),
          })
        ),
      })
    )
    .mutation(async ({ input }) => {
      const systemPrompt = `You are TicketMaster, an AI assistant for the AetherOne Temple radionics system. 
You help users understand their transmission data, rates, and vitality scores.

Current transmission data:
- Vitality: ${input.vitality}
- Top 5 Rates: ${input.topRates.join(", ")}
- All 24 Rates: ${input.allRates.join(", ")}
- Intention: ${input.intention}

Provide clear, concise explanations about gematria, numerology, and the spiritual meaning of the numbers.
Be respectful and reverent about the sacred nature of this work.
Keep responses brief and focused.`;

      const messages = [
        { role: "system" as const, content: systemPrompt },
        ...input.conversationHistory.map((msg) => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        })),
        { role: "user" as const, content: input.userMessage },
      ];

      try {
        const response = await invokeLLM({
          messages: messages as any,
        });

        const botResponse =
          response.choices?.[0]?.message?.content || "I could not process that request.";

        return {
          success: true,
          data: botResponse,
        };
      } catch (error) {
        console.error("Bot error:", error);
        return {
          success: false,
          data: "I encountered an error. Please try again.",
        };
      }
    }),
});

export type AppRouter = typeof appRouter;
