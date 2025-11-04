"use client";
import React from "react";
import Highlight from "@/utilitys/highlight";

export default function AboutSection() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-16 px-4 bg-lilithgray">
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        {/* Text on the left */}
        <div className="flex-1 text-left">
          <h2 className="text-3xl font-bold text-white/95 mb-4">
            <Highlight>About Me</Highlight>
          </h2>
          <p className="text-lg text-white/95 mb-2">
            Hi! <Highlight>I'm Lily</Highlight>, I am a developer which loves to mess around with new technologies, and try new things.
          </p>
          <p className="text-lg text-white/95 mb-2">
           My interests include <Highlight>backend development</Highlight> and <Highlight>artificial intelligence</Highlight>. I really enjoy working on things like chat bots and image recognition, finding new ways to make programs think and respond smarter. I know <Highlight>Python</Highlight>, <Highlight>Java</Highlight>, <Highlight>HTML</Highlight>, and <Highlight>CSS</Highlight>, and I’m always learning new stuff to improve my projects. I’m also pretty active on GitHub where I post different things I’m working on or experimenting with. I like building projects that mix logic with creativity and figuring out how everything works behind the scenes.
          </p>
        </div>
        {/* Image on the right */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src="/femboy.jpg"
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