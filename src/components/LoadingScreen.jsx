import React from "react";

const LoadingScreen = () => {
  return (
    <div className="w-full min-h-screen bg-[#0B0B0B] flex items-center justify-center p-4 overflow-hidden">
      <div className="flex flex-col items-center justify-center">
        
        {/* ECG Wave */}
        <div className="relative w-full  h-32 overflow-hidden">
          <svg
            className="absolute inset-0 w-[400%] h-full"   // ✅ Increased width for a wider wave
            viewBox="0 0 800 100"                         // ✅ Extended viewBox for longer wave
            preserveAspectRatio="none"
          >
            <defs>
              <pattern
                id="ecg-pattern"
                x="0"
                y="0"
                width="800"                                // ✅ Extended pattern repeat width
                height="100"
                patternUnits="userSpaceOnUse"
              >
                {/* ✅ Stretched ECG Path */}
                <path
                  d="
                    M0 50 L30 50 L45 20 L60 80 L75 30 L90 70 L105 50 
                    L120 55 L135 45 L150 50 L165 20 L180 80 L195 30 
                    L210 70 L225 50 L240 55 L255 45 L270 50 L300 50
                  "
                  stroke="#35AF87"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </pattern>
            </defs>

            {/* ✅ Larger background to show smooth animation */}
            <rect
              width="1200"
              height="100"
              fill="url(#ecg-pattern)"
              className="animate-ecg-scroll"
            />
          </svg>
        </div>

        {/* Text */}
        <p className="text-[#35AF87] mt-6 text-3xl font-bold tracking-tight animate-pulse">
          Monitoring Electricity...
        </p>
      </div>

      {/* ✅ Animation Styling */}
      <style jsx>{`
        @keyframes ecg-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-300px); /* ✅ match pattern width for smooth loop */
          }
        }
        .animate-ecg-scroll {
          animation: ecg-scroll 3s linear infinite; /* ✅ slowed for smoothness */
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
