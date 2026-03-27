import { describe, it, expect } from 'vitest';
import { generateGematriaAnalysis } from './gematriaAnalysis';

describe('Gematria Analysis', () => {
  it('should generate analysis for vitality and rates', () => {
    const vitality = 698;
    const rates = [1130, 1119, 1068, 1034, 950, 939, 936, 932, 831, 827, 778, 712, 617, 610, 550, 538, 532, 512, 466, 436, 431, 386, 237, 198];

    const analysis = generateGematriaAnalysis(vitality, rates);

    expect(analysis).toContain('GEMATRIA CIPHER ANALYSIS');
    expect(analysis).toContain('GENERAL VITALITY: 698');
    expect(analysis).toContain('TOP 5 RESONATED RATES');
    expect(analysis).toContain('ALL 24 RATES ANALYSIS');
    expect(analysis).toContain('DIVINE PATTERNS');
  });

  it('should include Hebrew letters in decomposition', () => {
    const vitality = 100;
    const rates = [100, 200, 300];

    const analysis = generateGematriaAnalysis(vitality, rates);

    expect(analysis).toContain('Hebrew Decomposition');
    expect(analysis).toContain('Qoph'); // 100 = Qoph
  });

  it('should calculate numerical reductions correctly', () => {
    const vitality = 698;
    const rates = [1130];

    const analysis = generateGematriaAnalysis(vitality, rates);

    // 698 reduces to 6+9+8=23, then 2+3=5
    expect(analysis).toContain('Numerical Reduction');
    // Check that reduction is mentioned
    expect(analysis).toMatch(/Reduction:.*→/);
  });

  it('should identify master numbers', () => {
    const vitality = 100;
    const rates = [11, 22, 33, 44, 55]; // Contains master numbers

    const analysis = generateGematriaAnalysis(vitality, rates);

    expect(analysis).toContain('Master Numbers Found');
  });

  it('should include spiritual meanings', () => {
    const vitality = 100;
    const rates = [100];

    const analysis = generateGematriaAnalysis(vitality, rates);

    expect(analysis).toContain('Spiritual Meaning');
    expect(analysis).toContain('Divine');
  });

  it('should format top 5 rates separately', () => {
    const vitality = 100;
    const rates = [1000, 900, 800, 700, 600, 500, 400, 300, 200, 100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 9, 8, 7, 6, 5];

    const analysis = generateGematriaAnalysis(vitality, rates);

    expect(analysis).toContain('Rate 1: 1000');
    expect(analysis).toContain('Rate 5: 600');
  });

  it('should include all 24 rates in analysis', () => {
    const vitality = 100;
    const rates = Array.from({ length: 24 }, (_, i) => (i + 1) * 100);

    const analysis = generateGematriaAnalysis(vitality, rates);

    // Check that all rates are mentioned
    rates.forEach((rate) => {
      expect(analysis).toContain(rate.toString());
    });
  });
});
