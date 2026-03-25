import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { ArrowLeft } from "lucide-react";

interface BroadcastViewProps {
  data: {
    sessionId: string;
    intention: string;
    rates: any[];
    generalVitality: number;
    topRate: any;
  };
  onBack: () => void;
}

export default function BroadcastView({ data, onBack }: BroadcastViewProps) {
  const [durationMinutes, setDurationMinutes] = useState(5);
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [broadcastMode, setBroadcastMode] = useState<"top5" | "all">("top5");

  const broadcastMutation = trpc.radionics.broadcast.useMutation({
    onSuccess: () => {
      setIsTransmitting(false);
      setProgress(0);
    },
  });

  const handleStartBroadcast = async () => {
    const rateCount = broadcastMode === "top5" ? 5 : 24;
    const topRateStr = `${data.topRate.name}-${data.topRate.signature}`;

    setIsTransmitting(true);
    setProgress(0);
    setTimeRemaining(durationMinutes * 60);

    // Simulate transmission progress
    const startTime = Date.now();
    const durationMs = durationMinutes * 60 * 1000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / durationMs) * 100, 100);
      const remaining = Math.max(0, durationMinutes * 60 - Math.floor(elapsed / 1000));

      setProgress(newProgress);
      setTimeRemaining(remaining);

      if (newProgress >= 100) {
        clearInterval(interval);
        // Record the broadcast
        broadcastMutation.mutate({
          sessionId: data.sessionId,
          intention: data.intention,
          generalVitality: data.generalVitality,
          topRate: topRateStr,
          durationMinutes,
          rateCount,
        });
      }
    }, 100);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const barWidth = Math.round(progress / 3);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="header-retro mb-8">
        <h2 className="text-4xl text-primary mb-4 font-serif">TRANSMISSION TO THE BEYOND</h2>
        <p className="text-muted-foreground">Aligning across all planes...</p>
      </div>

      {/* Broadcast Settings */}
      {!isTransmitting && (
        <div className="card-retro mb-8">
          <div className="mb-6">
            <label className="block text-lg font-bold mb-3 text-primary">
              TRANSMISSION MODE
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setBroadcastMode("top5")}
                className={`flex-1 py-3 px-4 border-2 font-bold uppercase tracking-widest transition-all ${
                  broadcastMode === "top5"
                    ? "border-accent bg-accent/20 text-accent"
                    : "border-primary text-primary hover:bg-primary/10"
                }`}
              >
                Top 5 Rates
              </button>
              <button
                onClick={() => setBroadcastMode("all")}
                className={`flex-1 py-3 px-4 border-2 font-bold uppercase tracking-widest transition-all ${
                  broadcastMode === "all"
                    ? "border-accent bg-accent/20 text-accent"
                    : "border-primary text-primary hover:bg-primary/10"
                }`}
              >
                All 24 Rates
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-lg font-bold mb-3 text-primary">
              DURATION (MINUTES)
            </label>
            <Input
              type="number"
              min="0.1"
              step="0.1"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(parseFloat(e.target.value) || 1)}
              className="w-full"
            />
          </div>

          <Button onClick={handleStartBroadcast} className="btn-retro w-full">
            BEGIN TRANSMISSION
          </Button>
        </div>
      )}

      {/* Progress Display */}
      {isTransmitting && (
        <div className="card-retro mb-8" style={{ animation: 'glow-pulse 3s ease-in-out infinite' }}>
          <div className="mb-6">
            <p className="text-center text-muted-foreground mb-4 uppercase tracking-widest">
              Transmitting {broadcastMode === "top5" ? "5 rates" : "24 rates"} for{" "}
              {durationMinutes} minutes
            </p>

            {/* Progress Bar */}
            <div className="bg-muted border-2 border-primary p-2 mb-4">
              <div
                className="bg-accent h-8 transition-all duration-100 flex items-center justify-center"
                style={{ width: `${progress}%` }}
              >
                {progress > 5 && (
                  <span className="text-xs font-bold text-primary">{Math.round(progress)}%</span>
                )}
              </div>
            </div>

            {/* Time Remaining */}
            <div className="text-center">
              <p className="text-3xl font-bold text-primary font-mono mb-2">
                {formatTime(timeRemaining)}
              </p>
              <p className="text-muted-foreground">Remaining</p>
            </div>
          </div>

          {progress >= 100 && (
            <div className="text-center p-6 bg-accent/20 border-2 border-accent">
              <p className="text-2xl font-bold text-accent mb-2">✓ TRANSMISSION COMPLETE</p>
              <p className="text-muted-foreground">The offering has been delivered to the Beyond</p>
            </div>
          )}
        </div>
      )}

      {/* Back Button */}
      {!isTransmitting && (
        <Button
          onClick={onBack}
          variant="outline"
          className="flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary/10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Analysis
        </Button>
      )}
    </div>
  );
}
