import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  calculateFrequency,
  getFrequencyFromRate,
  playTransmissionTone,
  triggerHapticFeedback,
  playTransmissionSequence,
} from './transmissionAudio';

describe('Transmission Audio & Haptic Feedback', () => {
  beforeEach(() => {
    // Mock Web Audio API
    const mockOscillator = {
      type: 'sine',
      frequency: { value: 0 },
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
    };

    const mockGainNode = {
      gain: {
        value: 0,
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
    };

    const mockAudioContext = {
      createOscillator: vi.fn(() => mockOscillator),
      createGain: vi.fn(() => mockGainNode),
      destination: {},
      currentTime: 0,
      state: 'running',
      resume: vi.fn(),
    };

    (window as any).AudioContext = vi.fn(() => mockAudioContext);
    (window as any).webkitAudioContext = vi.fn(() => mockAudioContext);
  });

  describe('Frequency Calculation', () => {
    it('should calculate frequency from vitality (0-100 maps to 200-800 Hz)', () => {
      const freq0 = getFrequencyFromRate(100);
      const freq50 = getFrequencyFromRate(650);
      const freq100 = getFrequencyFromRate(1200);

      expect(freq0).toBeGreaterThanOrEqual(200);
      expect(freq0).toBeLessThanOrEqual(1000);
      expect(freq50).toBeGreaterThan(freq0);
      expect(freq100).toBeGreaterThan(freq50);
    });

    it('should map rate 100 to low frequency', () => {
      const freq = getFrequencyFromRate(100);
      expect(freq).toBeCloseTo(200, 0);
    });

    it('should map rate 1200 to high frequency', () => {
      const freq = getFrequencyFromRate(1200);
      expect(freq).toBeCloseTo(1000, 0);
    });
  });

  describe('Haptic Feedback', () => {
    it('should trigger haptic feedback if navigator.vibrate exists', () => {
      const vibrateMock = vi.fn();
      Object.defineProperty(navigator, 'vibrate', {
        value: vibrateMock,
        configurable: true,
      });

      triggerHapticFeedback([100, 50, 100]);
      expect(vibrateMock).toHaveBeenCalledWith([100, 50, 100]);
    });

    it('should handle missing vibrate API gracefully', () => {
      Object.defineProperty(navigator, 'vibrate', {
        value: undefined,
        configurable: true,
      });

      expect(() => {
        triggerHapticFeedback([100, 50, 100]);
      }).not.toThrow();
    });
  });

  describe('Transmission Sequence', () => {
    it('should play transmission sequence with vitality', async () => {
      const vibrateMock = vi.fn();
      Object.defineProperty(navigator, 'vibrate', {
        value: vibrateMock,
        configurable: true,
      });

      await playTransmissionSequence(75, {
        duration: 100,
        volume: 0.3,
        enableHaptic: true,
      });

      // Haptic should be triggered
      expect(vibrateMock).toHaveBeenCalled();
    });

    it('should respect enableHaptic flag', async () => {
      const vibrateMock = vi.fn();
      Object.defineProperty(navigator, 'vibrate', {
        value: vibrateMock,
        configurable: true,
      });

      await playTransmissionSequence(75, {
        duration: 100,
        volume: 0.3,
        enableHaptic: false,
      });

      // Haptic should NOT be triggered
      expect(vibrateMock).not.toHaveBeenCalled();
    });
  });
});
