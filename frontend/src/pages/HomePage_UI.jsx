import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      <!-- TopNavBar -->
<nav className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-desktop h-16 bg-primary dark:bg-surface-deep shadow-md">
<div className="flex items-center gap-8">
<div className="text-headline-md font-headline-md font-bold text-on-primary">Check It</div>
<div className="hidden md:flex gap-6">
<a className="text-on-primary border-b-2 border-secondary-container pb-1 font-label-caps text-label-caps hover:text-secondary-container transition-colors opacity-80" href="#">Detection</a>
<a className="text-on-primary/70 font-body-md text-body-md font-label-caps text-label-caps hover:text-secondary-container transition-colors" href="#">Report Incident</a>
<a className="text-on-primary/70 font-body-md text-body-md font-label-caps text-label-caps hover:text-secondary-container transition-colors" href="#">My Reports</a>
<a className="text-on-primary/70 font-body-md text-body-md font-label-caps text-label-caps hover:text-secondary-container transition-colors" href="#">How It Works</a>
</div>
</div>
<div className="flex items-center">
<button aria-label="User profile" className="text-on-primary hover:text-secondary-container transition-colors">
<span className="material-symbols-outlined text-2xl" data-icon="account_circle">account_circle</span>
</button>
</div>
</nav>
<!-- Main Content Canvas -->
<main className="flex-grow relative">
<!-- Hero Section with Grid Background -->
<div className="absolute inset-0 bg-grid-pattern z-0 pointer-events-none"></div>
<div className="relative z-10 w-full max-w-container-max mx-auto px-margin-desktop py-stack-lg md:py-[80px] flex flex-col items-center text-center">
<h1 className="font-display text-display text-surface-deep mb-stack-md max-w-3xl">Truth in the Age of AI.</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-stack-lg">
                Professional deepfake detection and structured cybercrime reporting tools for a safer digital world.
            </p>
<!-- Primary Action Cards (Bento/Asymmetric Layout) -->
<div className="grid grid-cols-1 md:grid-cols-2 gap-gutter w-full max-w-4xl mb-stack-lg">
<!-- Action Card 1: Check Media -->
<div className="bg-surface-container-lowest border border-border-subtle rounded-xl p-gutter shadow-[0_4px_20px_rgba(10,25,47,0.04)] hover:shadow-[0_8px_30px_rgba(10,25,47,0.08)] transition-all group relative overflow-hidden flex flex-col items-start text-left cursor-pointer">
<div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
<span className="material-symbols-outlined text-6xl text-surface-deep" data-icon="troubleshoot">troubleshoot</span>
</div>
<div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center mb-stack-md">
<span className="material-symbols-outlined text-surface-deep" data-icon="upload_file">upload_file</span>
</div>
<h2 className="font-headline-md text-headline-md text-surface-deep mb-stack-sm">Check Media</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-stack-md flex-grow">
                        Upload video, audio, or images for advanced AI analysis and deepfake detection algorithms.
                    </p>
<button className="bg-surface-deep text-on-primary font-label-caps text-label-caps px-6 py-3 rounded w-full hover:bg-primary-container transition-colors flex items-center justify-center gap-2 mt-auto">
                        Start Analysis
                        <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
<!-- Action Card 2: Report Incident -->
<div className="bg-surface-container-lowest border border-border-subtle rounded-xl p-gutter shadow-[0_4px_20px_rgba(10,25,47,0.04)] hover:shadow-[0_8px_30px_rgba(10,25,47,0.08)] transition-all group relative overflow-hidden flex flex-col items-start text-left cursor-pointer">
<div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
<span className="material-symbols-outlined text-6xl text-surface-deep" data-icon="report">report</span>
</div>
<div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center mb-stack-md">
<span className="material-symbols-outlined text-surface-deep" data-icon="gavel">gavel</span>
</div>
<h2 className="font-headline-md text-headline-md text-surface-deep mb-stack-sm">Report an Incident</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-stack-md flex-grow">
                        Start a guided, structured report for cybercrime instances. Secure and confidential process.
                    </p>
<button className="border border-secondary text-secondary font-label-caps text-label-caps px-6 py-3 rounded w-full hover:bg-secondary hover:text-on-secondary transition-colors flex items-center justify-center gap-2 mt-auto">
                        Begin Report
                        <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</div>
<!-- Trust Strip -->
<div className="w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-4 py-stack-md border-t border-border-subtle">
<div className="flex items-center gap-2 text-surface-deep">
<span className="material-symbols-outlined text-status-risk-low" data-icon="verified_user">verified_user</span>
<span className="font-body-md text-body-md font-medium">Over 50,000 analyses performed.</span>
</div>
<div className="hidden md:block w-1 h-1 rounded-full bg-border-subtle"></div>
<div className="text-on-surface-variant font-body-sm text-body-sm text-center md:text-left">
                    Supporting digital safety for researchers, institutions, and citizens worldwide.
                </div>
</div>
</div>
</main>
<!-- Footer -->
<footer className="w-full py-stack-lg px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter bg-surface-container-lowest dark:bg-surface-dim border-t border-border-subtle mt-auto">
<div className="flex flex-col gap-stack-sm">
<div className="font-headline-sm text-headline-sm font-bold text-primary">Check It</div>
<p className="font-body-sm text-body-sm text-primary dark:text-on-surface">© 2024 Check It. Official Cybercrime Assistance Portal.</p>
<p className="font-body-sm text-body-sm text-ink-subtle italic mt-2 max-w-md">Disclaimer: Check It provides indicative risk assessments based on algorithmic analysis. It is not a substitute for formal legal certification or professional forensic investigation.</p>
</div>
<div className="flex gap-stack-lg md:justify-end items-start">
<div className="flex flex-col gap-2">
<a className="font-label-caps text-label-caps text-secondary font-bold hover:text-primary transition-colors Standard link hover" href="#">Crisis Helpline</a>
<a className="font-label-caps text-label-caps text-ink-subtle hover:text-primary transition-colors Standard link hover" href="#">Cybercrime.gov.in</a>
</div>
<div className="flex flex-col gap-2">
<a className="font-label-caps text-label-caps text-ink-subtle hover:text-primary transition-colors Standard link hover" href="#">Privacy Policy</a>
<a className="font-label-caps text-label-caps text-ink-subtle hover:text-primary transition-colors Standard link hover" href="#">Terms of Service</a>
</div>
</div>
</footer>
    </>
  );
}
