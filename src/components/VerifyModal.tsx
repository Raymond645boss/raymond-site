import { useState } from "react";
import { Lock, Star, Loader2 } from "lucide-react";
import playfulLogo from "@/assets/playful-rewards-logo.png";

interface VerifyModalProps {
  open: boolean;
  onClose: () => void;
}

const VerifyModal = ({ open, onClose }: VerifyModalProps) => {
  const [verifyState, setVerifyState] = useState<"idle" | "loading" | "error">("idle");

  if (!open) return null;

  const handleVerify = () => {
    setVerifyState("loading");
    setTimeout(() => setVerifyState("error"), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-xl" />

      <div
        className="relative z-10 w-full max-w-[340px] animate-in fade-in zoom-in-95 duration-300 rounded-2xl bg-[hsl(220,25%,5%)] border border-border p-5 flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
          <Lock className="h-5 w-5 text-primary" />
        </div>

        <div className="text-center">
          <h3 className="text-sm font-bold text-foreground">Privacy Screen Access</h3>
          <p className="mt-1 text-[11px] text-muted-foreground leading-snug">
            Complete one task from the list below. Click
            <br />
            verify once you're done.
          </p>
        </div>

        {/* Task card */}
        <div className="w-full rounded-xl bg-white p-3 flex items-center gap-2.5">
          <img src={playfulLogo} alt="Playful Rewards" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-gray-900">Playful Rewards</p>
            <p className="text-[10px] text-gray-500 leading-relaxed">
              Complete 1 deal in-app (takes ~15 mins) to access the Privacy Screen mode
            </p>
            <div className="flex gap-0.5 mt-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-2.5 w-2.5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
          <a href="https://trksy.org/aff_c?offer_id=2691&aff_id=14999&source=privdis" target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full bg-gradient-to-r from-stat-icon to-emerald-400 px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity">
            Continue
          </a>
        </div>

        {/* Error message */}
        {verifyState === "error" && (
          <div className="w-full animate-in fade-in slide-in-from-top-2 duration-300 rounded-lg bg-red-950/80 border border-red-900/50 px-3 py-2">
            <p className="text-[11px] font-bold text-red-400 text-center">1 Deal is not completed</p>
          </div>
        )}

        {/* Verify button */}
        <button
          onClick={handleVerify}
          disabled={verifyState === "loading"}
          className="w-full rounded-lg bg-gradient-to-r from-stat-icon to-emerald-400 py-2 text-xs font-bold text-white hover:opacity-90 transition-opacity disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {verifyState === "loading" ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Verifying...
            </>
          ) : (
            "Verify"
          )}
        </button>

        <p className="text-[10px] font-semibold text-primary text-center">
          System may trigger alert if session is left incomplete
        </p>
      </div>
    </div>
  );
};

export default VerifyModal;
