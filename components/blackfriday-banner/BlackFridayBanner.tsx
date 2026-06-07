import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const BlackFridayBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const dismissed = sessionStorage.getItem("blackfriday-banner-dismissed");
    if (dismissed) {
      setIsVisible(false);
    }

    const endDate = new Date("2025-11-30T23:59:59-08:00");

    const updateCountdown = () => {
      const now = new Date();
      const difference = endDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setIsVisible(false);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("blackfriday-banner-dismissed", "true");
  };

  if (!isVisible) return null;

  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-brand-primary via-brand-primary-light to-brand-primary text-white">
      {/* Subtle mesh gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse at 0% 50%, rgba(255, 110, 48, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 100% 50%, rgba(255, 110, 48, 0.15) 0%, transparent 50%)
          `,
        }}
      />
      
      {/* Animated gradient accent */}
      <div
        className="pointer-events-none absolute inset-0 animate-subtle-shine"
        style={{
          background: `linear-gradient(90deg, 
            transparent 0%, 
            rgba(255, 255, 255, 0.05) 50%, 
            transparent 100%)`,
          transform: "translateX(-100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-stretch justify-between gap-4 px-4 py-4 md:flex-row md:items-center md:px-6 lg:gap-6">
        <div className="flex flex-1 items-center justify-center gap-6 text-center md:justify-start md:text-left">
          <div className="flex-1">
            <div className="mb-1 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <span className="rounded-md bg-brand-secondary px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-wide shadow-lg shadow-brand-secondary/30">
                Black Friday
              </span>
              <span className="text-[22px] font-bold tracking-tight">
                Save 50%
              </span>
            </div>
            <p className="mt-1.5 text-sm font-medium opacity-95">
              Use code{" "}
              <span className="rounded-md border border-white/20 bg-white/15 px-2.5 py-1 font-mono text-sm font-bold tracking-wide">
                BLACKF25
              </span>{" "}
              on annual plans
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:flex-wrap">
          <div className="flex items-center gap-2">
            <TimeUnit value={timeLeft.days} label="Days" />
            <Separator />
            <TimeUnit value={timeLeft.hours} label="Hours" />
            <Separator />
            <TimeUnit value={timeLeft.minutes} label="Mins" />
            <Separator />
            <TimeUnit value={timeLeft.seconds} label="Secs" />
          </div>

          <a
            href="https://app.certopus.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full max-w-[280px] whitespace-nowrap rounded-lg bg-brand-secondary px-7 py-3 text-center text-[15px] font-semibold tracking-wide text-white shadow-lg shadow-brand-secondary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-secondary-dark hover:shadow-xl hover:shadow-brand-secondary/35 md:w-auto"
          >
            Claim Offer →
          </a>

          <button
            onClick={handleDismiss}
            className="flex items-center justify-center rounded-md p-2 opacity-70 transition-all hover:bg-white/10 hover:opacity-100"
            aria-label="Dismiss banner"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes subtle-shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        .animate-subtle-shine {
          animation: subtle-shine 15s linear infinite;
        }
      `}</style>
    </div>
  );
};

const TimeUnit: React.FC<{ value: number; label: string }> = ({
  value,
  label,
}) => (
  <div className="flex min-w-[56px] flex-col items-center">
    <div className="min-w-[56px] rounded-lg border border-white/[0.18] bg-white/[0.12] px-3.5 py-2.5 text-center shadow-[0_2px_8px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-[12px]">
      <span className="font-mono text-[26px] font-bold leading-none tracking-tight">
        {String(value).padStart(2, "0")}
      </span>
    </div>
    <span className="mt-1.5 text-[11px] font-medium uppercase tracking-wide opacity-75">
      {label}
    </span>
  </div>
);

const Separator: React.FC = () => (
  <span className="mb-5 select-none text-[22px] font-semibold opacity-40">
    :
  </span>
);

export default BlackFridayBanner;
