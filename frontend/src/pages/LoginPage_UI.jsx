import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage() {
  return (
    <>
      <!-- TopNavBar (Suppressed for purely transactional page like login based on semantic shell mandate, but user explicitly requested it. Nav links suppressed, brand kept) -->
<header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-desktop h-16 bg-primary shadow-md">
<div className="flex items-center">
<span className="font-headline-md text-headline-md font-bold text-on-primary">Check It</span>
</div>
<!-- Intentionally omitting nav links to prioritize transactional focus, while keeping brand anchor -->
</header>
<main className="flex-grow flex items-center justify-center p-margin-mobile md:p-margin-desktop pt-[80px]">
<div className="w-full max-w-md bg-surface-container-lowest border border-border-subtle rounded-xl shadow-[0_4px_20px_rgba(10,25,47,0.04)] p-8">
<div className="text-center mb-stack-lg">
<h1 className="font-headline-lg text-headline-lg md:font-headline-lg md:text-headline-lg text-primary mb-stack-sm">Welcome Back</h1>
<p className="font-body-md text-body-md text-on-surface-variant">Sign in to continue to Check It.</p>
</div>
<form className="space-y-stack-md">
<div>
<label className="block font-label-caps text-label-caps text-on-surface-variant mb-1" htmlFor="email">Email Address</label>
<div className="relative">
<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-outline" data-icon="mail">mail</span>
</div>
<input className="block w-full pl-10 pr-3 py-2 border border-border-subtle rounded-DEFAULT text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary font-body-md text-body-md" id="email" name="email" placeholder="name@company.com" required="" type="email" />
</div>
</div>
<div>
<div className="flex items-center justify-between mb-1">
<label className="block font-label-caps text-label-caps text-on-surface-variant" htmlFor="password">Password</label>
<a className="font-body-sm text-body-sm text-secondary hover:text-primary transition-colors" href="#">Forgot password?</a>
</div>
<div className="relative">
<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-outline" data-icon="lock">lock</span>
</div>
<input className="block w-full pl-10 pr-3 py-2 border border-border-subtle rounded-DEFAULT text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary font-body-md text-body-md" id="password" name="password" placeholder="••••••••" required="" type="password" />
</div>
</div>
<div className="flex items-center">
<input className="h-4 w-4 text-secondary border-border-subtle rounded focus:ring-secondary" id="remember-me" name="remember-me" type="checkbox" />
<label className="ml-2 block font-body-sm text-body-sm text-on-surface-variant" htmlFor="remember-me">Remember me</label>
</div>
<button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-DEFAULT shadow-sm font-body-md text-body-md font-medium text-on-primary bg-surface-deep hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-surface-deep transition-opacity" type="submit">
                    Sign In
                </button>
</form>
<div className="mt-stack-lg">
<div className="relative">
<div className="absolute inset-0 flex items-center">
<div className="w-full border-t border-border-subtle"></div>
</div>
<div className="relative flex justify-center text-sm">
<span className="px-2 bg-surface-container-lowest font-body-sm text-body-sm text-outline">Or continue with</span>
</div>
</div>
<div className="mt-stack-md grid grid-cols-2 gap-stack-sm">
<button className="w-full inline-flex justify-center py-2 px-4 border border-border-subtle rounded-DEFAULT bg-transparent font-body-md text-body-md text-on-surface hover:bg-surface-container-low focus:outline-none focus:ring-1 focus:ring-secondary transition-colors items-center gap-2" type="button">
<!-- Placeholder for Google Icon -->
<div className="w-5 h-5 bg-surface-container-high rounded-full flex items-center justify-center"><span className="text-[10px]">G</span></div>
                        Google
                    </button>
<button className="w-full inline-flex justify-center py-2 px-4 border border-border-subtle rounded-DEFAULT bg-transparent font-body-md text-body-md text-on-surface hover:bg-surface-container-low focus:outline-none focus:ring-1 focus:ring-secondary transition-colors items-center gap-2" type="button">
<!-- Placeholder for Microsoft Icon -->
<div className="w-5 h-5 bg-surface-container-high rounded-DEFAULT flex items-center justify-center"><span className="text-[10px]">M</span></div>
                        Microsoft
                    </button>
</div>
</div>
</div>
</main>
<!-- Footer -->
<footer className="w-full py-stack-lg px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter bg-surface-container-lowest border-t border-border-subtle">
<div className="flex flex-col gap-stack-sm">
<span className="font-headline-sm text-headline-sm font-bold text-primary">Check It</span>
<span className="font-body-sm text-body-sm text-ink-subtle">© 2024 Check It. Official Cybercrime Assistance Portal.</span>
</div>
<div className="flex gap-gutter items-center md:justify-end flex-wrap">
<a className="font-body-sm text-body-sm text-ink-subtle hover:text-primary transition-colors" href="#">Crisis Helpline</a>
<a className="font-body-sm text-body-sm text-ink-subtle hover:text-primary transition-colors" href="#">Cybercrime.gov.in</a>
<a className="font-body-sm text-body-sm text-ink-subtle hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a className="font-body-sm text-body-sm text-ink-subtle hover:text-primary transition-colors" href="#">Terms of Service</a>
</div>
</footer>
    </>
  );
}
