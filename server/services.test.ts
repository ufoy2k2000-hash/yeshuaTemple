import { describe, it, expect } from "vitest";
import { HotbitsService, AnalysisService, BASE_RATE_NAMES, SACRED_PLANES, formatRate } from "./services";

describe("HotbitsService", () => {
  it("should generate 24 rates by default", () => {
    const rates = HotbitsService.generateRates();
    expect(rates).toHaveLength(24);
  });

  it("should generate rates with correct structure", () => {
    const rates = HotbitsService.generateRates(5);
    rates.forEach((rate) => {
      expect(rate).toHaveProperty("name");
      expect(rate).toHaveProperty("signature");
      expect(typeof rate.name).toBe("string");
      expect(typeof rate.signature).toBe("number");
      expect(rate.signature).toBeGreaterThanOrEqual(1000);
      expect(rate.signature).toBeLessThanOrEqual(9999);
    });
  });

  it("should use rate names from BASE_RATE_NAMES", () => {
    const rates = HotbitsService.generateRates(100);
    rates.forEach((rate) => {
      expect(BASE_RATE_NAMES).toContain(rate.name);
    });
  });

  it("should generate custom count of rates", () => {
    expect(HotbitsService.generateRates(1)).toHaveLength(1);
    expect(HotbitsService.generateRates(10)).toHaveLength(10);
    expect(HotbitsService.generateRates(50)).toHaveLength(50);
  });
});

describe("AnalysisService", () => {
  it("should run analysis and return valid structure", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    expect(result).toHaveProperty("sessionId");
    expect(result).toHaveProperty("intention");
    expect(result).toHaveProperty("rates");
    expect(result).toHaveProperty("generalVitality");
    expect(result).toHaveProperty("topRate");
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

  it("should calculate General Vitality between 11 and 1200", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    expect(result.generalVitality).toBeGreaterThanOrEqual(11);
    expect(result.generalVitality).toBeLessThanOrEqual(1200);
  });

  it("should sort rates by energetic value (descending)", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    for (let i = 0; i < result.rates.length - 1; i++) {
      expect(result.rates[i].energeticValue).toBeGreaterThanOrEqual(result.rates[i + 1].energeticValue);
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

  it("should have energetic values between 11 and 1200", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    result.rates.forEach((rate) => {
      expect(rate.energeticValue).toBeGreaterThanOrEqual(11);
      expect(rate.energeticValue).toBeLessThanOrEqual(1200);
    });
  });

  it("should include rate names from BASE_RATE_NAMES", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    result.rates.forEach((rate) => {
      expect(BASE_RATE_NAMES).toContain(rate.name);
    });
  });

  it("should have valid signature numbers", () => {
    const result = AnalysisService.runAnalysis("Test intention");

    result.rates.forEach((rate) => {
      expect(rate.signature).toBeGreaterThanOrEqual(1000);
      expect(rate.signature).toBeLessThanOrEqual(9999);
    });
  });
});

describe("formatRate", () => {
  it("should format rate as name-signature", () => {
    const formatted = formatRate("Chakra", 9770);
    expect(formatted).toBe("Chakra-9770");
  });

  it("should handle different rate names and signatures", () => {
    expect(formatRate("Balance", 1234)).toBe("Balance-1234");
    expect(formatRate("Vitality", 5678)).toBe("Vitality-5678");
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

describe("BASE_RATE_NAMES", () => {
  it("should have 20 base rate names", () => {
    expect(BASE_RATE_NAMES).toHaveLength(20);
  });

  it("should contain expected rate names", () => {
    const expectedNames = [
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

    expectedNames.forEach((name) => {
      expect(BASE_RATE_NAMES).toContain(name);
    });
  });
});
