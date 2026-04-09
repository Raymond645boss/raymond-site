import { useState, useEffect } from "react";
import { Shield, Apple, ChevronDown, Lock, Mail } from "lucide-react";
import PhoneMockup from "@/components/PhoneMockup";
import StatCard from "@/components/StatCard";
import TestimonialList from "@/components/TestimonialList";
import ProcessingDialog from "@/components/ProcessingDialog";

const PlayStoreIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.38l2.5 1.448a1 1 0 0 1 0 1.45l-2.5 1.448-2.533-2.533 2.533-2.814zM5.864 2.658L16.8 8.99l-2.302 2.302-8.635-8.635z" />
  </svg>
);

type Platform = "apple" | "google" | null;

const Index = () => {
  const [isPrivacy, setIsPrivacy] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>(null);
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setIsPrivacy((p) => !p), 1500);
    return () => clearInterval(interval);
  }, []);

  const platformText = {
    apple: {
      title: "Enter your Apple email to implement the privacy feature in your device settings.",
      placeholder: "email@icloud.com",
    },
    google: {
      title: "Enter your Google email to implement the privacy feature in your device settings.",
      placeholder: "email@gmail.com",
    },
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-background px-4 py-6">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-5">
        {/* Badge */}
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-muted-foreground">
          <Shield className="h-3.5 w-3.5 text-stat-icon" />
          Advanced Privacy Technology
        </div>

        {/* Hero heading */}
        <div className="text-center">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
            Enable the privacy feature on{" "}
            <span className="text-stat-icon">your smartphone</span>
          </h1>
          <p className="mt-2 text-sm font-bold text-muted-foreground">
            Protect your screen from prying eyes. The privacy feature limits side
            visibility so only you can see the content.
          </p>
        </div>

        {/* Phone */}
        <PhoneMockup isPrivacy={isPrivacy} />

        {/* Screen mode indicator */}
        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground transition-all duration-500">
          <span className={`h-2 w-2 rounded-full transition-colors duration-500 ${isPrivacy ? "bg-primary" : "bg-muted-foreground"}`} />
          {isPrivacy ? "Privacy Screen" : "Normal Screen"}
        </div>

        {/* Choose platform */}
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-xl font-semibold text-foreground">Choose your platform</h2>
          <ChevronDown className="h-5 w-5 text-muted-foreground animate-bounce" />
        </div>

        {/* Platform buttons */}
        <div className="grid w-full grid-cols-2 gap-3">
          <button
            onClick={() => setSelectedPlatform(selectedPlatform === "apple" ? null : "apple")}
            className={`flex items-center justify-center gap-2 rounded-xl border px-6 py-4 font-bold transition-colors ${
              selectedPlatform === "apple"
                ? "border-stat-icon bg-stat-icon/10 text-stat-icon"
                : "border-border bg-card text-foreground hover:bg-accent"
            }`}
          >
            <Apple className="h-5 w-5" />
            Apple
          </button>
          <button
            onClick={() => setSelectedPlatform(selectedPlatform === "google" ? null : "google")}
            className={`flex items-center justify-center gap-2 rounded-xl border px-6 py-4 font-bold transition-colors ${
              selectedPlatform === "google"
                ? "border-stat-icon bg-stat-icon/10 text-stat-icon"
                : "border-border bg-card text-foreground hover:bg-accent"
            }`}
          >
            <PlayStoreIcon />
            Google Play
          </button>
        </div>

        {/* Email section or Processing */}
        {selectedPlatform && !isProcessing && (
          <div className="flex w-full animate-in fade-in slide-in-from-top-4 duration-300 flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6">
            <p className="text-center text-sm font-bold text-muted-foreground">
              {platformText[selectedPlatform].title}
            </p>
            <div className="flex w-full items-center gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={platformText[selectedPlatform].placeholder}
                  className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-foreground placeholder:text-muted-foreground focus:border-stat-icon focus:outline-none focus:ring-1 focus:ring-stat-icon"
                />
              </div>
              <button
                disabled={!email.includes("@")}
                onClick={() => setIsProcessing(true)}
                className="shrink-0 rounded-xl bg-stat-icon px-5 py-3 font-semibold text-white transition-colors hover:bg-stat-icon/90 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-stat-icon"
              >
                Activate
              </button>
            </div>
          </div>
        )}

        {selectedPlatform && isProcessing && (
          <ProcessingDialog platform={selectedPlatform} email={email} />
        )}

        {/* Stats */}
        <StatCard />

        {/* Testimonials */}
        <TestimonialList />

        {/* Footer */}
        <div className="flex items-center gap-2 pb-4 text-xs font-bold text-muted-foreground">
          <Lock className="h-3.5 w-3.5" />
          Your data is protected and encrypted end-to-end
        </div>
      </div>
    </div>
  );
};

export default Index;
