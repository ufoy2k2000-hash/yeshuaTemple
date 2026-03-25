import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import AnalysisView from "@/components/AnalysisView";
import BroadcastView from "@/components/BroadcastView";
import LedgerView from "@/components/LedgerView";

type ViewType = "home" | "analysis" | "broadcast" | "ledger";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>("home");
  const [intention, setIntention] = useState("");
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeMutation = trpc.radionics.analyze.useMutation({
    onSuccess: (data) => {
      setAnalysisData(data);
      setCurrentView("analysis");
      setIsAnalyzing(false);
    },
    onError: () => {
      setIsAnalyzing(false);
    },
  });

  const handleAnalyze = async () => {
    if (!intention.trim()) return;
    setIsAnalyzing(true);
    analyzeMutation.mutate({ intention });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
        <div className="max-w-2xl w-full card-retro text-center">
          <h1 className="text-5xl md:text-6xl mb-6 text-primary">AETHERONE TEMPLE</h1>
          <p className="text-xl mb-8 text-muted-foreground font-serif italic">
            A Devotional Radionics Instrument
          </p>
          <p className="text-lg mb-12 leading-relaxed">
            Enter the Temple. Offer your intention to the ether. Receive the rates of resonance.
            Transmit your sacred work to the planes beyond.
          </p>
          <a href={getLoginUrl()}>
            <Button className="btn-retro text-lg px-8 py-4">
              Enter the Temple
            </Button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b-4 border-primary bg-card">
        <div className="container py-4 flex justify-between items-center">
          <h1 className="text-3xl text-primary font-serif">AETHERONE</h1>
          <div className="flex gap-2">
            <Button
              onClick={() => setCurrentView("home")}
              variant={currentView === "home" ? "default" : "outline"}
              className={currentView === "home" ? "btn-retro" : ""}
            >
              Sanctuary
            </Button>
            <Button
              onClick={() => setCurrentView("ledger")}
              variant={currentView === "ledger" ? "default" : "outline"}
              className={currentView === "ledger" ? "btn-retro" : ""}
            >
              Ledger
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-12">
        {currentView === "home" && (
          <div className="max-w-3xl mx-auto">
            <div className="header-retro">
              <h2 className="text-4xl text-primary mb-2">TEMPLE SANCTUARY</h2>
              <p className="text-muted-foreground">Offer your intention to the ether</p>
            </div>

            <div className="card-retro mb-8">
              <div className="mb-6">
                <label className="block text-lg font-bold mb-3 text-primary">
                  SPEAK YOUR INTENTION
                </label>
                <textarea
                  value={intention}
                  onChange={(e) => setIntention(e.target.value)}
                  placeholder="Enter your sacred intention..."
                  className="w-full h-24 p-4 border-2 border-primary bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={!intention.trim() || isAnalyzing}
                className="btn-retro w-full"
              >
                {isAnalyzing ? "ANALYZING..." : "ANALYZE & RECEIVE RATES"}
              </Button>
            </div>

            {/* Planes Alignment Visualization */}
            <div className="card-retro">
              <h3 className="text-2xl text-primary mb-6 font-serif">PLANES OF ALIGNMENT</h3>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">
                  <div>↓ ATMIC BODY (Spirit)</div>
                  <div>↓ BUDDHIC BODY (Soul)</div>
                  <div>↓ CAUSAL BODY (Higher Mind)</div>
                  <div>↓ MENTAL BODY (Intellect)</div>
                  <div>↓ ASTRAL BODY (Heart)</div>
                  <div>↓ PHYSICAL BODY (Will)</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentView === "analysis" && analysisData && (
          <AnalysisView data={analysisData} onBroadcast={() => setCurrentView("broadcast")} />
        )}

        {currentView === "broadcast" && analysisData && (
          <BroadcastView data={analysisData} onBack={() => setCurrentView("analysis")} />
        )}

        {currentView === "ledger" && <LedgerView />}
      </div>
    </div>
  );
}
