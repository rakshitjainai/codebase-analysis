import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import Popup from "reactjs-popup";

interface VerificationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    by: string;
    status: string;
    on: string;
    expires?: string;
    expired?: boolean;
    to: string;
    ipfs?: string;
  };
  baseColor: string;
}

export function VerificationDialog({
  isOpen,
  onClose,
  data,
  baseColor,
}: VerificationDialogProps) {
  const router = useRouter();
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);

  const verificationSteps = [
    {
      title: "Organisation",
      value: data.by,
      verified: data.status === "verified",
    },
    {
      title: "Issue Date",
      value: data.on || "N/A",
      verified: !!data.on,
    },
    {
      title: "Expiry Date",
      value: data.expires || "Never Expires",
      verified: !data.expired,
    },
    {
      title: "Recipient Name",
      value: data.to,
      verified: !!data.to,
    },
    {
      title: "IPFS Hash",
      value: data.ipfs || "N/A",
      verified: !!data.ipfs,
    },
  ];

  useEffect(() => {
    if (isOpen) {
      setVisibleSteps([]);
      verificationSteps.forEach((_, index) => {
        setTimeout(() => {
          setVisibleSteps((prev) => [...prev, index]);
        }, index * 360);
      });
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Popup
          open={isOpen}
          onClose={onClose}
          modal
          overlayStyle={{
            background: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(2px)",
          }}
          contentStyle={{
            maxWidth: "420px",
            width: "90%",
            borderRadius: "16px",
            padding: "0",
            border: "none",
            background: "transparent",
            boxShadow: "none",
            fontFamily: '"Source Sans Pro", "Inter", sans-serif',
          }}
          position="center center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-full bg-white/80 backdrop-blur-2xl border border-white/40 shadow-xl shadow-black/5 rounded-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100 overflow-hidden">
              <div className="relative flex items-center gap-3 z-10">
                <div className="bg-gray-100 border border-gray-200 w-10 h-10 rounded-lg flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-gray-900 font-sourceSansPro">
                    Verification Status
                  </h2>
                  <p className="text-gray-600 text-xs font-medium mt-0.5 font-sourceSansPro leading-tight">
                    Checking credential authenticity
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(0, 0, 0, 0.05)" }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="relative z-10 bg-gray-100 border border-gray-200 text-gray-600 rounded-md p-1.5 transition-all hover:bg-gray-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </motion.button>
            </div>

            {/* Content */}
            <div className="px-6 py-4 space-y-3">
              {verificationSteps.map((step, index) => (
                <AnimatePresence key={index}>
                  {visibleSteps.includes(index) && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{
                        duration: 0.3,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                      whileHover={{
                        y: -1,
                        boxShadow: "0 8px 25px -8px rgba(0, 0, 0, 0.1)",
                      }}
                      className="flex items-start gap-3 p-4 rounded-xl bg-gray-50/80 backdrop-blur-sm border border-gray-200/50 transition-all hover:bg-white/90 hover:border-gray-300/60"
                    >
                      {/* Status Icon */}
                      <div className="flex items-center justify-center flex-shrink-0">
                        {step.verified ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              duration: 0.3,
                              ease: [0.25, 0.46, 0.45, 0.94],
                              delay: 0.1,
                            }}
                            className="w-10 h-10 rounded-lg flex items-center justify-center shadow-sm"
                            style={{ backgroundColor: baseColor }}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-5 h-5 text-white"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.5}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </motion.div>
                        ) : (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              duration: 0.3,
                              ease: [0.25, 0.46, 0.45, 0.94],
                              delay: 0.1,
                            }}
                            className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center shadow-sm"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-4 h-4 text-gray-500"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </motion.div>
                        )}
                      </div>

                      {/* Step Details */}
                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex items-center justify-between mb-1.5">
                          <p className="text-sm font-semibold text-gray-900 tracking-tight font-sourceSansPro">
                            {step.title}
                          </p>
                          <motion.div
                            initial={{ opacity: 0, x: 8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 }}
                            className="flex items-center gap-1.5"
                          >
                            {step.verified ? (
                              <>
                                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: baseColor }}></div>
                                <p className="text-xs font-medium uppercase tracking-wider font-sourceSansPro" style={{ color: baseColor }}>
                                  Verified
                                </p>
                              </>
                            ) : (
                              <>
                                <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider font-sourceSansPro">
                                  Not verified
                                </p>
                              </>
                            )}
                          </motion.div>
                        </div>
                        <p className="text-sm text-gray-600 break-all leading-relaxed font-medium mb-2 font-sourceSansPro">
                          {step.value}
                        </p>
                      </div>
                    </motion.div>
                  )}
                  {!visibleSteps.includes(index) && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-start gap-3 p-4 rounded-xl bg-gray-50/60 backdrop-blur-sm border border-gray-200/40"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                          />
                        </svg>
                      </motion.div>
                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
                          <div className="h-3 bg-gray-200 rounded w-12 animate-pulse"></div>
                        </div>
                        <div className="h-3 bg-gray-200 rounded w-full animate-pulse mb-2"></div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>

            {/* File Verification Portal Button */}
            <div className="px-6 pb-6">
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 font-medium text-sm transition-all hover:bg-gray-100 hover:border-gray-300 font-sourceSansPro"
                onClick={() => {
                  onClose(); // Close the dialog first
                  router.push('/verify');
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Open File Verification Portal
              </motion.button>
            </div>
          </motion.div>
        </Popup>
      )}
    </AnimatePresence>
  );
}
