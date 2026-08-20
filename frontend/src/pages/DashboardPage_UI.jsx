import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  return (
    <>
      <!-- Mobile Header (Visible only on small screens) -->
<header className="md:hidden fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile h-16 bg-surface-deep text-on-primary shadow-md">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="menu">menu</span>
<span className="font-headline-sm text-headline-sm font-bold">Check It</span>
</div>
<div className="flex gap-4">
<span className="material-symbols-outlined" data-icon="search">search</span>
<span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
</div>
</header>
<!-- SideNavBar (Shared Component) -->
<aside className="hidden lg:flex flex-col h-screen sticky top-0 p-stack-md w-64 border-r border-border-subtle bg-surface z-40">
<!-- Header -->
<div className="flex items-center gap-3 mb-stack-lg px-2">
<div className="w-10 h-10 rounded-lg bg-surface-deep flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-on-primary" data-icon="security">security</span>
</div>
<div>
<h2 className="font-headline-md text-headline-md text-primary tracking-tight">Check It</h2>
<p className="font-label-caps text-label-caps text-status-risk-low uppercase">Verification Protocol Active</p>
</div>
</div>
<!-- Navigation -->
<nav className="flex-1 flex flex-col gap-1">
<!-- Dashboard (Inactive) -->
<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all scale-95 duration-100 hover:scale-100" href="#">
<span className="material-symbols-outlined text-[20px]" data-icon="dashboard">dashboard</span>
<span className="font-body-md text-body-md">Dashboard</span>
</a>
<!-- Active Analysis (Inactive) -->
<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all scale-95 duration-100 hover:scale-100" href="#">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
<span className="font-body-md text-body-md">Active Analysis</span>
</a>
<!-- Incident Logs (Active - maps to My Reports/History) -->
<a className="flex items-center gap-3 px-3 py-2.5 bg-secondary-container text-on-secondary-container rounded-lg font-bold transition-all scale-100 duration-100" href="#">
<span className="material-symbols-outlined text-[20px]" data-icon="assignment" style={{'fontVariationSettings': ''FILL' 1'}}>assignment</span>
<span className="font-body-md text-body-md">Incident Logs</span>
</a>
<!-- Resources (Inactive) -->
<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all scale-95 duration-100 hover:scale-100" href="#">
<span className="material-symbols-outlined text-[20px]" data-icon="library_books">library_books</span>
<span className="font-body-md text-body-md">Resources</span>
</a>
</nav>
<!-- Footer Area -->
<div className="mt-auto border-t border-border-subtle pt-4">
<a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors" href="#">
<span className="material-symbols-outlined" data-icon="settings">settings</span>
<span className="font-body-sm text-body-sm">Settings</span>
</a>
</div>
</aside>
<!-- Main Content Canvas -->
<main className="flex-1 overflow-y-auto w-full pt-16 md:pt-0">
<div className="max-w-[1280px] mx-auto p-margin-mobile md:p-margin-desktop space-y-stack-lg">
<!-- Page Header -->
<div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
<div>
<h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight">Incident Logs</h1>
<p className="font-body-md text-body-md text-ink-subtle mt-1">History of past detections and filed reports.</p>
</div>
<div className="flex gap-3">
<button className="flex items-center gap-2 px-4 py-2 bg-surface-container border border-border-subtle rounded-lg text-on-surface hover:bg-surface-container-high transition-colors font-label-caps text-label-caps uppercase">
<span className="material-symbols-outlined text-[18px]" data-icon="filter_list">filter_list</span>
                        Filter
                    </button>
<button className="flex items-center gap-2 px-4 py-2 bg-surface-deep text-on-primary rounded-lg hover:opacity-90 transition-opacity font-label-caps text-label-caps uppercase shadow-sm">
<span className="material-symbols-outlined text-[18px]" data-icon="add">add</span>
                        New Scan
                    </button>
</div>
</div>
<!-- Summary Metrics (Bento Grid Style) -->
<div className="bento-grid">
<div className="glass-panel rounded-xl p-6 flex flex-col justify-between">
<div className="flex justify-between items-start mb-4">
<span className="font-label-caps text-label-caps text-ink-subtle uppercase tracking-wider">Total Scans</span>
<div className="p-2 bg-primary-fixed rounded-lg text-on-primary-fixed">
<span className="material-symbols-outlined" data-icon="radar">radar</span>
</div>
</div>
<div>
<span className="font-display text-display text-primary leading-none">142</span>
<div className="flex items-center gap-1 mt-2 text-status-risk-low">
<span className="material-symbols-outlined text-[16px]" data-icon="trending_up">trending_up</span>
<span className="font-body-sm text-body-sm">+12% this month</span>
</div>
</div>
</div>
<div className="glass-panel rounded-xl p-6 flex flex-col justify-between">
<div className="flex justify-between items-start mb-4">
<span className="font-label-caps text-label-caps text-ink-subtle uppercase tracking-wider">Reports Filed</span>
<div className="p-2 bg-secondary-fixed rounded-lg text-on-secondary-fixed-variant">
<span className="material-symbols-outlined" data-icon="gavel">gavel</span>
</div>
</div>
<div>
<span className="font-display text-display text-primary leading-none">18</span>
<div className="flex items-center gap-1 mt-2 text-ink-subtle">
<span className="material-symbols-outlined text-[16px]" data-icon="schedule">schedule</span>
<span className="font-body-sm text-body-sm">3 pending review</span>
</div>
</div>
</div>
<div className="glass-panel rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-br from-surface-deep/5 to-transparent pointer-events-none"></div>
<div className="flex justify-between items-start mb-4 relative z-10">
<span className="font-label-caps text-label-caps text-ink-subtle uppercase tracking-wider">System Status</span>
<div className="flex h-3 w-3 relative mt-1">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-risk-low opacity-75"></span>
<span className="relative inline-flex rounded-full h-3 w-3 bg-status-risk-low"></span>
</div>
</div>
<div className="relative z-10">
<span className="font-headline-md text-headline-md text-primary">All Systems Nominal</span>
<p className="font-body-sm text-body-sm text-ink-subtle mt-1">Last synced: 2 mins ago</p>
</div>
</div>
</div>
<!-- Data List Container -->
<div className="glass-panel rounded-xl overflow-hidden mt-8">
<!-- Search/Header bar within table -->
<div className="bg-surface-container-lowest p-4 border-b border-border-subtle flex items-center justify-between">
<div className="relative w-full max-w-md">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle" data-icon="search">search</span>
<input className="w-full pl-10 pr-4 py-2 bg-surface border border-border-subtle rounded-lg font-body-sm text-body-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors" placeholder="Search by filename or ID..." type="text" />
</div>
</div>
<!-- Desktop Table View -->
<div className="hidden md:block w-full">
<div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 p-4 bg-surface-container-low border-b border-border-subtle">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Filename / Incident</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Date</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Type</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Status</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider text-right">Action</span>
</div>
<!-- Row 1 -->
<div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 p-4 items-center border-b border-border-subtle hover:bg-surface-bright transition-colors group">
<div className="flex items-center gap-3">
<div className="p-2 bg-surface-container rounded text-ink-subtle">
<span className="material-symbols-outlined" data-icon="movie">movie</span>
</div>
<div>
<p className="font-mono-data text-mono-data text-primary">DEEPFAKE_EVIDENCE_091A.mp4</p>
<p className="font-body-sm text-body-sm text-ink-subtle">ID: DET-8829-X</p>
</div>
</div>
<span className="font-body-md text-body-md text-on-surface">Oct 24, 2024</span>
<span className="font-body-md text-body-md text-on-surface flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-ink-subtle" data-icon="query_stats">query_stats</span>
                            Detection
                        </span>
<div>
<span className="inline-flex items-center px-2.5 py-1 rounded-full text-label-caps font-label-caps bg-primary-fixed text-on-primary-fixed uppercase tracking-wide">
                                Downloaded
                            </span>
</div>
<button className="px-4 py-2 border border-secondary text-secondary rounded-lg font-label-caps text-label-caps uppercase tracking-wide hover:bg-secondary hover:text-on-secondary transition-colors whitespace-nowrap">
                            View Results
                        </button>
</div>
<!-- Row 2 -->
<div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 p-4 items-center border-b border-border-subtle hover:bg-surface-bright transition-colors group">
<div className="flex items-center gap-3">
<div className="p-2 bg-surface-container rounded text-ink-subtle">
<span className="material-symbols-outlined" data-icon="description">description</span>
</div>
<div>
<p className="font-mono-data text-mono-data text-primary">INC-2024-8819</p>
<p className="font-body-sm text-body-sm text-ink-subtle">Cybercrime.gov.in Reference</p>
</div>
</div>
<span className="font-body-md text-body-md text-on-surface">Oct 22, 2024</span>
<span className="font-body-md text-body-md text-on-surface flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-ink-subtle" data-icon="gavel">gavel</span>
                            Report
                        </span>
<div>
<span className="inline-flex items-center px-2.5 py-1 rounded-full text-label-caps font-label-caps bg-secondary-container text-on-secondary-container uppercase tracking-wide">
                                Filed
                            </span>
</div>
<button className="px-4 py-2 border border-secondary text-secondary rounded-lg font-label-caps text-label-caps uppercase tracking-wide hover:bg-secondary hover:text-on-secondary transition-colors whitespace-nowrap">
                            View Results
                        </button>
</div>
<!-- Row 3 -->
<div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 p-4 items-center border-b border-border-subtle hover:bg-surface-bright transition-colors group">
<div className="flex items-center gap-3">
<div className="p-2 bg-surface-container rounded text-ink-subtle">
<span className="material-symbols-outlined" data-icon="audio_file">audio_file</span>
</div>
<div>
<p className="font-mono-data text-mono-data text-primary">AUDIO_CLONE_V2_RAW.wav</p>
<p className="font-body-sm text-body-sm text-ink-subtle">ID: DET-8821-A</p>
</div>
</div>
<span className="font-body-md text-body-md text-on-surface">Oct 20, 2024</span>
<span className="font-body-md text-body-md text-on-surface flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-ink-subtle" data-icon="query_stats">query_stats</span>
                            Detection
                        </span>
<div>
<span className="inline-flex items-center px-2.5 py-1 rounded-full text-label-caps font-label-caps bg-surface-variant text-on-surface-variant uppercase tracking-wide">
                                Draft
                            </span>
</div>
<button className="px-4 py-2 border border-secondary text-secondary rounded-lg font-label-caps text-label-caps uppercase tracking-wide hover:bg-secondary hover:text-on-secondary transition-colors whitespace-nowrap">
                            View Results
                        </button>
</div>
</div>
<!-- Mobile Card View (Hidden on Desktop) -->
<div className="md:hidden flex flex-col divide-y divide-border-subtle">
<!-- Mobile Card 1 -->
<div className="p-4 space-y-3 hover:bg-surface-bright transition-colors">
<div className="flex justify-between items-start">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-ink-subtle text-[20px]" data-icon="movie">movie</span>
<p className="font-mono-data text-mono-data text-primary truncate max-w-[200px]">DEEPFAKE_EVIDENCE_091A.mp4</p>
</div>
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary-fixed text-on-primary-fixed uppercase">
                                Downloaded
                            </span>
</div>
<div className="flex justify-between items-center text-ink-subtle font-body-sm text-body-sm">
<span className="">Oct 24, 2024</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]" data-icon="query_stats">query_stats</span> Detection</span>
</div>
<button className="w-full py-2 border border-border-subtle text-on-surface rounded-lg font-label-caps text-label-caps uppercase tracking-wide hover:bg-surface-container transition-colors">
                            View Results
                        </button>
