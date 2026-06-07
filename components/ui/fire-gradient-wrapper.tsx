import React, { ReactNode } from "react";

interface FireGradientWrapperProps {
  children: ReactNode;
  /** Percentage of card covered by gradient (0-100) */
  coverage?: number;
  /** Animation duration in milliseconds */
  animationDuration?: number;
  /** Animation delay in milliseconds */
  animationDelay?: number;
  /** Custom gradient colors (fire colors by default) */
  gradientColors?: {
    color1?: string;
    color2?: string;
    color3?: string;
    color4?: string;
    color5?: string;
  };
  /** Cubic bezier curve values */
  cubicBezier?: string;
  className?: string;
}

export const FireGradientWrapper: React.FC<FireGradientWrapperProps> = ({
  children,
  coverage = 45,
  animationDuration = 300,
  animationDelay = 0,
  gradientColors = {},
  className = "",
}) => {
  const { color1 = "hsla(22,86%,53%,1)", color2 = "hsla(22,86%,53%,1)" } =
    gradientColors;

  const gradientStyle = {
    background: `
      radial-gradient(at 91% 38%, ${color1}  0px, transparent 50%),
      radial-gradient(at 12% 82%, ${color2} 0px, transparent 50%);`,
  };

  return (
    <div className={`group relative rounded-lg overflow-hidden ${className}`}>
      {/* Gradient Overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 transition-opacity rounded-lg opacity-0 pointer-events-none group-hover:opacity-100"
        style={{
          ...gradientStyle,
          height: `${coverage}%`,
          backgroundColor: "hsla(44,100%,63%,0.7)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%,  rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
          transitionDuration: `${animationDuration}ms`,
          transitionDelay: `${animationDelay}ms`,
        }}
      />

      {/* Card Content */}
      <div className="relative z-20">{children}</div>

      <style jsx>{`
        .group:hover .absolute {
          animation: slideUpFade ${animationDuration}ms ease-in-out
            ${animationDelay}ms both;
        }

        @keyframes slideUpFade {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default FireGradientWrapper;
