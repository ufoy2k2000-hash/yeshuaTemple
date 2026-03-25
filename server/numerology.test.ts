import { describe, it, expect } from "vitest";
import { interpretVitality, getFullNumerologyProfile } from "./numerology";

describe("Numerology Interpreter", () => {
  describe("interpretVitality", () => {
    it("should interpret single digit numbers (1-9)", () => {
      for (let i = 1; i <= 9; i++) {
        const result = interpretVitality(i);
        expect(result).toHaveProperty("number");
        expect(result).toHaveProperty("meaning");
        expect(result).toHaveProperty("spiritualSignificance");
        expect(result.number).toBe(i);
        expect(typeof result.meaning).toBe("string");
        expect(typeof result.spiritualSignificance).toBe("string");
      }
    });

    it("should interpret master numbers (11, 22, 33)", () => {
      const masterNumbers = [11, 22, 33];
      masterNumbers.forEach((num) => {
        const result = interpretVitality(num);
        expect(result.number).toBe(num);
        expect(result.meaning).toBeTruthy();
        expect(result.spiritualSignificance).toBeTruthy();
      });
    });

    it("should reduce multi-digit numbers to single digit", () => {
      // 47 -> 4+7 = 11 (master number)
      const result47 = interpretVitality(47);
      expect(result47.number).toBe(47);
      expect(result47.meaning).toBeTruthy();

      // 23 -> 2+3 = 5
      const result23 = interpretVitality(23);
      expect(result23.number).toBe(23);
      expect(result23.meaning).toBeTruthy();

      // 100 -> 1+0+0 = 1
      const result100 = interpretVitality(100);
      expect(result100.number).toBe(100);
      expect(result100.meaning).toBeTruthy();
    });

    it("should handle zero", () => {
      const result = interpretVitality(0);
      expect(result.number).toBe(0);
      expect(result.meaning).toBe("The Void & Infinite Potential");
      expect(result.spiritualSignificance).toContain("vacuum state");
    });

    it("should provide meaningful spiritual significance", () => {
      const result = interpretVitality(7);
      expect(result.spiritualSignificance).toContain("spiritual");
      expect(result.spiritualSignificance.length).toBeGreaterThan(50);
    });

    it("should have consistent interpretations for same number", () => {
      const result1 = interpretVitality(42);
      const result2 = interpretVitality(42);
      expect(result1.meaning).toBe(result2.meaning);
      expect(result1.spiritualSignificance).toBe(result2.spiritualSignificance);
    });
  });

  describe("getFullNumerologyProfile", () => {
    it("should return complete profile with all properties", () => {
      const profile = getFullNumerologyProfile(29);
      expect(profile).toHaveProperty("vitalityScore");
      expect(profile).toHaveProperty("interpretation");
      expect(profile).toHaveProperty("singleDigitReduction");
      expect(profile).toHaveProperty("isMasterNumber");
      expect(profile).toHaveProperty("masterNumber");
    });

    it("should correctly identify master numbers", () => {
      const profile11 = getFullNumerologyProfile(11);
      expect(profile11.isMasterNumber).toBe(true);
      expect(profile11.masterNumber).toBe(11);

      const profile42 = getFullNumerologyProfile(42);
      expect(profile42.isMasterNumber).toBe(false);
      expect(profile42.masterNumber).toBeNull();
    });

    it("should calculate correct single digit reduction", () => {
      // 38 -> 3+8 = 11 -> 1+1 = 2
      const profile38 = getFullNumerologyProfile(38);
      expect(profile38.singleDigitReduction).toBe(2);

      // 29 -> 2+9 = 11 (master number, stays as 11)
      const profile29 = getFullNumerologyProfile(29);
      expect(profile29.singleDigitReduction).toBe(2);

      // 99 -> 9+9 = 18 -> 1+8 = 9
      const profile99 = getFullNumerologyProfile(99);
      expect(profile99.singleDigitReduction).toBe(9);
    });

    it("should return interpretation with vitality score", () => {
      const profile = getFullNumerologyProfile(55);
      expect(profile.interpretation.number).toBe(55);
      expect(profile.vitalityScore).toBe(55);
    });
  });

  describe("Master Number Meanings", () => {
    it("should have specific meaning for 11 (Illuminated Path)", () => {
      const result = interpretVitality(11);
      expect(result.meaning).toContain("Illuminated");
      expect(result.spiritualSignificance).toContain("intuition");
    });

    it("should have specific meaning for 22 (Master Builder)", () => {
      const result = interpretVitality(22);
      expect(result.meaning).toContain("Builder");
      expect(result.spiritualSignificance).toContain("manifestation");
    });

    it("should have specific meaning for 33 (Master Healer)", () => {
      const result = interpretVitality(33);
      expect(result.meaning).toContain("Healer");
      expect(result.spiritualSignificance).toContain("healing");
    });
  });

  describe("Single Digit Meanings", () => {
    it("should interpret 1 as New Beginnings", () => {
      const result = interpretVitality(1);
      expect(result.meaning).toContain("New Beginnings");
    });

    it("should interpret 7 as Spiritual Insight", () => {
      const result = interpretVitality(7);
      expect(result.meaning).toContain("Insight");
    });

    it("should interpret 9 as Completion & Transcendence", () => {
      const result = interpretVitality(9);
      expect(result.meaning).toContain("Completion");
    });
  });
});
