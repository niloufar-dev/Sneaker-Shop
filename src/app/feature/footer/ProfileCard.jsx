
import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.06 18.34H5.12V9.1h2.94v9.24ZM6.59 7.84a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Zm11.75 10.5H15.4v-4.5c0-1.08-.02-2.46-1.5-2.46-1.5 0-1.73 1.17-1.73 2.38v4.58H9.23V9.1h2.82v1.26h.04c.39-.73 1.35-1.5 2.77-1.5 2.96 0 3.48 1.95 3.48 4.48v5Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 17-5-5 5-5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
    </svg>
  );
}

function ZapIcon() {
  return (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m13 2-3 9h8L9 22l3-9H4l9-11Z" />
    </svg>
  );
}

export default function ProfileCard() {
  return (
    <div className="w-full bg-[#101010] py-8">
      <Card className="w-[85%] overflow-hidden rounded-3xl border border-white/10 bg-[#151515] p-0 text-white shadow-2xl shadow-black/20 m-auto">

      <CardContent className="grid grid-cols-1 gap-0 p-0 md:grid-cols-[0.85fr_1.35fr]">

        
        <div className="relative min-h-67.5 overflow-hidden md:min-h-127.5">
          <Image
            src="/nilou.jpg"
            alt="Niloufar"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#d6a76b]/50 text-[#e4b77d]">
            <CodeIcon />
          </div>
        </div>

        
        <div className="flex flex-col justify-center gap-7 p-6 sm:p-9 lg:p-12">

          
          <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            Available for opportunities
          </div>

        
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Niloufar Mohammadi
            </h2>

            <p className="text-xl font-medium text-[#d9ad79] sm:text-2xl">
              Front-End Developer
            </p>

            <div className="h-1 w-24 rounded-full bg-[#d9ad79]" />
          </div>

          
          <p className="max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Passionate front-end developer focused on
            building modern, responsive and user-friendly
            web experiences with React and Next.js.
          </p>

          
          <div className="flex flex-wrap items-center gap-3">

            <a
              href="https://github.com/niloufar-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9ad79]/40 text-white transition hover:bg-[#d9ad79] hover:text-black"
            >
              <GithubIcon />
            </a>

            <a
              href="https://www.linkedin.com/in/niloufar-mohammadi-a0b2503ab"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9ad79]/40 text-white transition hover:bg-[#d9ad79] hover:text-black"
            >
              <LinkedinIcon />
            </a>

            <a
              href="https://www.instagram.com/niloufar_dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9ad79]/40 text-white transition hover:bg-[#d9ad79] hover:text-black"
            >
              <InstagramIcon />
            </a>

            <a
            href="/Niloufar-CV.pdf"
            download
            className="flex h-12 items-center justify-center rounded-full bg-[#d9ad79] px-6 text-sm font-semibold text-black transition hover:bg-[#edc89b]"
          >
            Download CV
            <span className="ml-2">↓</span>
          </a>
          </div>

          
          <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">

            <div className="flex items-center gap-3 text-sm text-gray-300">
              <span className="text-[#d9ad79]"><CodeIcon /></span>
              React & Next.js
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-300">
              <span className="text-[#d9ad79]"><LayersIcon /></span>
              Tailwind CSS
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-300">
              <span className="text-[#d9ad79]"><ZapIcon /></span>
              Clean Code
            </div>

          </div>
        </div>
      </CardContent>
    </Card>
    </div>
  );
}
