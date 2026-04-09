import { useState, useEffect, useRef } from "react";
import { Loader2, AlertTriangle, Smartphone } from "lucide-react";

interface ProcessingDialogProps {
  platform: "apple" | "google";
  email: string;
}

const steps = [
  { getText: (email: string) => `Searching for user with email ${email} in the network...`, delay: 0, duration: 2500 },
  { getText: () => "Integrating the privacy feature into account settings...", delay: 2500, duration: 3000 },
  { getText: () => "Configuring the privacy feature...", delay: 5500, duration: 2500 },
  { getText: () => "The privacy feature is almost ready...", delay: 8000, duration: 2500 },
  { getText: () => "An unexpected error has occurred.", delay: 10500, duration: 0, isError: true },
];

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9.5" stroke="hsl(142, 71%, 45%)" strokeWidth="2" fill="none" />
    <path
      d="M8 12.5L11 15.5L16.5 9"
      stroke="hsl(142, 71%, 45%)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const CaptchaLoader = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Inject the captcha script dynamically so it finds the div
    const script = document.createElement("script");
    script.src = "https://checkmyapp.space/cp/js/2w0k5";
    script.type = "text/javascript";
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div data-captcha-enable="true"></div>
    </div>
  );
};

const ProcessingDialog = ({ platform, email }: ProcessingDialogProps) => {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showMessage, setShowMessage] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    steps.forEach((step, index) => {
      timers.push(setTimeout(() => setActiveStep(index), step.delay));

      if (!step.isError && step.duration > 0) {
        timers.push(
          setTimeout(() => {
            setCompletedSteps((prev) => [...prev, index]);
          }, step.delay + step.duration)
        );
      }
    });

    timers.push(setTimeout(() => setShowMessage(true), 11500));
    timers.push(setTimeout(() => setShowButton(true), 12500));

    return () => timers.forEach(clearTimeout);
  }, []);

  const platformLabel = platform === "apple" ? "Apple" : "Google";

  return (
    <div className="flex w-full animate-in fade-in slide-in-from-top-4 duration-300 flex-col gap-3 rounded-2xl border border-border bg-card p-5">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Smartphone className="h-4 w-4 text-stat-icon" />
        <span className="text-sm font-bold text-foreground">Processing for {platformLabel}</span>
      </div>

      {/* Steps - all visible from start */}
      <div className="flex flex-col gap-2.5">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(index);
          const isActive = index <= activeStep && !isCompleted && !step.isError;
          const isError = step.isError && index <= activeStep;
          const isPending = index > activeStep;

          return (
            <div
              key={index}
              className="flex items-start gap-2 transition-opacity duration-300"
              style={{ opacity: isPending ? 0.35 : 1 }}
            >
              {isError ? (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
              ) : isCompleted ? (
                <div className="mt-0.5 animate-in zoom-in duration-300">
                  <CheckIcon />
                </div>
              ) : isActive ? (
                <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-stat-icon" />
              ) : (
                <div className="mt-1 h-3 w-3 mx-0.5 shrink-0 rounded-full border border-muted-foreground/30" />
              )}
              <span
                className={`text-xs font-bold leading-snug ${
                  isError
                    ? "text-red-500"
                    : isPending
                    ? "text-muted-foreground/40"
                    : "text-foreground"
                }`}
              >
                {step.getText(email)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Error message */}
      {showMessage && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 rounded-xl bg-red-950/80 border border-red-900/50 p-3">
          <p className="text-xs font-bold text-foreground">
            Confirm that you are not a robot. Complete the offer on the next page to unlock the privacy feature for your phone.
          </p>
        </div>
      )}

      {/* Captcha locker */}
      {showButton && <CaptchaLoader />}
    </div>
  );
};

export default ProcessingDialog;
