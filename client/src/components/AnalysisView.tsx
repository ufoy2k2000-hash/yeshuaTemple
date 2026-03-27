import { Button } from "@/components/ui/button";
import { Copy, Download } from "lucide-react";
import { copyToClipboard, downloadTicket } from "@/lib/ticketUtils";
import TicketMasterBot from "./TicketMasterBot";
import { useState } from "react";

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
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard({
      vitality: data.generalVitality,
      topRates: topFive.map((r) => r.energeticValue),
      allRates: allRates.map((r) => r.energeticValue),
      intention: data.intention,
    });
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    downloadTicket({
      vitality: data.generalVitality,
      topRates: topFive.map((r) => r.energeticValue),
      allRates: allRates.map((r) => r.energeticValue),
      intention: data.intention,
    });
  };

  return (
    <div className="space-y-4">
      {/* General Vitality */}
      <div className="border border-primary p-4 bg-muted">
        <div className="text-xs font-bold tracking-wider mb-2">GENERAL VITALITY</div>
        <div className="text-3xl font-bold font-mono glow-number">{data.generalVitality}</div>
      </div>

      {/* Top 5 Rates */}
      <div className="border border-primary p-4">
        <h3 className="text-xs font-bold tracking-wider mb-3">TOP 5 RESONATED RATES</h3>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {topFive.map((rate) => (
            <div key={rate.rank} className="border border-primary p-2 bg-background text-center">
              <div className="text-xs font-bold text-center glow-number">{rate.energeticValue}</div>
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
              <div className="font-bold glow-number">{rate.energeticValue}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Copy & Download Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className="btn-retro flex-1 flex items-center justify-center gap-2"
        >
          <Copy size={16} />
          {copied ? "COPIED" : "COPY ALL"}
        </button>
        <button
          onClick={handleDownload}
          className="btn-retro flex-1 flex items-center justify-center gap-2"
        >
          <Download size={16} />
          DOWNLOAD
        </button>
      </div>

      {/* TicketMaster Bot */}
      <TicketMasterBot
        vitality={data.generalVitality}
        topRates={topFive.map((r) => r.energeticValue)}
        allRates={allRates.map((r) => r.energeticValue)}
        intention={data.intention}
      />
    </div>
  );
}
