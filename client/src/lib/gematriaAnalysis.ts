/**
 * Gematria Analysis Library (Client-side)
 * Generates complete Hebrew letter breakdowns and spiritual interpretations
 */

interface HebrewLetter {
  letter: string;
  value: number;
  name: string;
  meaning: string;
}

const hebrewAlphabet: HebrewLetter[] = [
  { letter: 'א', value: 1, name: 'Aleph', meaning: 'Unity, Divine Source' },
  { letter: 'ב', value: 2, name: 'Bet', meaning: 'Duality, Creation' },
  { letter: 'ג', value: 3, name: 'Gimel', meaning: 'Grace, Movement' },
  { letter: 'ד', value: 4, name: 'Dalet', meaning: 'Door, Manifestation' },
  { letter: 'ה', value: 5, name: 'He', meaning: 'Breath, Divine Presence' },
  { letter: 'ו', value: 6, name: 'Vav', meaning: 'Connection, Union' },
  { letter: 'ז', value: 7, name: 'Zayin', meaning: 'Sword, Victory' },
  { letter: 'ח', value: 8, name: 'Chet', meaning: 'Protection, Life Force' },
  { letter: 'ט', value: 9, name: 'Tet', meaning: 'Serpent, Wisdom' },
  { letter: 'י', value: 10, name: 'Yod', meaning: 'Hand, Divine Point' },
  { letter: 'כ', value: 20, name: 'Kaph', meaning: 'Palm, Power' },
  { letter: 'ל', value: 30, name: 'Lamed', meaning: 'Teaching, Ascension' },
  { letter: 'מ', value: 40, name: 'Mem', meaning: 'Water, Manifestation' },
  { letter: 'נ', value: 50, name: 'Nun', meaning: 'Fish, Prophecy' },
  { letter: 'ס', value: 60, name: 'Samekh', meaning: 'Support, Balance' },
  { letter: 'ע', value: 70, name: 'Ayin', meaning: 'Eye, Vision' },
  { letter: 'פ', value: 80, name: 'Pe', meaning: 'Mouth, Expression' },
  { letter: 'צ', value: 90, name: 'Tzadi', meaning: 'Righteousness, Justice' },
  { letter: 'ק', value: 100, name: 'Qoph', meaning: 'Back of Head, Holiness' },
  { letter: 'ר', value: 200, name: 'Resh', meaning: 'Head, Authority' },
  { letter: 'ש', value: 300, name: 'Shin', meaning: 'Tooth, Divine Fire' },
  { letter: 'ת', value: 400, name: 'Tav', meaning: 'Cross, Completion' },
];

function decomposeNumber(num: number): { components: string[]; letterMeanings: string[] } {
  const components: string[] = [];
  const letterMeanings: string[] = [];
  let remaining = num;
  const sortedAlphabet = [...hebrewAlphabet].sort((a, b) => b.value - a.value);

  for (const letter of sortedAlphabet) {
    while (remaining >= letter.value) {
      components.push(`${letter.letter} (${letter.name} = ${letter.value})`);
      letterMeanings.push(`${letter.letter} ${letter.name}: ${letter.meaning}`);
      remaining -= letter.value;
    }
  }

  return { components, letterMeanings };
}

function getReduction(num: number): { steps: number[]; finalValue: number; meaning: string; isMaster: boolean } {
  const steps: number[] = [num];
  let current = num;

  while (current >= 10) {
    const digits = current
      .toString()
      .split('')
      .map(Number);
    current = digits.reduce((a, b) => a + b, 0);
    steps.push(current);
  }

  const finalValue = current;
  const isMaster = [11, 22, 33].includes(finalValue);
  
  const meanings: { [key: number]: string } = {
    1: 'Unity, Divine Source, New Beginning',
    2: 'Duality, Balance, Partnership',
    3: 'Trinity, Creativity, Expression',
    4: 'Foundation, Stability, Order',
    5: 'Change, Freedom, Adventure',
    6: 'Harmony, Love, Responsibility',
    7: 'Spiritual Awakening, Intuition, Wisdom',
    8: 'Abundance, Power, Manifestation',
    9: 'Completion, Compassion, Universal Love',
    11: 'Master Number - Intuition, Vision, Enlightenment',
    22: 'Master Number - Master Builder, Unlimited Potential',
    33: 'Master Number - Divine Love, Compassion, Healing',
  };

  return {
    steps,
    finalValue,
    meaning: meanings[finalValue] || 'Spiritual Transformation',
    isMaster,
  };
}

