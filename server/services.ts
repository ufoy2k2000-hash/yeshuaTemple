import crypto from "crypto";
import { InsertRate } from "../drizzle/schema";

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
 * Base rate names for Hotbits generation
 */
export const BASE_RATE_NAMES = [
  "Balance",
  "Vitality",
  "Clarity",
  "Protection",
  "Amplification",
  "Harmony",
  "Release",
  "Connection",
  "Power",
  "Truth",
  "Healing",
  "Grounding",
  "Activation",
  "Neutralization",
  "Acceleration",
  "Resonance",
  "Frequency",
  "Chakra",
  "Meridian",
  "Aura",
];

/**
 * Hotbits Service – generates rates using timing-based randomness
 */
export class HotbitsService {
  /**
   * Generate 24 rates with timing-based randomness
   */
  static generateRates(count: number = 24): Array<{ name: string; signature: number }> {
    const seed = Math.floor(Date.now() * 1e9) % (2 ** 32);
    const rates: Array<{ name: string; signature: number }> = [];

    for (let i = 0; i < count; i++) {
      // Pseudo-random selection using seed + index
      const nameIndex = (seed + i * 7) % BASE_RATE_NAMES.length;
      let signature = Math.abs(((seed * (i + 1)) ^ (seed >> (i % 16))) % 9000) + 1000;
      // Ensure signature stays in 1000-9999 range
      signature = Math.min(9999, Math.max(1000, signature));

      rates.push({
        name: BASE_RATE_NAMES[nameIndex],
        signature,
      });
    }

    return rates;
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
}

export class AnalysisService {
  /**
   * Run analysis on an intention
   */
  static runAnalysis(intention: string): AnalysisResult {
    const sessionId = crypto.randomBytes(8).toString("hex");

    // Generate 24 base rates
    const baseRates = HotbitsService.generateRates(24);

    // Calculate energetic values for each rate
    const seed = Math.floor(Date.now() * 1e9) % (2 ** 32);
    const ratesWithValues = baseRates.map((rate, index) => {
      // Hash-based energetic value calculation
      const hash = crypto.createHash("md5").update(rate.name + rate.signature).digest("hex");
      const hashValue = parseInt(hash.substring(0, 8), 16);
      let energeticValue = (Math.abs(hashValue ^ seed) % 1200) + 11;

      // Add some randomness
      if (Math.random() > 0.6) {
        energeticValue += Math.floor(Math.random() * 200);
      }

      energeticValue = Math.min(energeticValue, 1200);

      return {
        ...rate,
        energeticValue,
      };
    });

    // Sort by energetic value (descending)
    const sortedRates = ratesWithValues.sort((a, b) => b.energeticValue - a.energeticValue);

    // Add rank
    const ratesWithRank = sortedRates.map((rate, index) => ({
      ...rate,
      rank: index + 1,
    }));

    // Calculate General Vitality
    const generalVitality = Math.floor(
      ratesWithValues.reduce((sum, r) => sum + r.energeticValue, 0) / ratesWithValues.length
    );

    return {
      sessionId,
      intention,
      rates: ratesWithRank,
      generalVitality,
      topRate: ratesWithRank[0],
    };
  }
}

/**
 * Convert analysis result to database rates
 */
export function analysisRatesToDbRates(sessionId: number, rates: AnalysisResult["rates"]): InsertRate[] {
  return rates.map((rate) => ({
    sessionId,
    name: rate.name,
    signature: rate.signature,
    energeticValue: rate.energeticValue,
    rank: rate.rank,
  }));
}

/**
 * Format rate as string (e.g., "Chakra-9770")
 */
export function formatRate(name: string, signature: number): string {
  return `${name}-${signature}`;
}
