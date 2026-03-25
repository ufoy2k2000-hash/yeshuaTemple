import crypto from "crypto";
import { InsertRate } from "../drizzle/schema";
import {
  generateRatesFromGrandFormula,
  calculateGeneralVitality,
  getBrainResonanceData,
} from "./grandFormula";

/**
 * Sacred Planes of Alignment
 */
export const SACRED_PLANES = [
  "ATMIC BODY (Spirit)",
  "BUDDHIC BODY (Soul)",
  "CAUSAL BODY (Higher Mind)",
  "MENTAL BODY (Intellect)",
  "ASTRAL BODY (Heart)",
  "PHYSICAL BODY (Will)",
];

/**
 * Grand Formula Service – generates rates using quantum-conscious mathematics
 * A = â† · e^(-iĤt)(|0⟩ + P(∅))
 *
 * This is the heart of AetherOne Temple:
 * - Gematria: intention text converted to numeric values
 * - Hamiltonian: brain region resonance (hypothalamus, prefrontal cortex, amygdala, etc.)
 * - Vacuum state: base quantum potential
 * - Creation operator: actualization of rates from potential
 */
export class GrandFormulaService {
  /**
   * Generate 24 rates using the Grand Formula
   * Each rate emerges from the actualization of intention through quantum mechanics
   */
  static generateRates(intention: string): Array<{
    name: string;
    signature: number;
    energeticValue: number;
  }> {
    return generateRatesFromGrandFormula(intention);
  }

  /**
   * Get brain resonance data for visualization
   * Shows how the intention resonates with different brain regions
   */
  static getBrainResonance(intention: string) {
    return getBrainResonanceData(intention);
  }
}

/**
 * Analysis Service – performs radionics analysis
 */
export interface AnalysisResult {
  sessionId: string;
  intention: string;
  rates: Array<{
    name: string;
    signature: number;
    energeticValue: number;
    rank: number;
  }>;
  generalVitality: number;
  topRate: { name: string; signature: number; energeticValue: number };
  brainResonance: {
    hypothalamus: number;
    prefrontalCortex: number;
    amygdala: number;
    hippocampus: number;
    cerebellum: number;
    brainStem: number;
  };
}

export class AnalysisService {
  /**
   * Run analysis on an intention using the Grand Formula
   */
  static runAnalysis(intention: string): AnalysisResult {
    const sessionId = crypto.randomBytes(8).toString("hex");

    // Generate 24 rates using Grand Formula
    const generatedRates = GrandFormulaService.generateRates(intention);

    // Sort by energetic value (descending)
    const sortedRates = generatedRates.sort(
      (a, b) => b.energeticValue - a.energeticValue
    );

    // Add rank
    const ratesWithRank = sortedRates.map((rate, index) => ({
      ...rate,
      rank: index + 1,
    }));

    // Calculate General Vitality using Grand Formula
    const generalVitality = calculateGeneralVitality(generatedRates);

    // Get brain resonance data
    const brainResonance = GrandFormulaService.getBrainResonance(intention);

    return {
      sessionId,
      intention,
      rates: ratesWithRank,
      generalVitality,
      topRate: ratesWithRank[0],
      brainResonance,
    };
  }
}

/**
 * Convert analysis result to database rates
 */
export function analysisRatesToDbRates(
  sessionId: number,
  rates: AnalysisResult["rates"]
): InsertRate[] {
  return rates.map((rate) => ({
    sessionId,
    name: rate.name,
    signature: rate.signature,
    energeticValue: rate.energeticValue,
    rank: rate.rank,
  }));
}

/**
 * Format rate as string (e.g., "Vitality-7234")
 */
export function formatRate(name: string, signature: number): string {
  return `${name}-${signature}`;
}
