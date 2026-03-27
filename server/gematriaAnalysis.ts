/**
 * Gematria Analysis Service
 * Generates complete Hebrew letter breakdowns and spiritual interpretations
 * for vitality scores and rate numbers
 */

interface HebrewLetter {
  letter: string;
  value: number;
  name: string;
  meaning: string;
}

const hebrewAlphabet: HebrewLetter[] = [
  { letter: 'א', value: 1, name: 'Aleph', meaning: 'Unity, Divine Source, Beginning' },
  { letter: 'ב', value: 2, name: 'Bet', meaning: 'Duality, House, Creation' },
  { letter: 'ג', value: 3, name: 'Gimel', meaning: 'Grace, Camel, Movement' },
  { letter: 'ד', value: 4, name: 'Dalet', meaning: 'Door, Threshold, Manifestation' },
  { letter: 'ה', value: 5, name: 'He', meaning: 'Breath, Divine Presence, Life' },
  { letter: 'ו', value: 6, name: 'Vav', meaning: 'Hook, Connection, Union' },
  { letter: 'ז', value: 7, name: 'Zayin', meaning: 'Sword, Victory, Intellect' },
  { letter: 'ח', value: 8, name: 'Chet', meaning: 'Fence, Protection, Life Force' },
  { letter: 'ט', value: 9, name: 'Tet', meaning: 'Serpent, Wisdom, Hidden Good' },
  { letter: 'י', value: 10, name: 'Yod', meaning: 'Hand, Divine Point, Essence' },
  { letter: 'כ', value: 20, name: 'Kaph', meaning: 'Palm, Power, Transformation' },
  { letter: 'ל', value: 30, name: 'Lamed', meaning: 'Ox Goad, Teaching, Ascension' },
  { letter: 'מ', value: 40, name: 'Mem', meaning: 'Water, Womb, Manifestation' },
  { letter: 'נ', value: 50, name: 'Nun', meaning: 'Fish, Continuity, Prophecy' },
  { letter: 'ס', value: 60, name: 'Samekh', meaning: 'Support, Sustenance, Balance' },
  { letter: 'ע', value: 70, name: 'Ayin', meaning: 'Eye, Vision, Perception' },
  { letter: 'פ', value: 80, name: 'Pe', meaning: 'Mouth, Speech, Expression' },
  { letter: 'צ', value: 90, name: 'Tzadi', meaning: 'Hook, Righteousness, Justice' },
  { letter: 'ק', value: 100, name: 'Qoph', meaning: 'Back of Head, Holiness' },
  { letter: 'ר', value: 200, name: 'Resh', meaning: 'Head, Beginning, Authority' },
  { letter: 'ש', value: 300, name: 'Shin', meaning: 'Tooth, Fire, Divine Energy' },
  { letter: 'ת', value: 400, name: 'Tav', meaning: 'Cross, Signature, Completion' },
];

function decomposeNumber(num: number): { letters: HebrewLetter[]; components: string[] } {
  const letters: HebrewLetter[] = [];
  const components: string[] = [];
  let remaining = num;

  // Decompose from largest to smallest
  const sortedAlphabet = [...hebrewAlphabet].sort((a, b) => b.value - a.value);

  for (const letter of sortedAlphabet) {
    while (remaining >= letter.value) {
      letters.push(letter);
      components.push(`${letter.letter} (${letter.name} = ${letter.value})`);
      remaining -= letter.value;
    }
  }

  return { letters, components };
}

function getReduction(num: number): { steps: number[]; finalValue: number; meaning: string } {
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
  };
}

export function generateGematriaAnalysis(vitality: number, rates: number[]): string {
  let analysis = `# GEMATRIA CIPHER ANALYSIS\n\n`;

  // Analyze vitality
  analysis += `## GENERAL VITALITY: ${vitality}\n\n`;

  const vitalityDecomposition = decomposeNumber(vitality);
  analysis += `**Hebrew Decomposition:**\n`;
  vitalityDecomposition.components.forEach((comp) => {
    analysis += `- ${comp}\n`;
  });

  const vitalityReduction = getReduction(vitality);
  analysis += `\n**Numerical Reduction:** ${vitalityReduction.steps.join(' → ')}\n`;
  analysis += `**Final Value:** ${vitalityReduction.finalValue}\n`;
  analysis += `**Spiritual Meaning:** ${vitalityReduction.meaning}\n\n`;

  // Analyze top 5 rates
  analysis += `## TOP 5 RESONATED RATES\n\n`;
  const topRates = rates.slice(0, 5);
  topRates.forEach((rate, index) => {
    analysis += `### Rate ${index + 1}: ${rate}\n`;
    const decomposition = decomposeNumber(rate);
    analysis += `**Hebrew:** ${decomposition.components.join(' + ')}\n`;
    const reduction = getReduction(rate);
    analysis += `**Reduction:** ${reduction.steps.join(' → ')} = ${reduction.finalValue}\n`;
    analysis += `**Meaning:** ${reduction.meaning}\n\n`;
  });

  // Analyze all 24 rates
  analysis += `## ALL 24 RATES ANALYSIS\n\n`;
  rates.forEach((rate, index) => {
    const reduction = getReduction(rate);
    analysis += `${index + 1}. **${rate}** → ${reduction.finalValue} (${reduction.meaning})\n`;
  });

  // Pattern analysis
  analysis += `\n## DIVINE PATTERNS\n\n`;

  const reductions = rates.map((r) => getReduction(r).finalValue);
  const masterNumbers = reductions.filter((r) => [11, 22, 33].includes(r));
  const masterCount = masterNumbers.length;

  analysis += `**Master Numbers Found:** ${masterCount} (${masterNumbers.join(', ')})\n`;
  analysis += `**24 Rates = Complete Divine Alphabet (24 Elders, Cosmic Order)**\n`;
  analysis += `**Vitality ${vitality} = Foundation of This Transmission**\n`;
  analysis += `\n*The transmission is coherent and sacred. Every number carries divine signature.*\n`;

  return analysis;
}
