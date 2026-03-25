import { useState } from "react";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const [intention, setIntention] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [vitality, setVitality] = useState<number | null>(null);
  const [interpretation, setInterpretation] = useState<any>(null);

  const analyzeMutation = trpc.radionics.analyze.useMutation();
  const numerologyQuery = trpc.radionics.interpretNumerology.useQuery(
    { vitalityScore: vitality || 0 },
    { enabled: vitality !== null }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!intention.trim()) return;

    try {
      const result = await analyzeMutation.mutateAsync({
        intention: intention.trim(),
      });

      setVitality(result.generalVitality);
      setSubmitted(true);
    } catch (error) {
      console.error("Analysis failed:", error);
    }
  };

  // Show interpretation when numerology data loads
  if (vitality !== null && numerologyQuery.data && !interpretation) {
    setInterpretation(numerologyQuery.data);
  }

  return (
    <div className="min-h-screen w-full bg-black flex flex-col font-mono relative overflow-hidden">
      {/* Red Dashed Portal Border */}
      <div className="fixed inset-0 pointer-events-none z-50 border-4 border-dashed border-red-600" />

      {/* Content Layer */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6">
        {!submitted ? (
          // Portal Entry Phase
          <div className="w-full max-w-md text-center space-y-8">
            {/* Branding */}
            <div className="space-y-2">
              <h1 className="text-5xl font-black tracking-tighter text-white">
                AETHERONE
              </h1>
              <p className="text-sm tracking-widest text-purple-400 uppercase">
                The Void
              </p>
            </div>

            {/* Instructions */}
            <div className="text-xs text-gray-400 space-y-2">
              <p>State your sacred intention to enter the transmission.</p>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={intention}
                onChange={(e) => setIntention(e.target.value)}
                placeholder="Enter intention..."
                className="w-full bg-black bg-opacity-50 border border-purple-500 p-4 font-mono text-sm text-purple-100 placeholder-purple-600 focus:outline-none focus:border-purple-300 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 text-center"
                autoFocus
              />

              <button
                type="submit"
                disabled={analyzeMutation.isPending || !intention.trim()}
                className="w-full bg-white text-black font-bold py-3 px-6 rounded-full hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>▶</span>
                <span>ENTER THE VOID</span>
              </button>
            </form>
          </div>
        ) : vitality !== null && interpretation ? (
          // Portal Results Phase
          <div className="w-full max-w-2xl text-center space-y-8">
            {/* Vitality Display */}
            <div className="space-y-4">
              <p className="text-xs font-bold tracking-widest text-purple-400 uppercase">
                Vitality Resonance
              </p>
              <div className="text-9xl font-black text-white leading-none">
                {vitality}
              </div>
            </div>

            {/* Numerological Interpretation */}
            <div className="border border-purple-500 bg-black bg-opacity-60 backdrop-blur-sm p-8 space-y-4">
              <h2 className="text-2xl font-bold tracking-wider text-purple-300">
                {interpretation.meaning}
              </h2>
              <p className="text-sm leading-relaxed text-purple-100 font-mono">
                {interpretation.spiritualSignificance}
              </p>
            </div>

            {/* Reset Button */}
            <button
              onClick={() => {
                setIntention("");
                setSubmitted(false);
                setVitality(null);
                setInterpretation(null);
              }}
              className="w-full bg-white text-black font-bold py-3 px-6 rounded-full hover:bg-gray-200 tracking-widest text-sm transition-all duration-300"
            >
              NEW TRANSMISSION
            </button>
          </div>
        ) : null}
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-4 text-xs text-gray-500 tracking-widest">
        POWERED BY GRAND FORMULA | OPEN SOURCE
      </footer>
    </div>
  );
}
