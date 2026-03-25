/**
 * Grand Formula of Nothing Becoming Something
 * A = â† · e^(-iĤt)(|0⟩ + P(∅))
 *
 * This module implements the quantum-conscious rate generation system
 * for AetherOne Temple, grounded in:
 * - Quantum mechanics (creation operators, Hamiltonian evolution)
 * - Neurobiology of intention (brain region resonance)
 * - Gematria (intention numerology)
 */

/**
 * Calculate gematria value of a string using English alphabet
 * A=1, B=2, ..., Z=26
 */
function calculateGematria(text: string): number {
  return text
    .toUpperCase()
    .split('')
    .filter((char) => /[A-Z]/.test(char))
    .reduce((sum, char) => sum + (char.charCodeAt(0) - 64), 0);
}

/**
 * Brain region resonance parameters
 * Each region contributes to the Hamiltonian
 */
interface BrainRegionResonance {
  hypothalamus: number; // Control center frequency
  prefrontalCortex: number; // Intention origin
  amygdala: number; // Emotional resonance
  hippocampus: number; // Memory resonance
  cerebellum: number; // Coordination
  brainStem: number; // Base vitality
}

/**
 * Calculate brain region resonances from intention gematria
 * Each region gets a unique harmonic derived from the gematria value
 */
function calculateBrainResonances(intentionGematria: number): BrainRegionResonance {
  // Use prime-based harmonics to derive region frequencies
  const base = intentionGematria % 1000;

  return {
    hypothalamus: (base * 1.618) % 1000, // Golden ratio
    prefrontalCortex: (base * 1.414) % 1000, // √2
    amygdala: (base * 1.732) % 1000, // √3
    hippocampus: (base * 2.236) % 1000, // √5
    cerebellum: (base * 3.162) % 1000, // √10
    brainStem: (base * 2.718) % 1000, // e
  };
}

/**
 * Vacuum state |0⟩ - the base quantum potential
 * Represented as a complex number encoding the null state
 */
function vacuumState(seed: number): { real: number; imag: number } {
  // The vacuum contains all potential - represented as a phase
  const angle = (seed * Math.PI) / 180;
  return {
    real: Math.cos(angle),
    imag: Math.sin(angle),
  };
}

/**
 * Intrinsic potential P(∅) - the potential contained within the vacuum
 * Derived from intention gematria and brain resonances
 */
function intrinsicPotential(
  intentionGematria: number,
  brainResonances: BrainRegionResonance
): number {
  // P(∅) is the sum of all brain region contributions
  const sum =
    brainResonances.hypothalamus +
    brainResonances.prefrontalCortex +
    brainResonances.amygdala +
    brainResonances.hippocampus +
    brainResonances.cerebellum +
    brainResonances.brainStem;

  // Scale by intention gematria
  return (sum * intentionGematria) / 1000;
}

/**
 * Time evolution operator e^(-iĤt)
 * Drives the actualization of potential over time
 * Ĥ (Hamiltonian) encodes the system's energy and dynamics
 */
function timeEvolutionOperator(
  t: number,
  hamiltonian: number
): { real: number; imag: number } {
  // e^(-iĤt) = cos(Ĥt) - i·sin(Ĥt)
  const phase = hamiltonian * t;
  return {
    real: Math.cos(phase),
    imag: -Math.sin(phase),
  };
}

/**
 * Hamiltonian - encodes the system's energy and dynamics
 * Derived from brain resonances and intention
 */
function calculateHamiltonian(brainResonances: BrainRegionResonance): number {
  // Ĥ is the weighted sum of brain region frequencies
  // Hypothalamus has highest weight (primary control)
  return (
    brainResonances.hypothalamus * 0.3 +
    brainResonances.prefrontalCortex * 0.25 +
    brainResonances.amygdala * 0.2 +
    brainResonances.hippocampus * 0.15 +
    brainResonances.cerebellum * 0.07 +
    brainResonances.brainStem * 0.03
  );
}

