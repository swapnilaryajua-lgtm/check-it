import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  return (
    <>
      <!-- TopNavBar Suppressed due to Transactional Page Intent (Signup) -->
<main className="flex-grow flex flex-col md:flex-row">
<!-- Form Section -->
<div className="w-full md:w-1/2 lg:w-5/12 flex items-center justify-center p-margin-mobile md:p-margin-desktop bg-surface-container-lowest border-r border-border-subtle z-10 shadow-[0_4px_20px_rgba(10,25,47,0.04)]">
<div className="w-full max-w-md">
<div className="mb-stack-lg text-center md:text-left">
<h1 className="font-headline-lg text-headline-lg text-primary mb-stack-sm">Create an Account</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant">Join Check It to secure your digital presence.</p>
</div>
<form className="space-y-stack-md">
<div className="space-y-stack-sm">
<label className="block font-label-caps text-label-caps text-on-surface" htmlFor="fullName">Full Name</label>
<input className="w-full px-4 py-3 bg-surface border border-border-subtle rounded focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors font-body-md text-body-md text-on-surface" id="fullName" placeholder="John Doe" type="text" />
</div>
<div className="space-y-stack-sm">
<label className="block font-label-caps text-label-caps text-on-surface" htmlFor="email">Email Address</label>
<input className="w-full px-4 py-3 bg-surface border border-border-subtle rounded focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors font-body-md text-body-md text-on-surface" id="email" placeholder="john@example.com" type="email" />
</div>
<div className="space-y-stack-sm">
<label className="block font-label-caps text-label-caps text-on-surface" htmlFor="password">Password</label>
<input className="w-full px-4 py-3 bg-surface border border-border-subtle rounded focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors font-body-md text-body-md text-on-surface" id="password" placeholder="••••••••" type="password" />
</div>
<div className="space-y-stack-sm">
<label className="block font-label-caps text-label-caps text-on-surface" htmlFor="confirmPassword">Confirm Password</label>
<input className="w-full px-4 py-3 bg-surface border border-border-subtle rounded focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors font-body-md text-body-md text-on-surface" id="confirmPassword" placeholder="••••••••" type="password" />
</div>
<div className="flex items-start pt-stack-sm">
<div className="flex items-center h-5">
<input className="w-4 h-4 bg-surface border-border-subtle rounded text-primary focus:ring-primary focus:ring-offset-surface-container-lowest" id="terms" type="checkbox" />
</div>
<div className="ml-3 text-sm">
<label className="font-body-sm text-body-sm text-on-surface-variant" htmlFor="terms">
                                I agree to the <a className="text-primary underline hover:text-secondary transition-colors" href="#">Terms of Service</a> and <a className="text-primary underline hover:text-secondary transition-colors" href="#">Privacy Policy</a>.
                            </label>
</div>
</div>
<div className="pt-stack-md">
<button className="w-full bg-surface-deep text-on-primary py-3 px-4 rounded-lg font-headline-sm text-headline-sm hover:opacity-90 transition-opacity shadow-md hover:shadow-lg flex items-center justify-center gap-2" type="button">
<span className="">Create Account</span>
<span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</form>
<div className="mt-stack-lg text-center">
<p className="font-body-sm text-body-sm text-on-surface-variant">
                        Already have an account? <a className="text-primary font-bold hover:text-secondary transition-colors" href="#">Log in</a>
</p>
</div>
</div>
</div>
<!-- Information Section -->
<div className="hidden md:flex w-1/2 lg:w-7/12 bg-surface-container-low flex-col justify-center items-center p-margin-desktop relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-br from-surface-container-low to-surface-variant opacity-50"></div>
<div className="relative z-10 max-w-lg w-full">
<div className="mb-stack-lg">
<div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-highest rounded-full mb-stack-md">
<span className="material-symbols-outlined text-secondary" data-icon="verified" style={{'fontVariationSettings': ''FILL' 1'}}>verified</span>
<span className="font-label-caps text-label-caps text-on-surface">Enterprise Grade Security</span>
</div>
<h2 className="font-display text-display text-primary mb-stack-md">Detect Deception with Precision.</h2>
<p className="font-body-lg text-body-lg text-on-surface-variant">Join thousands of professionals who trust Check It to verify digital media authenticity.</p>
</div>
<div className="grid grid-cols-1 gap-stack-md">
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-border-subtle shadow-[0_4px_20px_rgba(10,25,47,0.02)] flex gap-stack-md items-start">
<div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center flex-shrink-0 border border-border-subtle">
<span className="material-symbols-outlined text-secondary" data-icon="analytics">analytics</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Instant Deepfake Analysis</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Upload suspicious audio or video and receive a probability score within seconds, backed by advanced forensic models.</p>
</div>
</div>
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-border-subtle shadow-[0_4px_20px_rgba(10,25,47,0.02)] flex gap-stack-md items-start">
<div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center flex-shrink-0 border border-border-subtle">
<span className="material-symbols-outlined text-secondary" data-icon="shield_lock">shield_lock</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Secure Reporting Protocol</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Generate cryptographically secure incident reports suitable for legal and institutional compliance.</p>
</div>
</div>
</div>
</div>
<div className="absolute bottom-margin-desktop left-margin-desktop right-margin-desktop hidden lg:block">
<p className="font-mono-data text-mono-data text-ink-subtle text-center">SYSTEM STATUS: NOMINAL // VERIFICATION ENGINE: V2.4</p>
</div>
</div>
</main>
<!-- Footer Component Execution -->
<footer className="bg-surface-container-lowest dark:bg-surface-dim border-t border-border-subtle full-width w-full py-stack-lg px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter z-10 relative">
<div>
<div className="font-headline-sm text-headline-sm font-bold text-primary mb-stack-sm">Check It</div>
<p className="font-body-sm text-body-sm text-primary dark:text-on-surface">© 2024 Check It. Official Cybercrime Assistance Portal.</p>
</div>
<div className="flex flex-wrap md:justify-end gap-x-stack-lg gap-y-stack-sm font-body-sm text-body-sm">
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Crisis Helpline</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Cybercrime.gov.in</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a className="text-ink-subtle hover:text-primary transition-colors" href="#">Terms of Service</a>
</div>
</footer>
    </>
  );
}
