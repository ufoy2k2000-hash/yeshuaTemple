import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";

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

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="border border-primary p-4">
        <h2 className="text-sm font-bold mb-2 tracking-wider">TRANSMISSION</h2>
        <p className="text-xs text-muted-foreground">Broadcast to the Beyond</p>
      </div>

      {/* Broadcast Settings */}
      {!isTransmitting && (
        <>
          <div className="border border-primary p-4 space-y-3">
            <div>
              <div className="text-xs font-bold tracking-wider mb-2">MODE</div>
              <div className="flex gap-2">
                <button
                  onClick={() => setBroadcastMode("top5")}
                  className={`flex-1 py-2 px-2 text-xs font-bold tracking-wider border ${
                    broadcastMode === "top5"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-primary"
                  }`}
                >
                  TOP 5
                </button>
                <button
                  onClick={() => setBroadcastMode("all")}
                  className={`flex-1 py-2 px-2 text-xs font-bold tracking-wider border ${
                    broadcastMode === "all"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-primary"
                  }`}
                >
                  ALL 24
                </button>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold tracking-wider mb-2">DURATION (MIN)</div>
              <Input
                type="number"
                min="0.1"
                step="0.1"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(parseFloat(e.target.value) || 1)}
                className="w-full text-xs"
              />
            </div>

            <button onClick={handleStartBroadcast} className="btn-retro w-full">
              BEGIN TRANSMISSION
            </button>
          </div>

          <button onClick={onBack} className="btn-retro-secondary w-full">
            Back
          </button>
        </>
      )}

      {/* Progress Display */}
      {isTransmitting && (
        <div className="border border-primary p-4 space-y-3">
          <div className="text-xs font-bold tracking-wider">
            TRANSMITTING {broadcastMode === "top5" ? "5" : "24"} RATES
          </div>

          {/* Progress Bar */}
          <div className="border border-primary bg-background overflow-hidden">
            <div
              className="bg-primary h-4 transition-all duration-100 flex items-center justify-center"
              style={{ width: `${progress}%` }}
            >
              {progress > 10 && <span className="text-xs font-bold text-primary-foreground">{Math.round(progress)}%</span>}
            </div>
          </div>

          {/* Time Remaining */}
          <div className="text-center bg-muted p-3">
            <p className="text-2xl font-bold font-mono">{formatTime(timeRemaining)}</p>
            <p className="text-xs text-muted-foreground">Remaining</p>
          </div>

          {progress >= 100 && (
            <div className="border border-primary p-3 bg-muted text-center">
              <p className="text-xs font-bold tracking-wider">✓ TRANSMISSION COMPLETE</p>
              <p className="text-xs text-muted-foreground mt-1">Offering delivered</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
