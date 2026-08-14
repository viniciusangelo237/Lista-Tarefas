import confetti from 'canvas-confetti';

export function fireSuccessConfetti(): void {
  try {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#4F46E5', '#10B981', '#F59E0B', '#EC4899', '#3B82F6'],
      ticks: 200,
      gravity: 1.2,
      scalar: 0.9,
    });
  } catch (err) {
    // Silencia em ambientes onde o canvas não está pronto
    console.debug('Confetti indisponível:', err);
  }
}
