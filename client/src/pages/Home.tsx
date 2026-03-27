import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import AnalysisView from "@/components/AnalysisView";
import GlobalTicketMasterBot from "@/components/GlobalTicketMasterBot";
import { playStartupTone } from "@/lib/transmissionAudio";
import { Grid3x3, Zap, Radio, Settings } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ViewType = "home" | "analysis" | "setup";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>("home");
  const [intention, setIntention] = useState("");
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const startupTonePlayedRef = useRef(false);

  // Play startup tone on first authenticated load
  useEffect(() => {
    if (isAuthenticated && !startupTonePlayedRef.current) {
      startupTonePlayedRef.current = true;
      playStartupTone();
    }
  }, [isAuthenticated]);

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
        <div className="max-w-md w-full border border-primary p-6">
          <h1 className="text-2xl font-bold mb-2 tracking-wider">AETHERONE</h1>
          <p className="text-xs text-muted-foreground mb-6">Radionics Analysis Terminal</p>
          <a href={getLoginUrl()}>
            <Button className="btn-retro w-full">Enter</Button>
          </a>
        </div>
      </div>
    );
  }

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
      <div className="border-b border-primary p-4 python-code">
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

              <div className="border border-primary p-4 space-y-3 python-code">
                <div className="text-xs mb-2"><span className="py-comment"># Define transmission intention</span></div>
                <input
                  type="text"
                  value={intention}
                  onChange={(e) => setIntention(e.target.value)}
                  placeholder="intention = input('ENTER INTENTION...')"
                  className="w-full bg-background border border-primary p-2 text-xs font-mono focus:outline-none focus:bg-muted"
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

              <div className="border border-primary p-4 text-center">
                <p className="text-xs text-muted-foreground italic">No sessions found</p>
              </div>
            </div>
          </>
        )}

        {currentView === "analysis" && analysisData && (
          <AnalysisView data={analysisData} onBroadcast={() => {}} />
        )}

        {currentView === "setup" && (
          <div className="border border-primary p-4">
            <h2 className="text-sm font-bold mb-4 tracking-wider">SETUP</h2>
            <p className="text-xs text-muted-foreground">Configuration options coming soon</p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-primary">
        <div className="flex justify-around items-center max-w-2xl mx-auto">
          <button
            onClick={() => setCurrentView("home")}
            className={`flex-1 flex flex-col items-center justify-center py-4 gap-1 text-xs font-bold tracking-wider border-r border-primary ${
              currentView === "home" ? "bg-primary text-primary-foreground" : ""
            }`}
          >
            <Grid3x3 className="w-5 h-5" />
            <span>HOME</span>
          </button>
          <button
            onClick={() => setCurrentView("analysis")}
            className={`flex-1 flex flex-col items-center justify-center py-4 gap-1 text-xs font-bold tracking-wider border-r border-primary ${
              currentView === "analysis" ? "bg-primary text-primary-foreground" : ""
            }`}
          >
            <Zap className="w-5 h-5" />
            <span>ANALYZE</span>
          </button>
          <button
            onClick={() => setCurrentView("home")}
            className={`flex-1 flex flex-col items-center justify-center py-4 gap-1 text-xs font-bold tracking-wider border-r border-primary ${
              currentView === "home" ? "bg-primary text-primary-foreground" : ""
            }`}
            disabled
          >
            <Radio className="w-5 h-5" />
            <span>TX</span>
          </button>
          <button
            onClick={() => setCurrentView("setup")}
            className={`flex-1 flex flex-col items-center justify-center py-4 gap-1 text-xs font-bold tracking-wider ${
              currentView === "setup" ? "bg-primary text-primary-foreground" : ""
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>SETUP</span>
          </button>
        </div>
      </div>
    </div>
  );
}
