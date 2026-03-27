/**
 * Transmission Audio & Haptic Feedback Utility
 * Generates pure tone frequencies and haptic feedback for broadcast events
 */

interface TransmissionConfig {
  frequency?: number; // Hz (default: calculated from vitality)
  duration?: number; // milliseconds (default: 2000)
  volume?: number; // 0-1 (default: 0.3)
  enableHaptic?: boolean; // default: true
}

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
}

/**
 * Generate frequency from vitality score
 * Maps vitality (0-100) to audible frequency range (200-800 Hz)
 */
function calculateFrequency(vitality: number): number {
  // Map 0-100 to 200-800 Hz
  const minFreq = 200;
  const maxFreq = 800;
  const frequency = minFreq + (vitality / 100) * (maxFreq - minFreq);
  return frequency;
}

/**
 * Play pure sine wave tone
 */
export function playTransmissionTone(config: TransmissionConfig = {}): Promise<void> {
  return new Promise((resolve) => {
    try {
      const audioCtx = getAudioContext();
      
      // Resume audio context if suspended (required for some browsers)
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const frequency = config.frequency || 432; // A4 (healing frequency)
      const duration = config.duration || 2000;
      const volume = config.volume || 0.3;

      // Create oscillator
      const oscillator = audioCtx.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;

      // Create gain node for volume control
      const gainNode = audioCtx.createGain();
      gainNode.gain.value = volume;

      // Connect nodes
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      // Smooth fade in/out to avoid clicks
      const now = audioCtx.currentTime;
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(volume, now + 0.1); // 100ms fade in
      gainNode.gain.linearRampToValueAtTime(0, now + duration / 1000 - 0.1); // 100ms fade out

      // Start and stop
      oscillator.start(now);
      oscillator.stop(now + duration / 1000);

      // Resolve after tone completes
      setTimeout(resolve, duration);
    } catch (error) {
      console.error('Error playing transmission tone:', error);
      resolve(); // Resolve anyway to not break the flow
    }
  });
}

/**
 * Trigger haptic feedback (vibration)
 */
export function triggerHapticFeedback(pattern: number[] = [100, 50, 100]): void {
  if (!navigator.vibrate) {
    console.log('Haptic feedback not supported on this device');
    return;
  }

  try {
    navigator.vibrate(pattern);
  } catch (error) {
    console.error('Error triggering haptic feedback:', error);
  }
}

/**
 * Complete transmission sequence: tone + haptic feedback
 */
export async function playTransmissionSequence(
  vitality: number,
  config: TransmissionConfig = {}
): Promise<void> {
  const frequency = config.frequency || calculateFrequency(vitality);
  const enableHaptic = config.enableHaptic !== false;

  // Trigger haptic pattern at start
  if (enableHaptic) {
    triggerHapticFeedback([50, 30, 50, 30, 100]); // Short pattern
  }

  // Play tone
  await playTransmissionTone({
    ...config,
    frequency,
  });

  // Final haptic pulse
  if (enableHaptic) {
    triggerHapticFeedback([200]); // Long pulse at end
  }
}

/**
 * Generate frequency from rate value
 * Used for individual rate transmission
 */
export function getFrequencyFromRate(rate: number): number {
  // Map rate (typically 100-1200) to audible range (200-1000 Hz)
  const minRate = 100;
  const maxRate = 1200;
  const minFreq = 200;
  const maxFreq = 1000;

  const normalized = (rate - minRate) / (maxRate - minRate);
  const frequency = minFreq + normalized * (maxFreq - minFreq);
  return Math.max(minFreq, Math.min(maxFreq, frequency));
}

/**
 * Play tone for specific rate
 */
export function playRateTone(rate: number, duration: number = 1000): Promise<void> {
  const frequency = getFrequencyFromRate(rate);
  return playTransmissionTone({
    frequency,
    duration,
    volume: 0.25,
  });
}

/**
 * Stop all audio playback
 */
export function stopAudio(): void {
  try {
    if (audioContext) {
      audioContext.close();
      audioContext = null;
    }
  } catch (error) {
    console.error('Error stopping audio:', error);
  }
}

/**
 * Play startup tone (432 Hz healing frequency)
 * Signals app initialization with welcoming frequency
 */
export async function playStartupTone(): Promise<void> {
  try {
    // 432 Hz is known as the "healing frequency"
    await playTransmissionTone({
      frequency: 432,
      duration: 1000, // 1 second
      volume: 0.25,
    });

    // Haptic feedback pulse on startup
    triggerHapticFeedback([100, 50, 100]);
  } catch (error) {
    console.error('Error playing startup tone:', error);
  }
}
