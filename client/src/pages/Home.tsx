import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { CosmicBackground } from "@/components/CosmicBackground";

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
      {/* Cosmic Background */}
      <CosmicBackground intensity={submitted ? 0.8 : 0.3} />

      {/* Content Layer */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b-2 border-purple-500 bg-black bg-opacity-60 backdrop-blur-sm p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-xl animate-pulse">⚡</span>
            <h1 className="text-2xl font-bold tracking-wider text-purple-300">
              AETHERONE PI
            </h1>
          </div>
          <p className="text-xs text-purple-400 tracking-widest">
            QUANTUM RADIONICS TRANSMISSION SYSTEM
          </p>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center p-6">
          {!submitted ? (
            // Input Phase
            <div className="w-full max-w-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-2 border-purple-500 bg-black bg-opacity-40 backdrop-blur-sm p-6">
                  <label className="block text-xs font-bold tracking-widest mb-3 text-purple-300">
                    ENTER INTENTION
                  </label>
                  <input
                    type="text"
                    value={intention}
                    onChange={(e) => setIntention(e.target.value)}
                    placeholder="State your sacred intention..."
                    className="w-full bg-black bg-opacity-50 border border-purple-400 p-3 font-mono text-sm text-purple-100 placeholder-purple-500 focus:outline-none focus:border-purple-300 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
                    autoFocus
                  />
                </div>

                <button
                  type="submit"
                  disabled={analyzeMutation.isPending || !intention.trim()}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 border-2 border-purple-400 hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed tracking-widest text-sm transition-all duration-300 shadow-lg shadow-purple-500/50"
                >
                  {analyzeMutation.isPending ? "ANALYZING..." : "TRANSMIT INTENTION"}
                </button>
              </form>
            </div>
          ) : vitality !== null && interpretation ? (
            // Results Phase - Vitality Display with Energy
            <div className="w-full max-w-4xl text-center space-y-8 animate-fade-in">
              {/* Massive Vitality Number with Energy Glow */}
              <div className="space-y-4">
                <p className="text-xs font-bold tracking-widest text-purple-400 uppercase animate-pulse">
                  General Vitality
                </p>
                <div className="relative inline-block w-full">
                  {/* Glow effect */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-96 h-96 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
                  </div>
                  {/* Number */}
                  <div className="relative text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-blue-300 to-purple-300 leading-none animate-pulse">
                    {vitality}
                  </div>
                </div>
              </div>

              {/* Numerological Interpretation */}
              <div className="border-2 border-purple-500 bg-black bg-opacity-60 backdrop-blur-sm p-8 space-y-4 shadow-lg shadow-purple-500/30">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold tracking-wider text-purple-300">
                    {interpretation.meaning}
                  </h2>
                  <p className="text-xs font-bold tracking-widest text-purple-400 uppercase">
                    Spiritual Numerology
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-purple-100 font-mono">
                  {interpretation.spiritualSignificance}
                </p>
              </div>

              {/* Energy Flow Indicator */}
              <div className="flex justify-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-8 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full animate-pulse"
                    style={{
                      animationDelay: `${i * 0.1}s`,
                      opacity: 0.3 + (i / 5) * 0.7,
                    }}
                  ></div>
                ))}
              </div>

              {/* Reset Button */}
              <button
                onClick={() => {
                  setIntention("");
                  setSubmitted(false);
                  setVitality(null);
                  setInterpretation(null);
                }}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 border-2 border-purple-400 hover:from-purple-500 hover:to-blue-500 tracking-widest text-sm transition-all duration-300 shadow-lg shadow-purple-500/50"
              >
                NEW TRANSMISSION
              </button>
            </div>
          ) : null}
        </main>

        {/* Footer */}
        <footer className="border-t-2 border-purple-500 bg-black bg-opacity-60 backdrop-blur-sm p-4 text-center">
          <p className="text-xs text-purple-400 tracking-widest">
            POWERED BY GRAND FORMULA | OPEN SOURCE RADIONICS
          </p>
        </footer>
      </div>
    </div>
  );
}
