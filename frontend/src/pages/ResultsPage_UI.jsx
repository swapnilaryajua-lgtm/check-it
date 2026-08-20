import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function ResultsPage() {
  return (
    <>
      <!-- TopNavBar -->
<nav className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-desktop h-16 bg-primary dark:bg-surface-deep text-on-primary dark:text-on-primary shadow-md transition-colors">
<div className="flex items-center space-x-8">
<span className="text-headline-md font-headline-md font-bold text-on-primary">Check It</span>
<div className="hidden md:flex space-x-6">
<a className="text-on-primary border-b-2 border-secondary-container pb-1 font-body-md text-body-md opacity-80 transition-colors" href="#">Detection</a>
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">Report Incident</a>
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">My Reports</a>
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">How It Works</a>
</div>
</div>
<div className="flex items-center">
<button aria-label="User profile" className="hover:text-secondary-container transition-colors">
<span className="material-symbols-outlined" style={{'fontVariationSettings': ''FILL' 1'}}>account_circle</span>
</button>
</div>
</nav>
<!-- Main Content -->
<main className="flex-grow pt-[80px] pb-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
<!-- Header & Disclaimer -->
<div className="mb-stack-lg flex flex-col space-y-4">
<div className="flex justify-between items-end">
<div>
<h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">Detection Results</h1>
<p className="font-mono-data text-mono-data text-ink-subtle mt-1">Analysis ID: AI-2024-884A | Timestamp: 2024-10-27 14:32 UTC</p>
</div>
<div className="hidden md:flex space-x-4">
<button className="bg-surface-deep text-on-primary font-label-caps text-label-caps px-6 py-3 rounded hover:opacity-90 transition-opacity shadow-sm">
                        Use in Cybercrime Report
                    </button>
<button className="border border-secondary text-secondary font-label-caps text-label-caps px-6 py-3 rounded hover:bg-surface-container transition-colors">
                        Download PDF Report
                    </button>
</div>
</div>
<!-- Disclaimer Banner -->
<div className="bg-surface-container flex items-center p-4 rounded border-l-4 border-status-risk-high shadow-sm">
<span className="material-symbols-outlined text-status-risk-high mr-3">info</span>
<p className="font-body-sm text-body-sm text-on-surface">This result is an indicative AI assessment and is not certified legal evidence.</p>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
<!-- Main Analysis Area -->
<div className="lg:col-span-8 flex flex-col space-y-gutter">
<!-- Video Timeline Card -->
<div className="bg-surface-container-lowest border border-border-subtle rounded-lg p-6 shadow-[0_4px_20px_rgba(10,25,47,0.04)]">
<div className="flex justify-between items-center mb-4 border-b border-border-subtle pb-2">
<h2 className="font-headline-sm text-headline-sm text-primary">Media Timeline Analysis</h2>
<span className="font-label-caps text-label-caps text-ink-subtle">Duration: 00:02:45</span>
</div>
<div className="relative w-full h-64 bg-surface-container rounded mb-6 overflow-hidden border border-border-subtle group">
<!-- Video Placeholder -->
<div className="absolute inset-0 bg-cover bg-center w-full h-full opacity-50 grayscale transition-all group-hover:grayscale-0" data-alt="A pristine, highly detailed corporate modern interface showing a placeholder for a video player. The overall aesthetic is clean, professional, and authoritative, relying on stark whites, subtle grey borders, and deep navy accents. The mood is analytical and secure, devoid of alarmist hacker tropes. The lighting is high-key and uniform." style={{'backgroundImage': 'url('https://lh3.googleusercontent.com/aida-public/AB6AXuCLUFnBS-pWUHFlhWMAduuR8E8-Q5WPwewuL7SYn-y8DHODXj5dITKeiugqdCmCAMn0EQ_9iXTocMkXRCzqBzeKBxaTCxllrOOGyTC0dysJFI5xdIQWOZjgnyqKMCxseDv2ncdU_cRJdwuYbT6g5VwrGh1AnRk2dBbzbSN3VkuhbOvxNgAcgEIIzuQ5waaujSQhsoYsWNDZzaw-wxGi8NQJoHlfywBiGBT_1ntVC-bSM41_oIuF-Hc2mz8PBlhjtZkapMlRI79Frmg')'}}></div>
<div className="absolute inset-0 flex items-center justify-center">
<span className="material-symbols-outlined text-display text-primary/50 group-hover:text-primary transition-colors cursor-pointer">play_circle</span>
</div>
</div>
<!-- Scrubber -->
<div className="relative w-full h-12">
<!-- Timeline track -->
<div className="absolute top-1/2 -translate-y-1/2 w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
<!-- Amber Highlight 1 -->
<div className="absolute h-full bg-[#FFBF00]/60 left-[20%] w-[15%]"></div>
<!-- Teal Highlight 1 -->
<div className="absolute h-full bg-secondary/40 left-[45%] w-[10%]"></div>
<!-- Amber Highlight 2 -->
<div className="absolute h-full bg-[#FFBF00]/80 left-[65%] w-[25%]"></div>
</div>
<!-- Playhead -->
<div className="absolute top-1/2 -translate-y-1/2 left-[30%] w-1 h-6 bg-surface-deep shadow-sm cursor-col-resize"></div>
<!-- Timeline Labels -->
<div className="absolute top-full mt-1 w-full flex justify-between font-mono-data text-mono-data text-ink-subtle text-[10px]">
<span className="">0:00</span>
<span className="">1:00</span>
<span className="">2:00</span>
<span className="">2:45</span>
</div>
</div>
</div>
<!-- Signals Breakdown Panel -->
<div className="bg-surface-container-lowest border border-border-subtle rounded-lg p-6 shadow-[0_4px_20px_rgba(10,25,47,0.04)]">
<h2 className="font-headline-sm text-headline-sm text-primary mb-4 border-b border-border-subtle pb-2">Signals Breakdown</h2>
<div className="space-y-3">
<div className="p-4 border border-secondary-fixed-dim bg-secondary/5 rounded flex items-start">
<span className="material-symbols-outlined text-secondary mr-3 mt-0.5" style={{'fontVariationSettings': ''FILL' 1'}}>face</span>
<div>
<p className="font-body-md text-body-md font-semibold text-primary">Face inconsistency detected</p>
<p className="font-body-sm text-body-sm text-ink-subtle">Frames 124-180 exhibit temporal jitter indicative of face-swapping algorithms.</p>
</div>
</div>
<div className="p-4 border border-[#FFBF00]/50 bg-[#FFBF00]/5 rounded flex items-start">
<span className="material-symbols-outlined text-[#FFBF00] mr-3 mt-0.5" style={{'fontVariationSettings': ''FILL' 1'}}>graphic_eq</span>
<div>
<p className="font-body-md text-body-md font-semibold text-primary">Audio spectrogram anomaly</p>
<p className="font-body-sm text-body-sm text-ink-subtle">High frequency synthetic artifacts detected consistent with neural voice cloning.</p>
</div>
</div>
<div className="p-4 border border-border-subtle rounded flex items-start">
<span className="material-symbols-outlined text-ink-subtle mr-3 mt-0.5">avatar</span>
<div>
<p className="font-body-md text-body-md font-semibold text-primary">Metadata Intact</p>
<p className="font-body-sm text-body-sm text-ink-subtle">No obvious manipulation in EXIF data, though encoding patterns suggest re-compression.</p>
</div>
</div>
</div>
</div>
</div>
<!-- Sidebar (Risk Gauge) -->
<div className="lg:col-span-4 flex flex-col space-y-gutter">
<!-- Risk Score Card -->
<div className="bg-surface-container-lowest border border-border-subtle rounded-lg p-6 shadow-[0_4px_20px_rgba(10,25,47,0.04)] flex flex-col items-center text-center">
<h2 className="font-headline-sm text-headline-sm text-primary w-full text-left mb-6 border-b border-border-subtle pb-2">AI Generation Probability</h2>
<div className="relative w-48 h-48 mb-4">
<!-- Simple SVG representation of a gauge -->
<svg className="w-full h-full overflow-visible" viewBox="0 0 100 50">
<!-- Background track -->
<path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#E2E8F0" stroke-linecap="round" stroke-width="12"></path>
<!-- Colored track -->
<path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="url(#gauge-gradient)" stroke-dasharray="125.6" stroke-dashoffset="27.6" stroke-linecap="round" stroke-width="12"></path>
<defs>
<linearGradient id="gauge-gradient" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" stop-color="#10B981"></stop>
<stop offset="50%" stop-color="#FFBF00"></stop>
<stop offset="100%" stop-color="#E11D48"></stop>
</linearGradient>
</defs>
<!-- Needle -->
<g transform="translate(50, 50) rotate(50)"> <!-- Rotation roughly corresponds to 78% -->
<polygon fill="#0A192F" points="-2,0 2,0 0,-35"></polygon>
<circle cx="0" cy="0" fill="#0A192F" r="4"></circle>
</g>
</svg>
<div className="absolute bottom-0 left-0 w-full text-center pb-2">
<span className="font-display text-display text-[#E11D48]">78%</span>
</div>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-1">Likely AI-Generated</h3>
<p className="font-mono-data text-mono-data text-ink-subtle mb-6">Confidence Band: ±5% margin of error</p>
<div className="w-full space-y-2 mt-auto">
<div className="flex justify-between items-center font-body-sm text-body-sm">
<span className="text-ink-subtle">Visual Analysis</span>
<span className="font-semibold text-primary">82%</span>
</div>
<div className="w-full bg-surface-container rounded-full h-1.5 mb-2">
<div className="bg-[#E11D48] h-1.5 rounded-full" style={{'width': '82%'}}></div>
</div>
<div className="flex justify-between items-center font-body-sm text-body-sm">
<span className="text-ink-subtle">Audio Analysis</span>
<span className="font-semibold text-primary">74%</span>
</div>
<div className="w-full bg-surface-container rounded-full h-1.5 mb-2">
<div className="bg-[#FFBF00] h-1.5 rounded-full" style={{'width': '74%'}}></div>
</div>
</div>
</div>
<!-- Mobile Action Buttons -->
<div className="md:hidden flex flex-col space-y-4">
<button className="bg-surface-deep text-on-primary w-full font-label-caps text-label-caps px-6 py-3 rounded hover:opacity-90 transition-opacity shadow-sm">
                        Use in Cybercrime Report
                    </button>
<button className="border border-secondary text-secondary w-full font-label-caps text-label-caps px-6 py-3 rounded hover:bg-surface-container transition-colors">
                        Download PDF Report
                    </button>
</div>
</div>
</div>
</main>
<!-- Footer -->
<footer className="w-full py-stack-lg px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter bg-surface-container-lowest dark:bg-surface-dim text-primary dark:text-on-surface border-t border-border-subtle">
<div className="flex items-center">
<span className="font-headline-sm text-headline-sm font-bold text-primary">Check It</span>
<span className="ml-4 font-body-sm text-body-sm text-ink-subtle">© 2024 Check It. Official Cybercrime Assistance Portal.</span>
</div>
<div className="flex flex-wrap justify-end gap-x-6 gap-y-2 font-label-caps text-label-caps">
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Crisis Helpline</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Cybercrime.gov.in</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Terms of Service</a>
</div>
</footer>
    </>
  );
}
