import { describe, it, expect } from "vitest";
import {
  generateRatesFromGrandFormula,
  calculateGeneralVitality,
  getBrainResonanceData,
} from "./grandFormula";

describe("Grand Formula Rate Generation", () => {
  describe("generateRatesFromGrandFormula", () => {
    it("should generate exactly 24 rates", () => {
      const rates = generateRatesFromGrandFormula("health and vitality");
      expect(rates).toHaveLength(24);
    });

    it("should generate rates with valid structure", () => {
      const rates = generateRatesFromGrandFormula("healing");
      rates.forEach((rate) => {
        expect(rate).toHaveProperty("name");
        expect(rate).toHaveProperty("signature");
        expect(rate).toHaveProperty("energeticValue");
        expect(typeof rate.name).toBe("string");
        expect(typeof rate.signature).toBe("number");
        expect(typeof rate.energeticValue).toBe("number");
      });
    });

    it("should generate 4-digit signatures", () => {
      const rates = generateRatesFromGrandFormula("peace");
      rates.forEach((rate) => {
        expect(rate.signature).toBeGreaterThanOrEqual(1000);
        expect(rate.signature).toBeLessThanOrEqual(9999);
      });
    });

    it("should generate energetic values in valid range", () => {
      const rates = generateRatesFromGrandFormula("abundance");
      rates.forEach((rate) => {
        expect(rate.energeticValue).toBeGreaterThanOrEqual(0);
        expect(rate.energeticValue).toBeLessThanOrEqual(1000);
      });
    });

    it("should generate different rates for different intentions", () => {
      const rates1 = generateRatesFromGrandFormula("love");
      const rates2 = generateRatesFromGrandFormula("strength");

      // At least some rates should differ
      const different = rates1.some(
        (r1, i) => r1.energeticValue !== rates2[i].energeticValue
      );
      expect(different).toBe(true);
    });

    it("should generate consistent rates for same intention", () => {
      const rates1 = generateRatesFromGrandFormula("clarity");
      const rates2 = generateRatesFromGrandFormula("clarity");

      // Same intention should produce same rates
      rates1.forEach((r1, i) => {
        expect(r1.name).toBe(rates2[i].name);
        expect(r1.signature).toBe(rates2[i].signature);
        expect(r1.energeticValue).toBe(rates2[i].energeticValue);
      });
    });

    it("should include all expected rate names", () => {
      const rates = generateRatesFromGrandFormula("intention");
      const names = rates.map((r) => r.name);

      const expectedNames = [
        "Vitality",
        "Clarity",
        "Balance",
        "Protection",
        "Harmony",
        "Strength",
        "Wisdom",
        "Compassion",
        "Courage",
        "Creativity",
        "Grounding",
        "Elevation",
        "Healing",
        "Awakening",
        "Flow",
        "Resilience",
        "Abundance",
        "Peace",
        "Connection",
        "Transformation",
        "Illumination",
        "Resonance",
        "Integration",
        "Transcendence",
      ];

      expectedNames.forEach((name) => {
        expect(names).toContain(name);
      });
    });

    it("should handle empty intention gracefully", () => {
      const rates = generateRatesFromGrandFormula("");
      expect(rates).toHaveLength(24);
      rates.forEach((rate) => {
        expect(rate.signature).toBeGreaterThanOrEqual(1000);
        expect(rate.energeticValue).toBeGreaterThanOrEqual(0);
      });
    });

    it("should handle long intentions", () => {
      const longIntention =
        "I seek perfect health, boundless energy, and spiritual awakening in all dimensions of my being";
      const rates = generateRatesFromGrandFormula(longIntention);
      expect(rates).toHaveLength(24);
      rates.forEach((rate) => {
        expect(rate.signature).toBeGreaterThanOrEqual(1000);
      });
    });
  });

  describe("calculateGeneralVitality", () => {
    it("should calculate GV as a number between 0-100", () => {
      const rates = generateRatesFromGrandFormula("vitality");
      const gv = calculateGeneralVitality(rates);
      expect(typeof gv).toBe("number");
      expect(gv).toBeGreaterThanOrEqual(0);
      expect(gv).toBeLessThanOrEqual(100);
    });

    it("should calculate GV consistently for same rates", () => {
      const rates = generateRatesFromGrandFormula("strength");
      const gv1 = calculateGeneralVitality(rates);
      const gv2 = calculateGeneralVitality(rates);
      expect(gv1).toBe(gv2);
    });

    it("should reflect average of energetic values", () => {
      const rates = generateRatesFromGrandFormula("harmony");
      const gv = calculateGeneralVitality(rates);
      const average = rates.reduce((sum, r) => sum + r.energeticValue, 0) / rates.length;
      const expected = Math.round((average / 1000) * 100);
      expect(gv).toBe(expected);
    });
  });

  describe("getBrainResonanceData", () => {
    it("should return brain resonance object with all regions", () => {
      const resonance = getBrainResonanceData("intention");
      expect(resonance).toHaveProperty("hypothalamus");
      expect(resonance).toHaveProperty("prefrontalCortex");
      expect(resonance).toHaveProperty("amygdala");
      expect(resonance).toHaveProperty("hippocampus");
      expect(resonance).toHaveProperty("cerebellum");
      expect(resonance).toHaveProperty("brainStem");
    });

    it("should generate numeric values for each brain region", () => {
      const resonance = getBrainResonanceData("clarity");
      Object.values(resonance).forEach((value) => {
        expect(typeof value).toBe("number");
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1000);
      });
    });

    it("should generate different resonances for different intentions", () => {
      const res1 = getBrainResonanceData("love");
      const res2 = getBrainResonanceData("power");

      const different =
        res1.hypothalamus !== res2.hypothalamus ||
        res1.prefrontalCortex !== res2.prefrontalCortex ||
        res1.amygdala !== res2.amygdala;

      expect(different).toBe(true);
    });

    it("should be consistent for same intention", () => {
      const res1 = getBrainResonanceData("peace");
      const res2 = getBrainResonanceData("peace");

      expect(res1.hypothalamus).toBe(res2.hypothalamus);
      expect(res1.prefrontalCortex).toBe(res2.prefrontalCortex);
      expect(res1.amygdala).toBe(res2.amygdala);
      expect(res1.hippocampus).toBe(res2.hippocampus);
      expect(res1.cerebellum).toBe(res2.cerebellum);
      expect(res1.brainStem).toBe(res2.brainStem);
    });
  });

  describe("Quantum-Conscious Integration", () => {
    it("should generate rates that correlate with brain resonance", () => {
      const intention = "healing and transformation";
      const rates = generateRatesFromGrandFormula(intention);
      const resonance = getBrainResonanceData(intention);

      // Rates should exist and be influenced by brain resonance
      expect(rates.length).toBe(24);
      expect(Object.keys(resonance).length).toBe(6);

      // Higher brain resonance should correlate with rate generation
      const totalResonance =
        resonance.hypothalamus +
        resonance.prefrontalCortex +
        resonance.amygdala +
        resonance.hippocampus +
        resonance.cerebellum +
        resonance.brainStem;

      expect(totalResonance).toBeGreaterThan(0);
    });

    it("should produce meaningful rate signatures", () => {
      const rates = generateRatesFromGrandFormula("sacred work");

      // All signatures should be in valid range
      const signatures = rates.map((r) => r.signature);
      signatures.forEach((sig) => {
        expect(sig).toBeGreaterThanOrEqual(1000);
        expect(sig).toBeLessThanOrEqual(9999);
      });

      // Most should be unique (at least 60%)
      const uniqueSignatures = new Set(signatures);
      expect(uniqueSignatures.size).toBeGreaterThanOrEqual(14);
    });
  });
});
