/**
 * Numerology Interpreter
 * Converts vitality numbers (0-100) to spiritual meanings
 * Based on sacred numerology principles
 */

export interface NumerologyInterpretation {
  number: number;
  meaning: string;
  spiritualSignificance: string;
}

/**
 * Reduce a number to single digit using numerological reduction
 * (e.g., 47 -> 4+7 = 11 -> 1+1 = 2)
 */
function reduceToSingleDigit(num: number): number {
  while (num >= 10) {
    num = Math.floor(num / 10) + (num % 10);
  }
  return num;
}

/**
 * Get the master number if applicable (11, 22, 33)
 */
function getMasterNumber(num: number): number | null {
  if (num === 11 || num === 22 || num === 33) {
    return num;
  }
  return null;
}

/**
 * Interpret vitality number with spiritual numerology meaning
 */
export function interpretVitality(
  vitalityScore: number
): NumerologyInterpretation {
  // Check for master numbers first
  const masterNum = getMasterNumber(vitalityScore);
  if (masterNum) {
    return getMasterNumberMeaning(masterNum);
  }

  // Reduce to single digit
  const singleDigit = reduceToSingleDigit(vitalityScore);

  return getSingleDigitMeaning(singleDigit, vitalityScore);
}

/**
 * Master number interpretations (11, 22, 33)
 */
function getMasterNumberMeaning(
  masterNum: number
): NumerologyInterpretation {
  const meanings: Record<number, NumerologyInterpretation> = {
    11: {
      number: 11,
      meaning: "The Illuminated Path",
      spiritualSignificance:
        "Master number of intuition, spiritual awakening, and enlightenment. Represents the bridge between material and spiritual realms. A powerful moment of clarity and higher consciousness activation.",
    },
    22: {
      number: 22,
      meaning: "The Master Builder",
      spiritualSignificance:
        "Master number of manifestation and creation. Represents the power to build spiritual foundations in the material world. A time of great potential and sacred work actualization.",
    },
    33: {
      number: 33,
      meaning: "The Master Healer",
      spiritualSignificance:
        "Master number of compassion, healing, and divine love. Represents the highest expression of spiritual service. A moment of profound healing transmission and unconditional grace.",
    },
  };

  return (
    meanings[masterNum] || {
      number: masterNum,
      meaning: "Master Vibration",
      spiritualSignificance: "A rare and powerful spiritual frequency.",
    }
  );
}

/**
 * Single digit interpretations (1-9)
 */
function getSingleDigitMeaning(
  digit: number,
  originalNumber: number
): NumerologyInterpretation {
  const meanings: Record<number, { meaning: string; significance: string }> = {
    1: {
      meaning: "New Beginnings & Initiation",
      significance:
        "The frequency of creation and willpower. Your intention carries the power of new manifestation. This is a moment of divine initiation and fresh potential.",
    },
    2: {
      meaning: "Balance & Duality",
      significance:
        "The frequency of harmony and partnership. Your work seeks equilibrium between polarities. This is a time of receptive power and sacred union.",
    },
    3: {
      meaning: "Expression & Creativity",
      significance:
        "The frequency of creative manifestation and communication. Your intention flows through multiple dimensions. This is a moment of joyful actualization.",
    },
    4: {
      meaning: "Foundation & Stability",
      significance:
        "The frequency of grounding and structure. Your work builds lasting foundations. This is a time of solid manifestation and earthly anchoring.",
    },
    5: {
      meaning: "Change & Transformation",
      significance:
        "The frequency of freedom and evolution. Your intention catalyzes transformation. This is a moment of dynamic shift and liberation.",
    },
    6: {
      meaning: "Harmony & Nurturing",
      significance:
        "The frequency of love and responsibility. Your work brings healing and wholeness. This is a time of compassionate service and sacred care.",
    },
    7: {
      meaning: "Spiritual Insight & Wisdom",
      significance:
        "The frequency of inner knowing and mystical truth. Your intention touches spiritual depths. This is a moment of profound revelation and sacred understanding.",
    },
    8: {
      meaning: "Abundance & Power",
      significance:
        "The frequency of material and spiritual prosperity. Your work manifests abundance. This is a time of empowered creation and infinite potential.",
    },
    9: {
      meaning: "Completion & Transcendence",
      significance:
        "The frequency of wholeness and spiritual completion. Your intention reaches fulfillment. This is a moment of transformation and higher consciousness.",
    },
    0: {
      meaning: "The Void & Infinite Potential",
      significance:
        "The frequency of the vacuum state - pure potential before manifestation. Your work touches the source. This is a moment of infinite possibility and cosmic connection.",
    },
  };

  const digitMeaning = meanings[digit] || meanings[0];

  return {
    number: originalNumber,
    meaning: digitMeaning.meaning,
    spiritualSignificance: digitMeaning.significance,
  };
}

/**
 * Get full numerology profile with all interpretations
 */
export function getFullNumerologyProfile(vitalityScore: number) {
  const interpretation = interpretVitality(vitalityScore);
  const singleDigit = reduceToSingleDigit(vitalityScore);
  const masterNum = getMasterNumber(vitalityScore);

  return {
    vitalityScore,
    interpretation,
    singleDigitReduction: singleDigit,
    isMasterNumber: masterNum !== null,
    masterNumber: masterNum,
  };
}
