import { Printer } from "lucide-react";

export const PrintButton = () => (
  <button
    onClick={() => window.print()}
    className="no-print flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
  >
    <Printer className="w-4 h-4" /> Print
  </button>
);
