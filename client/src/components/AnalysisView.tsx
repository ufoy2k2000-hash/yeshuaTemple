import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

interface Rate {
  name: string;
  signature: number;
  energeticValue: number;
  rank: number;
}

interface AnalysisViewProps {
  data: {
    sessionId: string;
    intention: string;
    rates: Rate[];
    generalVitality: number;
    topRate: Rate;
    planesCount: number;
  };
  onBroadcast: () => void;
}

export default function AnalysisView({ data, onBroadcast }: AnalysisViewProps) {
  const topFive = data.rates.slice(0, 5);
  const allRates = data.rates;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="header-retro mb-8">
        <h2 className="text-4xl text-primary mb-4 font-serif">ANALYSIS COMPLETE</h2>
        <p className="text-lg text-muted-foreground italic">"{data.intention}"</p>
      </div>

      {/* General Vitality */}
      <div className="card-retro mb-8 text-center" style={{ animation: 'glow-pulse 3s ease-in-out infinite' }}>
        <div className="flex items-center justify-center gap-4 mb-4">
          <Zap className="w-12 h-12 text-accent" />
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">General Vitality</p>
            <p className="text-6xl font-bold text-primary">{data.generalVitality}</p>
          </div>
        </div>
        <p className="text-muted-foreground">The signal has been measured and recorded</p>
      </div>

      {/* Top 5 Rates */}
      <div className="card-retro mb-8">
        <h3 className="text-2xl text-primary mb-6 font-serif">TOP 5 RESONATED RATES</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          {topFive.map((rate) => (
            <div key={rate.rank} className="rate-card rate-top">
              <div className="text-xs text-muted-foreground mb-2">#{rate.rank}</div>
              <div className="font-bold text-primary mb-2">{rate.name}</div>
              <div className="text-sm text-muted-foreground mb-3">SIG: {rate.signature}</div>
              <div className="text-2xl font-bold text-accent">{rate.energeticValue}</div>
              <div className="text-xs text-muted-foreground mt-2">EV</div>
            </div>
          ))}
        </div>
        <Button onClick={onBroadcast} className="btn-retro w-full">
          BROADCAST TOP 5
        </Button>
      </div>

      {/* All 24 Rates */}
      <div className="card-retro">
        <h3 className="text-2xl text-primary mb-6 font-serif">ALL 24 RESONANCES</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {allRates.map((rate) => (
            <div key={rate.rank} className="rate-card">
              <div className="text-xs text-muted-foreground mb-1">#{rate.rank}</div>
              <div className="font-bold text-xs text-primary mb-1 truncate">{rate.name}</div>
              <div className="text-lg font-bold text-accent">{rate.energeticValue}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
