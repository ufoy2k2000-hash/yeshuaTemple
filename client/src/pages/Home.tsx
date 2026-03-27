import { useState, useEffect, useRef } from "react";
import { Grid3x3, Zap, Radio, Settings } from "lucide-react";
import { trpc } from "@/lib/trpc";
import AnalysisView from "@/components/AnalysisView";
import GlobalTicketMasterBot from "@/components/GlobalTicketMasterBot";
import { playStartupTone } from "@/lib/transmissionAudio";

export default function Home() {
  const [currentView, setCurrentView] = useState<"home" | "analysis" | "setup">("home");
  const [intention, setIntention] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const startupTonePlayed = useRef(false);

  const analyzeMutation = trpc.radionics.analyze.useMutation({
    onSuccess: (data: any) => {
      setAnalysisData(data);
      setCurrentView("analysis");
      setIsAnalyzing(false);
    },
    onError: () => {
      setIsAnalyzing(false);
    },
  });

  useEffect(() => {
    if (!startupTonePlayed.current) {
      startupTonePlayed.current = true;
      playStartupTone();
    }
  }, []);

  const handleAnalyze = async () => {
    if (!intention.trim()) return;
    setIsAnalyzing(true);
    analyzeMutation.mutate({ intention });
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* Global TicketMaster Bot - Available on all pages */}
      <GlobalTicketMasterBot
        vitality={analysisData?.generalVitality}
        topRates={analysisData?.rates?.slice(0, 5).map((r: any) => r.energeticValue)}
        allRates={analysisData?.rates?.map((r: any) => r.energeticValue)}
        intention={analysisData?.intention}
      />
      {/* Header - Python Script Style */}
      <div className="p-4 python-code">
        <div className="text-xs mb-2">
          <div><span className="py-comment"># AetherOne Radionics Terminal</span></div>
          <div><span className="py-comment"># Timing-Based Analysis System</span></div>
        </div>
        <div className="text-xl font-bold tracking-wider">
          <span className="py-keyword">class</span> <span className="py-class">AetherOne</span>:
        </div>
        <div className="text-xs text-muted-foreground ml-4 mt-2">
          <div><span className="py-string">"""Radionics Analysis Terminal"""</span></div>
          <div><span className="py-keyword">entropy</span> = <span className="py-number">40</span>%</div>
          <div><span className="py-keyword">source</span> = <span className="py-string">"Timing-Based (Fast)"</span></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 max-w-2xl mx-auto">
        {currentView === "home" && (
          <>
            {/* New Session Section - Python Function */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold tracking-wider">
                <span className="py-keyword">def</span> <span className="py-function">new_session</span>():
              </div>

              <div className="p-4 space-y-3 python-code">
                <div className="text-xs mb-2"><span className="py-comment"># Define transmission intention</span></div>
                <input
                  type="text"
                  value={intention}
                  onChange={(e) => setIntention(e.target.value)}
                  placeholder="intention = input('ENTER INTENTION...')"
                  className="w-full bg-background p-2 text-xs font-mono focus:outline-none"
                />

                <button
                  onClick={handleAnalyze}
                  disabled={!intention.trim() || isAnalyzing}
                  className="btn-retro w-full"
                >
                  {isAnalyzing ? <><span className="py-function">analyze</span>(<span className="py-string">intention</span>)...</> : <><span className="py-function">analyze</span>(<span className="py-string">intention</span>)</> }
                </button>
              </div>
            </div>

            {/* Recent Sessions Section */}
            <div>
              <div className="flex items-center gap-2 mb-3 text-xs font-bold tracking-wider">
                <span>⏱</span>
                <span>RECENT SESSIONS</span>
              </div>

              <div className="p-4 text-center">
                <p className="text-xs text-muted-foreground italic">No sessions found</p>
              </div>
            </div>
          </>
        )}

        {currentView === "analysis" && analysisData && (
          <AnalysisView data={analysisData} onBroadcast={() => {}} />
        )}

        {currentView === "setup" && (
          <div className="p-4">
            <h2 className="text-sm font-bold mb-4 tracking-wider">SETUP</h2>
            <p className="text-xs text-muted-foreground">Configuration options coming soon</p>
          </div>
        )}
      </div>

      {/* Bottom Navigation - Icons Only */}
      <div className="fixed bottom-0 left-0 right-0 bg-background">
        <div className="flex justify-around items-center max-w-2xl mx-auto nav-bar">
          <button
            onClick={() => setCurrentView("home")}
            className="nav-icon nav-icon-home"
            title="Home"
          >
            <Grid3x3 className="w-6 h-6" />
          </button>
          <button
            onClick={() => setCurrentView("analysis")}
            className="nav-icon nav-icon-analyze"
            title="Analyze"
          >
            <Zap className="w-6 h-6" />
          </button>
          <button
            onClick={() => setCurrentView("home")}
            className="nav-icon nav-icon-home"
            title="TX"
            disabled
            style={{ opacity: 0.5, cursor: 'not-allowed' }}
          >
            <Radio className="w-6 h-6" />
          </button>
          <button
            onClick={() => setCurrentView("setup")}
            className="nav-icon nav-icon-setup"
            title="Setup"
          >
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