/**
 * Creation operator â† - actualizes latent potential into manifest rates
 * Applied iteratively to generate 24 rates
 */
function creationOperator(
  index: number,
  vacuumState: { real: number; imag: number },
  potential: number,
  timeEvolution: { real: number; imag: number }
): number {
  // â† acts on |0⟩ to create |1⟩, |2⟩, etc.
  // Each application increases the occupation number
  const occupation = index + 1;

  // Complex multiplication: (vacuum + potential) × time_evolution
  const combined_real = vacuumState.real + potential;
  const combined_imag = vacuumState.imag;

  // Multiply by time evolution
  const result_real =
    combined_real * timeEvolution.real - combined_imag * timeEvolution.imag;
  const result_imag =
    combined_real * timeEvolution.imag + combined_imag * timeEvolution.real;

  // Magnitude of the actualized state
  const magnitude = Math.sqrt(result_real ** 2 + result_imag ** 2);

  // Scale by occupation number
  return magnitude * Math.sqrt(occupation);
}

/**
 * Grand Formula: A = â† · e^(-iĤt)(|0⟩ + P(∅))
 * Generates a single rate from the quantum-conscious system
 */
function applyGrandFormula(
  index: number,
  intentionGematria: number,
  brainResonances: BrainRegionResonance,
  timeParameter: number
): number {
  // Calculate components
  const vacuum = vacuumState(intentionGematria + index);
  const potential = intrinsicPotential(intentionGematria, brainResonances);
  const hamiltonian = calculateHamiltonian(brainResonances);
  const evolution = timeEvolutionOperator(timeParameter, hamiltonian);

  // Apply creation operator
  const actualized = creationOperator(index, vacuum, potential, evolution);

  // Normalize to 0-1000 range for rate value
  return Math.abs(actualized * 1000) % 1000;
}

/**
 * Generate 24 rates using the Grand Formula
 */
export function generateRatesFromGrandFormula(intention: string): Array<{
  name: string;
  signature: number;
  energeticValue: number;
}> {
  const intentionGematria = calculateGematria(intention);
  const brainResonances = calculateBrainResonances(intentionGematria);

  const rateNames = [
    'Vitality',
    'Clarity',
    'Balance',
    'Protection',
    'Harmony',
    'Strength',
    'Wisdom',
    'Compassion',
    'Courage',
    'Creativity',
    'Grounding',
    'Elevation',
    'Healing',
    'Awakening',
    'Flow',
    'Resilience',
    'Abundance',
    'Peace',
    'Connection',
    'Transformation',
    'Illumination',
    'Resonance',
    'Integration',
    'Transcendence',
  ];

  const rates = rateNames.map((name, index) => {
    // Time parameter varies for each rate
    const timeParameter = (index + 1) * 0.1;

    // Apply Grand Formula
    const energeticValue = applyGrandFormula(
      index,
      intentionGematria,
      brainResonances,
      timeParameter
    );

    // Generate signature from gematria + index
    const signature = Math.abs(
      ((intentionGematria * (index + 1)) ^ (Math.floor(energeticValue) % 256)) %
        10000
    );

    return {
      name,
      signature: Math.max(1000, signature), // Ensure 4-digit signature
      energeticValue: Math.round(energeticValue),
    };
  });

  return rates;
}

/**
 * Calculate General Vitality - randomized independent of rates
 * GV represents the overall energetic resonance of the session
 * Each analysis generates a fresh, unpredictable vitality score
 */
export function calculateGeneralVitality(): number {
  // Randomized GV between 0-100
  // This represents the spontaneous vitality of the moment
  return Math.floor(Math.random() * 101);
}

/**
 * Get brain resonance visualization data
 */
export function getBrainResonanceData(intention: string): BrainRegionResonance {
  const intentionGematria = calculateGematria(intention);
  return calculateBrainResonances(intentionGematria);
}
