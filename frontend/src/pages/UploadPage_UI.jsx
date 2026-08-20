import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function UploadPage() {
  return (
    <>
      <!-- TopNavBar (Shared Component) -->
<nav className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-desktop h-16 bg-primary dark:bg-surface-deep shadow-md">
<div className="flex items-center gap-8">
<div className="text-headline-md font-headline-md font-bold text-on-primary">Check It</div>
<div className="hidden md:flex gap-6">
<!-- Active Navigation -->
<a className="text-on-primary border-b-2 border-secondary-container pb-1 font-headline-sm text-headline-sm opacity-80 transition-colors" href="#">Detection</a>
<!-- Inactive Navigation -->
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">Report Incident</a>
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">My Reports</a>
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">How It Works</a>
</div>
</div>
<div className="flex items-center">
<button aria-label="account_circle" className="text-on-primary hover:text-secondary-container transition-colors">
<span className="material-symbols-outlined" style={{'fontSize': '28px'}}>account_circle</span>
</button>
</div>
</nav>
<!-- Main Canvas -->
<main className="flex-grow pt-24 pb-16 px-margin-mobile md:px-margin-desktop flex flex-col items-center">
<div className="w-full max-w-container-max mx-auto">
<!-- Page Header -->
<div className="mb-stack-lg text-center">
<h1 className="font-headline-lg text-headline-lg text-primary mb-stack-sm">Initiate Analysis</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Securely upload media files for deepfake and manipulation detection. Check It employs advanced biometric and contextual analysis.</p>
</div>
<!-- Upload Zone & Active State Split -->
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
<!-- Main Upload Area -->
<div className="lg:col-span-8">
<div className="bg-surface-container-lowest border border-border-subtle rounded-xl p-stack-lg shadow-[0_4px_20px_rgba(10,25,47,0.04)] h-full flex flex-col items-center justify-center relative overflow-hidden group transition-all duration-300">
<!-- Overlay for Active Analysis State -->
<div className="absolute inset-0 bg-surface-container-lowest/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-stack-lg">
<!-- Analysis Graphic -->
<div className="w-32 h-32 mb-stack-md relative flex items-center justify-center">
<!-- Outer rotating ring -->
<svg className="absolute inset-0 w-full h-full text-secondary animate-[spin_4s_linear_infinite]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 100 100">
<circle cx="50" cy="50" r="48" stroke-dasharray="80 20 40 60"></circle>
</svg>
<!-- Inner rotating ring -->
<svg className="absolute inset-2 w-28 h-28 text-outline animate-[spin_3s_linear_infinite_reverse]" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 100 100">
<circle cx="50" cy="50" opacity="0.5" r="48" stroke-dasharray="100 40"></circle>
</svg>
<!-- Center Icon -->
<span className="material-symbols-outlined text-4xl text-primary animate-pulse-subtle" data-icon="policy">policy</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-stack-sm text-center">Analysis in Progress</h3>
<!-- Current Action Text -->
<div className="flex items-center gap-2 text-secondary mb-stack-lg bg-secondary-fixed/20 px-4 py-2 rounded-full">
<span className="material-symbols-outlined text-sm animate-spin" data-icon="sync">sync</span>
<span className="font-mono-data text-mono-data">Analyzing facial consistency...</span>
</div>
<!-- Progress Bar Container -->
<div className="w-full max-w-md bg-surface-variant rounded-full h-2 mb-stack-sm overflow-hidden relative">
<div className="bg-primary h-full rounded-full animate-progress" style={{'width': '45%'}}></div>
</div>
<!-- File Info & Percentage -->
<div className="flex justify-between w-full max-w-md font-body-sm text-body-sm text-on-surface-variant">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-base" data-icon="movie">movie</span>
<span className="">suspicious_clip.mp4</span>
</div>
<span className="font-mono-data text-mono-data font-semibold">45%</span>
</div>
</div>
<!-- Underlying Upload UI (Partially visible through blur if desired, but conceptually hidden during this state) -->
<div className="text-center opacity-20 pointer-events-none">
<span className="material-symbols-outlined text-display text-outline mb-stack-md" data-icon="cloud_upload">cloud_upload</span>
<h2 className="font-headline-md text-headline-md text-primary mb-stack-sm">Drag and drop files here</h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg">Supports Video (MP4, MOV), Audio (WAV, MP3), and Images (JPG, PNG).</p>
<div className="flex justify-center gap-4 text-outline">
<span className="material-symbols-outlined text-2xl" data-icon="video_file">video_file</span>
<span className="material-symbols-outlined text-2xl" data-icon="audio_file">audio_file</span>
<span className="material-symbols-outlined text-2xl" data-icon="image">image</span>
</div>
</div>
</div>
</div>
<!-- Contextual Sidebar -->
<div className="lg:col-span-4 flex flex-col gap-stack-md">
<!-- Protocol Info Card -->
<div className="bg-surface-container-lowest border border-border-subtle rounded-xl p-stack-md shadow-[0_4px_20px_rgba(10,25,47,0.04)]">
<div className="flex items-center gap-3 mb-stack-sm">
<div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-sm" data-icon="shield">shield</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">Verification Protocol</h3>
</div>
<ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
<li className="flex gap-2">
<span className="material-symbols-outlined text-secondary text-base" data-icon="check_circle">check_circle</span>
<span className="">Metadata Extraction &amp; Integrity Check</span>
</li>
<li className="flex gap-2">
<span className="material-symbols-outlined text-secondary text-base animate-pulse" data-icon="radio_button_checked">radio_button_checked</span>
<span className="">Deep Learning Biometric Scan</span>
</li>
<li className="flex gap-2 opacity-50">
<span className="material-symbols-outlined text-base" data-icon="radio_button_unchecked">radio_button_unchecked</span>
<span className="">Contextual Audio-Visual Sync Analysis</span>
</li>
<li className="flex gap-2 opacity-50">
<span className="material-symbols-outlined text-base" data-icon="radio_button_unchecked">radio_button_unchecked</span>
<span className="">Final Probability Scoring</span>
</li>
</ul>
</div>
<!-- Disclaimer Card -->
<div className="bg-surface-bright border border-outline-variant rounded-xl p-stack-md flex items-start gap-3 mt-auto">
<span className="material-symbols-outlined text-secondary mt-1" data-icon="info">info</span>
<div>
<h4 className="font-label-caps text-label-caps text-on-surface mb-1">Disclaimer</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                                Results are an indicative risk assessment, not legal proof. This tool is designed to assist in preliminary evaluation and should be combined with expert forensic analysis for legal proceedings.
                            </p>
</div>
</div>
<!-- Cancel Action -->
<button className="w-full py-3 px-4 rounded-lg border border-border-subtle text-on-surface font-body-md font-medium hover:bg-surface-variant transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-sm" data-icon="cancel">cancel</span>
                        Abort Analysis
                    </button>
</div>
</div>
</div>
</main>
<!-- Footer (Shared Component) -->
<footer className="w-full py-stack-lg px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter bg-surface-container-lowest dark:bg-surface-dim border-t border-border-subtle mt-auto">
<div className="flex flex-col gap-2">
<div className="font-headline-sm text-headline-sm font-bold text-primary">Check It</div>
<div className="font-body-sm text-body-sm text-ink-subtle">© 2024 Check It. Official Cybercrime Assistance Portal.</div>
</div>
<div className="flex gap-6 md:justify-end items-center font-label-caps text-label-caps">
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Crisis Helpline</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Cybercrime.gov.in</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Terms of Service</a>
</div>
</footer>
    </>
  );
}