</div>
<!-- Mobile Card 2 -->
<div className="p-4 space-y-3 hover:bg-surface-bright transition-colors">
<div className="flex justify-between items-start">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-ink-subtle text-[20px]" data-icon="description">description</span>
<p className="font-mono-data text-mono-data text-primary truncate max-w-[200px]">INC-2024-8819</p>
</div>
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-secondary-container text-on-secondary-container uppercase">
                                Filed
                            </span>
</div>
<div className="flex justify-between items-center text-ink-subtle font-body-sm text-body-sm">
<span className="">Oct 22, 2024</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]" data-icon="gavel">gavel</span> Report</span>
</div>
<button className="w-full py-2 border border-border-subtle text-on-surface rounded-lg font-label-caps text-label-caps uppercase tracking-wide hover:bg-surface-container transition-colors">
                            View Results
                        </button>
</div>
</div>
<!-- Pagination Footer -->
<div className="bg-surface-container-lowest p-4 border-t border-border-subtle flex items-center justify-between text-body-sm font-body-sm text-ink-subtle">
<span className="">Showing 1 to 3 of 142 entries</span>
<div className="flex gap-2">
<button className="p-1 rounded hover:bg-surface-container transition-colors disabled:opacity-50" disabled="">
<span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
</button>
<button className="p-1 rounded hover:bg-surface-container transition-colors">
<span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
</div>
<!-- Bottom Spacer for mobile -->
<div className="h-8 md:hidden"></div>
</div>
</main>
    </>
  );
}
