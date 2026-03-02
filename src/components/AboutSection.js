"use client";
import React from "react";

export default function AboutSection() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-16 px-4 bg-lilithgray">
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        {/* Text on the left */}
        <div className="flex-1 text-left">
          <h2 className="text-3xl font-bold text-white/95 mb-4">About Me</h2>
          <p className="text-lg text-white/95 mb-2">
            Hi! I'm Lily (not my real name), I am 19.
          </p>
          <p className="text-lg text-white/95 mb-2">
            I created this simple website to showcase what I’ve made in my free time and to share a bit about myself and what I enjoy doing. It includes silly projects that I make just for fun, as well as more serious work—such as the project I’m currently working on, which is an AI companion for the game War Thunder using text‑to‑speech and image recognition.
          </p>
          <p className="text-lg text-white/95 mb-2">
            whilst exploring this website you might see each page has a different theme or style this is to show my creativity and skills with web design and development
          </p>
          <p className="text-lg text-white/95 mb-4">
            Here are the languages I have used in my projects and the rough estimate of lines using some API routes from Git:
          </p>

          {/* Discord‑style code block */}
          <pre className="bg-[#2f3136] text-white font-mono text-sm p-4 rounded whitespace-pre-wrap">
            <code>
{`CSS             | Files: 7  | Lines:   476
JSON            | Files: 3  | Lines:  2607
JavaScript      | Files: 4  | Lines:    91
Markdown        | Files: 1  | Lines:   209
Python          | Files: 1  | Lines:    22
TypeScript      | Files: 8  | Lines:   849`}
            </code>
          </pre>
        </div>

        {/* Image on the right */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src="https://cdn.myanimelist.net/images/characters/12/492885.jpg"
            alt="Lilith portrait"
            width={320}
            height={320}
            className="rounded-xl shadow-lg bg-white"
          />
        </div>
      </div>
    </section>
  );
}
