"use client";
import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 flex items-center justify-between px-8 py-4 drop-shadow-xl"
      style={{
        background: 'rgba(71, 71, 71, 0.6)', // semi-transparent grey
        backdropFilter: 'blur(16px) saturate(180%)',
        WebkitBackdropFilter: 'blur(16px) saturate(180%)',
        borderBottom: '1px solid rgba(200,200,200,0.2)'
      }}
    >
      <div className="flex items-center space-x-3">
        {/* Logo */}
        <span className="text-2xl font-bold text-white tracking-tight">LILITH NODE</span>
      </div>
      <ul className="flex space-x-8">
        <li>
          <a href="#home" className="text-white hover:text-gray-300 transition-colors drop-shadow-xl">Home</a>
        </li>
        <li>
          <a href="#about" className="text-white hover:text-gray-300 transition-colors">About</a>
        </li>
        <li>
          <a href="#projects" className="text-white hover:text-gray-300 transition-colors">Projects</a>
        </li>
        <li>
          <a href="#contact" className="text-white hover:text-gray-300 transition-colors">Contact</a>
        </li>
      </ul>
    </nav>
  );
}
