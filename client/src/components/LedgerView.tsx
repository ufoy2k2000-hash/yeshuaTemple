import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";

export default function LedgerView() {
  const { data: ledgerEntries, isLoading } = trpc.radionics.getLedger.useQuery({ limit: 50 });

  if (isLoading) {
    return (
      <div className="border border-primary p-4 text-center">
        <Loader2 className="w-4 h-4 animate-spin text-primary mx-auto mb-2" />
        <p className="text-xs text-muted-foreground">Loading ledger...</p>
      </div>
    );
  }

  if (!ledgerEntries || ledgerEntries.length === 0) {
    return (
      <div className="border border-primary p-4">
        <h2 className="text-sm font-bold mb-3 tracking-wider">LEDGER</h2>
        <p className="text-xs text-muted-foreground text-center py-4">No entries found</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="border border-primary p-4">
        <h2 className="text-sm font-bold mb-3 tracking-wider">LEDGER</h2>
        <p className="text-xs text-muted-foreground mb-4">{ledgerEntries.length} entries recorded</p>
      </div>

      <div className="space-y-2">
        {ledgerEntries.map((entry, index) => (
          <div key={entry.id} className="border border-primary p-3 text-xs font-mono">
            <div className="flex justify-between mb-2">
              <span className="font-bold">#{ledgerEntries.length - index}</span>
              <span className="text-muted-foreground">{new Date(entry.createdAt).toLocaleString()}</span>
            </div>
            <div className="mb-2">
              <span className="font-bold">{entry.action}</span>
              <span className="text-muted-foreground ml-2">{entry.intention}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-muted-foreground">
              <div>GV: {entry.generalVitality}</div>
              <div>RATE: {entry.topRate}</div>
              <div>COUNT: {entry.rateCount}</div>
              <div>STATUS: {entry.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
