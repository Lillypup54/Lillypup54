"use client";
import React from "react";

export default function HeroBanner() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Full-screen background video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        src="/celestial-veil.1920x1080.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Grid overlay above background, below masked text */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
        <svg width="100%" height="100%" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff22" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* SVG ClipPath for the masked text (one line, static) */}
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <defs>
            <clipPath id="text-clip">
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                fill="white"
                fontSize="12vw"
                fontWeight="bold"
                dominantBaseline="middle"
              >
                LILITH NODE
              </text>
            </clipPath>
          </defs>
        </svg>

        {/* Masked video (static) */}
        <div
          className="absolute top-0 left-0 w-full h-full pointer-events-none z-20"
          style={{
            clipPath: 'url(#text-clip)',
            WebkitClipPath: 'url(#text-clip)',
            overflow: 'hidden'
          }}
        >
          <video
            className="w-full h-full object-cover"
            src="/reverse.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>
    </div>
  );
}
