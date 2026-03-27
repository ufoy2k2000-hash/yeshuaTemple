import { Button } from "@/components/ui/button";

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
    <div className="space-y-4">
      {/* General Vitality */}
      <div className="border border-primary p-4 bg-muted">
        <div className="text-xs font-bold tracking-wider mb-2">GENERAL VITALITY</div>
        <div className="text-3xl font-bold font-mono">{data.generalVitality}</div>
      </div>

      {/* Top 5 Rates */}
      <div className="border border-primary p-4">
        <h3 className="text-xs font-bold tracking-wider mb-3">TOP 5 RESONATED RATES</h3>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {topFive.map((rate) => (
            <div key={rate.rank} className="border border-primary p-2 bg-background text-center">
              <div className="text-xs font-bold text-primary mb-1">#{rate.rank}</div>
              <div className="text-sm font-bold">{rate.energeticValue}</div>
            </div>
          ))}
        </div>
        <button onClick={onBroadcast} className="btn-retro w-full">
          BROADCAST TOP 5
        </button>
      </div>

      {/* All 24 Rates */}
      <div className="border border-primary p-4">
        <h3 className="text-xs font-bold tracking-wider mb-3">ALL 24 RATES</h3>
        <div className="grid grid-cols-6 gap-1">
          {allRates.map((rate) => (
            <div key={rate.rank} className="border border-primary p-1 bg-background text-center text-xs">
              <div className="font-bold text-primary">#{rate.rank}</div>
              <div className="font-bold">{rate.energeticValue}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
