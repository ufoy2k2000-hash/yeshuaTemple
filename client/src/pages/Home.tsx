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
    <div className="min-h-screen w-full bg-gray-100 flex flex-col font-mono">
      {/* Header */}
      <header className="border-b-2 border-gray-400 bg-gray-200 p-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-xl">⚡</span>
          <h1 className="text-2xl font-bold tracking-wider">AETHERONE PI</h1>
        </div>
        <p className="text-xs text-gray-600 tracking-widest">
          QUANTUM RADIONICS TRANSMISSION SYSTEM
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        {!submitted ? (
          // Input Phase
          <div className="w-full max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-2 border-gray-400 bg-white p-6">
                <label className="block text-xs font-bold tracking-widest mb-3 text-gray-700">
                  ENTER INTENTION
                </label>
                <input
                  type="text"
                  value={intention}
                  onChange={(e) => setIntention(e.target.value)}
                  placeholder="State your sacred intention..."
                  className="w-full bg-gray-50 border border-gray-300 p-3 font-mono text-sm focus:outline-none focus:border-gray-600"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                disabled={analyzeMutation.isPending || !intention.trim()}
                className="w-full bg-black text-white font-bold py-4 px-6 border-2 border-black hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed tracking-widest text-sm"
              >
                {analyzeMutation.isPending ? "ANALYZING..." : "TRANSMIT INTENTION"}
              </button>
            </form>
          </div>
        ) : vitality !== null && interpretation ? (
          // Results Phase - Vitality Display
          <div className="w-full max-w-4xl text-center space-y-8">
            {/* Massive Vitality Number */}
            <div className="space-y-4">
              <p className="text-xs font-bold tracking-widest text-gray-600 uppercase">
                General Vitality
              </p>
              <div className="text-9xl font-black text-black leading-none">
                {vitality}
              </div>
            </div>

            {/* Numerological Interpretation */}
            <div className="border-2 border-gray-400 bg-white p-8 space-y-4">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-wider">
                  {interpretation.meaning}
                </h2>
                <p className="text-xs font-bold tracking-widest text-gray-600 uppercase">
                  Spiritual Numerology
                </p>
              </div>

              <p className="text-sm leading-relaxed text-gray-800 font-mono">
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
              className="w-full bg-black text-white font-bold py-4 px-6 border-2 border-black hover:bg-gray-900 tracking-widest text-sm"
            >
              NEW TRANSMISSION
            </button>
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-gray-400 bg-gray-200 p-4 text-center">
        <p className="text-xs text-gray-600 tracking-widest">
          POWERED BY GRAND FORMULA | OPEN SOURCE RADIONICS
        </p>
      </footer>
    </div>
  );
}
