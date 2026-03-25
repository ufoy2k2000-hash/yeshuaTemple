import { describe, it, expect } from "vitest";
import { AnalysisService, SACRED_PLANES, formatRate } from "./services";

describe("AnalysisService with Grand Formula", () => {
  it("should run analysis and return valid structure", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    expect(result).toHaveProperty("sessionId");
    expect(result).toHaveProperty("intention");
    expect(result).toHaveProperty("rates");
    expect(result).toHaveProperty("generalVitality");
    expect(result).toHaveProperty("topRate");
    expect(result).toHaveProperty("brainResonance");
  });

  it("should generate 24 rates in analysis", () => {
    const result = AnalysisService.runAnalysis("Test intention");
    expect(result.rates).toHaveLength(24);
  });

  it("should have unique session IDs for different analyses", () => {
    const result1 = AnalysisService.runAnalysis("Intention 1");
    const result2 = AnalysisService.runAnalysis("Intention 2");

    expect(result1.sessionId).not.toBe(result2.sessionId);
  });

  it("should preserve intention text", () => {
    const intention = "Sanctifying the virtual workspace";
    const result = AnalysisService.runAnalysis(intention);

    expect(result.intention).toBe(intention);
  });

  it("should calculate General Vitality between 0 and 100", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    expect(result.generalVitality).toBeGreaterThanOrEqual(0);
    expect(result.generalVitality).toBeLessThanOrEqual(100);
  });

  it("should sort rates by energetic value (descending)", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    for (let i = 0; i < result.rates.length - 1; i++) {
      expect(result.rates[i].energeticValue).toBeGreaterThanOrEqual(
        result.rates[i + 1].energeticValue
      );
    }
  });

  it("should assign correct ranks to rates", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    result.rates.forEach((rate, index) => {
      expect(rate.rank).toBe(index + 1);
    });
  });

  it("should have top rate as first rate", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    expect(result.topRate).toEqual(result.rates[0]);
  });

  it("should have energetic values between 0 and 1000", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    result.rates.forEach((rate) => {
      expect(rate.energeticValue).toBeGreaterThanOrEqual(0);
      expect(rate.energeticValue).toBeLessThanOrEqual(1000);
    });
  });

  it("should have valid signature numbers (4-digit)", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    result.rates.forEach((rate) => {
      expect(rate.signature).toBeGreaterThanOrEqual(1000);
      expect(rate.signature).toBeLessThanOrEqual(9999);
    });
  });

  it("should include expected rate names", () => {
    const result = AnalysisService.runAnalysis("Test intention");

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

    result.rates.forEach((rate) => {
      expect(expectedNames).toContain(rate.name);
    });
  });

  it("should include brain resonance data", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    expect(result.brainResonance).toHaveProperty("hypothalamus");
    expect(result.brainResonance).toHaveProperty("prefrontalCortex");
    expect(result.brainResonance).toHaveProperty("amygdala");
    expect(result.brainResonance).toHaveProperty("hippocampus");
    expect(result.brainResonance).toHaveProperty("cerebellum");
    expect(result.brainResonance).toHaveProperty("brainStem");
  });

  it("should generate consistent results for same intention", () => {
    const result1 = AnalysisService.runAnalysis("healing");
    const result2 = AnalysisService.runAnalysis("healing");

    // Same intention should produce same rates (except sessionId)
    result1.rates.forEach((r1, i) => {
      expect(r1.name).toBe(result2.rates[i].name);
      expect(r1.signature).toBe(result2.rates[i].signature);
      expect(r1.energeticValue).toBe(result2.rates[i].energeticValue);
    });
  });

  it("should generate different results for different intentions", () => {
    const result1 = AnalysisService.runAnalysis("love");
    const result2 = AnalysisService.runAnalysis("strength");

    // Different intentions should produce different rates
    const different = result1.rates.some(
      (r1, i) => r1.energeticValue !== result2.rates[i].energeticValue
    );
    expect(different).toBe(true);
  });
});

describe("formatRate", () => {
  it("should format rate as name-signature", () => {
    const formatted = formatRate("Vitality", 7234);
    expect(formatted).toBe("Vitality-7234");
  });

  it("should handle different rate names and signatures", () => {
    expect(formatRate("Balance", 1234)).toBe("Balance-1234");
    expect(formatRate("Clarity", 5678)).toBe("Clarity-5678");
    expect(formatRate("Healing", 9999)).toBe("Healing-9999");
  });
});

describe("SACRED_PLANES", () => {
  it("should have 6 sacred planes", () => {
    expect(SACRED_PLANES).toHaveLength(6);
  });

  it("should contain all expected planes", () => {
    expect(SACRED_PLANES).toContain("ATMIC BODY (Spirit)");
    expect(SACRED_PLANES).toContain("BUDDHIC BODY (Soul)");
    expect(SACRED_PLANES).toContain("CAUSAL BODY (Higher Mind)");
    expect(SACRED_PLANES).toContain("MENTAL BODY (Intellect)");
    expect(SACRED_PLANES).toContain("ASTRAL BODY (Heart)");
    expect(SACRED_PLANES).toContain("PHYSICAL BODY (Will)");
  });
});