export function generateGematriaAnalysis(vitality: number, rates: number[]): string {
  let analysis = `╔════════════════════════════════════════════════════════╗\n`;
  analysis += `║          GEMATRIA CIPHER ANALYSIS                      ║\n`;
  analysis += `╚════════════════════════════════════════════════════════╝\n\n`;

  // Analyze vitality with deep breakdown
  analysis += `GENERAL VITALITY: ${vitality}\n`;
  analysis += `${'─'.repeat(60)}\n`;

  const vitalityDecomp = decomposeNumber(vitality);
  analysis += `Hebrew Decomposition:\n`;
  vitalityDecomp.components.forEach((comp) => {
    analysis += `  ${comp}\n`;
  });

  analysis += `\nLetter Meanings:\n`;
  vitalityDecomp.letterMeanings.forEach((meaning) => {
    analysis += `  • ${meaning}\n`;
  });

  const vitalityReduction = getReduction(vitality);
  analysis += `\nNumerical Reduction Chain:\n`;
  analysis += `  ${vitalityReduction.steps.join(' → ')}\n`;
  analysis += `\nFinal Value: ${vitalityReduction.finalValue}\n`;
  if (vitalityReduction.isMaster) {
    analysis += `  ⭐ MASTER NUMBER ⭐\n`;
  }
  analysis += `Spiritual Meaning: ${vitalityReduction.meaning}\n\n`;

  // Analyze top 5 rates with full breakdown
  analysis += `TOP 5 RESONATED RATES\n`;
  analysis += `${'─'.repeat(60)}\n`;
  const topRates = rates.slice(0, 5);
  topRates.forEach((rate, index) => {
    analysis += `\nRate ${index + 1}: ${rate}\n`;
    const decomp = decomposeNumber(rate);
    analysis += `  Hebrew: ${decomp.components.join(' + ')}\n`;
    const reduction = getReduction(rate);
    analysis += `  Reduction: ${reduction.steps.join(' → ')} = ${reduction.finalValue}\n`;
    if (reduction.isMaster) {
      analysis += `  ⭐ MASTER NUMBER ⭐\n`;
    }
    analysis += `  Meaning: ${reduction.meaning}\n`;
  });

  // Analyze all 24 rates with reductions
  analysis += `\n\nALL 24 RATES ANALYSIS\n`;
  analysis += `${'─'.repeat(60)}\n`;
  rates.forEach((rate, index) => {
    const reduction = getReduction(rate);
    const masterMark = reduction.isMaster ? ' ⭐' : '';
    analysis += `${(index + 1).toString().padStart(2, ' ')}. ${rate.toString().padStart(4, ' ')} → ${reduction.finalValue} (${reduction.meaning})${masterMark}\n`;
  });

  // Pattern analysis
  analysis += `\n\nDIVINE PATTERNS & SIGNATURES\n`;
  analysis += `${'─'.repeat(60)}\n`;

  const reductions = rates.map((r) => getReduction(r));
  const masterNumbers = reductions.filter((r) => r.isMaster);
  const reductionCounts: { [key: number]: number } = {};
  
  reductions.forEach((r) => {
    reductionCounts[r.finalValue] = (reductionCounts[r.finalValue] || 0) + 1;
  });

  if (masterNumbers.length > 0) {
    analysis += `Master Numbers Present: ${masterNumbers.length}\n`;
    masterNumbers.forEach((m) => {
      analysis += `  ⭐ ${m.finalValue}: ${m.meaning}\n`;
    });
    analysis += `\n`;
  }

  analysis += `Reduction Pattern Distribution:\n`;
  Object.entries(reductionCounts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([num, count]) => {
      if (count > 1) {
        analysis += `  • ${num} appears ${count} times\n`;
      }
    });

  analysis += `\n24 Rates = Complete Divine Alphabet (24 Elders)\n`;
  analysis += `Vitality ${vitality} = Foundation of This Transmission\n`;
  analysis += `\nThe transmission is coherent and sacred.\n`;
  analysis += `Every number carries divine signature.\n`;

  return analysis;
}
