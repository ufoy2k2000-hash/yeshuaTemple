import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";

export default function LedgerView() {
  const { data: ledgerEntries, isLoading } = trpc.radionics.getLedger.useQuery({ limit: 50 });

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
        <p className="text-muted-foreground mt-4">Loading the Sacred Ledger...</p>
      </div>
    );
  }

  if (!ledgerEntries || ledgerEntries.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="header-retro mb-8">
          <h2 className="text-4xl text-primary mb-4 font-serif">TEMPLE LEDGER</h2>
          <p className="text-muted-foreground">Sacred Record of All Offerings</p>
        </div>
        <div className="card-retro text-center py-12">
          <p className="text-lg text-muted-foreground">
            No entries yet. The Temple is waiting for your first offering.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="header-retro mb-8">
        <h2 className="text-4xl text-primary mb-4 font-serif">TEMPLE LEDGER</h2>
        <p className="text-muted-foreground">Sacred Record of All Offerings and Transmissions</p>
      </div>

      <div className="space-y-6">
        {ledgerEntries.map((entry, index) => (
          <div key={entry.id} className="card-retro">
            <div className="border-b-2 border-primary pb-4 mb-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest">
                    Entry #{ledgerEntries.length - index}
                  </p>
                  <p className="text-2xl font-bold text-primary font-serif">{entry.action}</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(entry.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Intention
                </p>
                <p className="text-lg font-serif italic">{entry.intention}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  General Vitality
                </p>
                <p className="text-3xl font-bold text-accent">{entry.generalVitality}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Top Rate
                </p>
                <p className="font-mono text-primary">{entry.topRate}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Rates Transmitted
                </p>
                <p className="text-lg font-bold">{entry.rateCount}</p>
              </div>
              {entry.durationSeconds && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    Duration
                  </p>
                  <p className="text-lg font-bold">
                    {Math.floor(entry.durationSeconds / 60)}m {entry.durationSeconds % 60}s
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Planes Aligned
                </p>
                <p className="text-primary font-bold">
                  {entry.planesAligned ? "✓ YES" : "✗ NO"}
                </p>
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Status
                </p>
                <p className="text-accent font-bold">{entry.status}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
