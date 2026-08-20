import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function HowItWorksPage() {
  return (
    <>
      <!-- TopNavBar -->
<nav className="bg-primary dark:bg-surface-deep text-on-primary dark:text-on-primary fixed top-0 w-full z-50 flex justify-between items-center px-margin-desktop h-16 shadow-md docked full-width top-0">
<div className="flex items-center gap-8">
<div className="text-headline-md font-headline-md font-bold text-on-primary">Check It</div>
<div className="hidden md:flex gap-6 items-center">
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">Detection</a>
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">Report Incident</a>
<a className="text-on-primary/70 font-body-md text-body-md hover:text-secondary-container transition-colors" href="#">My Reports</a>
<a className="text-on-primary border-b-2 border-secondary-container pb-1 hover:text-secondary-container transition-colors opacity-80" href="#">How It Works</a>
</div>
</div>
<div className="flex items-center gap-4">
<button aria-label="User profile" className="hover:text-secondary-container transition-colors">
<span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
</button>
</div>
</nav>
<!-- Main Content Canvas -->
<main className="flex-grow pt-24 pb-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
<!-- Header Section -->
<header className="mb-stack-lg max-w-3xl">
<h1 className="font-display text-display text-primary mb-stack-sm">The Check It Protocol</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant">
                A transparent overview of how we detect synthetic media, the current benchmarks of our models, and our unwavering commitment to your data privacy. Understanding the limits of technology is the first step to digital trust.
            </p>
</header>
<!-- Grid Layout -->
<div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
<!-- Main Content Area (8 cols) -->
<div className="md:col-span-8 flex flex-col gap-stack-lg">
<!-- What We Detect -->
<section className="bg-surface-container-lowest rounded-xl border border-border-subtle p-gutter ambient-shadow">
<div className="flex items-center gap-3 mb-stack-md">
<span className="material-symbols-outlined text-secondary" data-icon="policy" data-weight="fill">policy</span>
<h2 className="font-headline-md text-headline-md text-primary">What We Detect</h2>
</div>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-stack-md">
<div className="p-stack-md bg-surface rounded-lg border border-border-subtle hover:border-secondary transition-colors">
<span className="material-symbols-outlined text-surface-tint mb-2 block" data-icon="face">face</span>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Deepfakes</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Facial manipulation, face swapping, and AI-generated personas in video media.</p>
</div>
<div className="p-stack-md bg-surface rounded-lg border border-border-subtle hover:border-secondary transition-colors">
<span className="material-symbols-outlined text-surface-tint mb-2 block" data-icon="graphic_eq">graphic_eq</span>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Voice Clones</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Synthetic audio generation and voice conversion attempting to impersonate individuals.</p>
</div>
<div className="p-stack-md bg-surface rounded-lg border border-border-subtle hover:border-secondary transition-colors">
<span className="material-symbols-outlined text-surface-tint mb-2 block" data-icon="image">image</span>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Synthetic Images</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Completely AI-generated images or heavily manipulated photographs altering context.</p>
</div>
</div>
</section>
<!-- Model Accuracy -->
<section className="bg-surface-container-lowest rounded-xl border border-border-subtle p-gutter ambient-shadow">
<div className="flex items-center gap-3 mb-stack-md">
<span className="material-symbols-outlined text-secondary" data-icon="insights" data-weight="fill">insights</span>
<h2 className="font-headline-md text-headline-md text-primary">Model Accuracy &amp; Benchmarks</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mb-stack-md">
                        Our detection models are continuously trained on the latest generative AI artifacts. While highly effective, they provide a probability score rather than an absolute binary decision.
                    </p>
<div className="space-y-4">
<div className="flex flex-col gap-2">
<div className="flex justify-between items-center">
<span className="font-label-caps text-label-caps text-primary">Video Analysis (Face &amp; Temporal)</span>
<span className="font-mono-data text-mono-data text-secondary">94.2%</span>
</div>
<div className="h-2 w-full bg-surface-variant rounded-full overflow-hidden">
<div className="h-full bg-secondary" style={{'width': '94.2%'}}></div>
</div>
</div>
<div className="flex flex-col gap-2">
<div className="flex justify-between items-center">
<span className="font-label-caps text-label-caps text-primary">Audio Forensics (Voice Cloning)</span>
<span className="font-mono-data text-mono-data text-secondary">91.8%</span>
</div>
<div className="h-2 w-full bg-surface-variant rounded-full overflow-hidden">
<div className="h-full bg-secondary" style={{'width': '91.8%'}}></div>
</div>
</div>
<div className="flex flex-col gap-2">
<div className="flex justify-between items-center">
<span className="font-label-caps text-label-caps text-primary">Static Image Generation</span>
<span className="font-mono-data text-mono-data text-secondary">96.5%</span>
</div>
<div className="h-2 w-full bg-surface-variant rounded-full overflow-hidden">
<div className="h-full bg-secondary" style={{'width': '96.5%'}}></div>
</div>
</div>
</div>
</section>
</div>
<!-- Sidebar Content Area (4 cols) -->
<div className="md:col-span-4 flex flex-col gap-stack-lg">
<!-- Known Limitations -->
<aside className="bg-surface-bright rounded-xl border border-border-subtle p-gutter">
<div className="flex items-center gap-3 mb-stack-md">
<span className="material-symbols-outlined text-status-risk-high" data-icon="warning" data-weight="fill">warning</span>
<h3 className="font-headline-sm text-headline-sm text-primary">Known Limitations</h3>
</div>
<ul className="space-y-4">
<li className="flex gap-3 items-start">
<span className="material-symbols-outlined text-ink-subtle text-[20px] mt-0.5" data-icon="blur_on">blur_on</span>
<div>
<p className="font-label-caps text-label-caps text-primary mb-1">Low Resolution Media</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Compression artifacts and low pixel density significantly reduce detection confidence.</p>
</div>
</li>
<li className="flex gap-3 items-start">
<span className="material-symbols-outlined text-ink-subtle text-[20px] mt-0.5" data-icon="light_mode">light_mode</span>
<div>
<p className="font-label-caps text-label-caps text-primary mb-1">Extreme Lighting</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Harsh shadows or overexposure can mask synthetic generation traces in video.</p>
</div>
</li>
<li className="flex gap-3 items-start">
<span className="material-symbols-outlined text-ink-subtle text-[20px] mt-0.5" data-icon="update">update</span>
<div>
<p className="font-label-caps text-label-caps text-primary mb-1">Zero-Day Models</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Brand new generative architectures may briefly evade detection until our models update.</p>
</div>
</li>
</ul>
</aside>
<!-- Our Commitment -->
<aside className="bg-primary text-on-primary rounded-xl p-gutter">
<div className="flex items-center gap-3 mb-stack-md">
<span className="material-symbols-outlined text-secondary-container" data-icon="shield" data-weight="fill">shield</span>
<h3 className="font-headline-sm text-headline-sm">Our Commitment</h3>
</div>
<p className="font-body-sm text-body-sm text-on-primary/80 mb-stack-md">We operate on a strict privacy-first architecture. Check It analyzes metadata and structural patterns, not personal identities.</p>
<div className="bg-primary-container rounded-lg p-stack-sm border border-secondary/30">
<p className="font-mono-data text-mono-data text-secondary-container flex items-center gap-2">
<span className="material-symbols-outlined text-[16px]" data-icon="check_circle">check_circle</span>
                            Zero Retention Policy
                        </p>
<p className="font-body-sm text-body-sm text-on-primary/70 mt-1 pl-6">
                            Uploaded media is purged immediately after the analysis report is generated.
                        </p>
</div>
</aside>
</div>
</div>
</main>
<!-- Footer -->
<footer className="bg-surface-container-lowest dark:bg-surface-dim border-t border-border-subtle w-full py-stack-lg px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter mt-auto">
<div className="flex flex-col gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-primary">Check It</span>
<p className="font-body-sm text-body-sm text-primary dark:text-on-surface">© 2024 Check It. Official Cybercrime Assistance Portal.</p>
</div>
<div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end items-center">
<a className="font-body-sm text-body-sm text-ink-subtle hover:text-primary transition-colors" href="#">Crisis Helpline</a>
<a className="font-body-sm text-body-sm text-ink-subtle hover:text-primary transition-colors" href="#">Cybercrime.gov.in</a>
<a className="font-body-sm text-body-sm text-ink-subtle hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a className="font-body-sm text-body-sm text-ink-subtle hover:text-primary transition-colors" href="#">Terms of Service</a>
</div>
</footer>
    </>
  );
}
