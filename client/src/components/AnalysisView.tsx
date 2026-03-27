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
      {/* General Vitality - Python Dict */}
      <div className="border border-primary p-4 bg-muted python-code">
        <div className="text-xs mb-2"><span className="py-comment"># Transmission Analysis Results</span></div>
        <div className="text-sm font-mono">
          <span className="py-keyword">vitality</span> <span className="py-operator">=</span> <span className="py-number glow-number">{data.generalVitality}</span>
        </div>
      </div>

      {/* Top 5 Rates - Python List */}
      <div className="border border-primary p-4 python-code">
        <div className="text-xs mb-2"><span className="py-comment"># Top 5 Resonated Rates</span></div>
        <div className="text-xs font-mono mb-3">
          <div><span className="py-keyword">top_rates</span> <span className="py-operator">=</span> [</div>
          {topFive.map((rate, idx) => (
            <div key={rate.rank} className="ml-4">
              <span className="py-number glow-number">{rate.energeticValue}</span>{idx < topFive.length - 1 ? ',' : ''}
            </div>
          ))}
          <div>]</div>
        </div>
        <button onClick={onBroadcast} className="btn-retro w-full">
          <span className="py-function">broadcast</span>(<span className="py-string">top_rates</span>)
        </button>
      </div>

      {/* All 24 Rates - Python List */}
      <div className="border border-primary p-4 python-code">
        <div className="text-xs mb-2"><span className="py-comment"># All 24 Transmission Rates</span></div>
        <div className="text-xs font-mono mb-3">
          <div><span className="py-keyword">all_rates</span> <span className="py-operator">=</span> [</div>
          <div className="ml-4 grid grid-cols-6 gap-1">
            {allRates.map((rate, idx) => (
              <div key={rate.rank}>
                <span className="py-number glow-number">{rate.energeticValue}</span>{idx < allRates.length - 1 ? ',' : ''}
              </div>
            ))}
          </div>
          <div>]</div>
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
