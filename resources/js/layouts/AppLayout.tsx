import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface Props {
    children: ReactNode;
    activeNav?: 'home' | 'blog';
}

export default function AppLayout({ children, activeNav }: Props) {
    const page = usePage();
    const toast = typeof page.flash.toast === 'string' ? page.flash.toast : null;
    const [dismissedToast, setDismissedToast] = useState<string | null>(null);

    useEffect(() => {
        setDismissedToast(null);
    }, [toast]);

    const visibleToast = toast && toast !== dismissedToast ? toast : null;

    return (
        <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#18181b] selection:bg-[#f53003]/15 selection:text-[#18181b]">
            <header className="sticky top-0 z-30 border-b border-[#e7e5e0] bg-[#faf9f6]/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
                    <Link href="/public" prefetch className="group flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-[#18181b] font-serif text-lg text-[#faf9f6] transition group-hover:bg-[#f53003]">
                            F
                        </span>
                        <span className="font-serif text-xl tracking-tight text-[#18181b]">Fieldnotes</span>
                    </Link>

                    <nav className="flex items-center gap-1 sm:gap-2">
                        <Link
                            href="/public"
                            prefetch
                            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                                activeNav === 'home'
                                    ? 'bg-[#efede8] text-[#18181b]'
                                    : 'text-[#57534e] hover:bg-[#f3f1ec] hover:text-[#18181b]'
                            }`}
                        >
                            Home
                        </Link>
                        <Link
                            href="/posts"
                            prefetch
                            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                                activeNav === 'blog'
                                    ? 'bg-[#efede8] text-[#18181b]'
                                    : 'text-[#57534e] hover:bg-[#f3f1ec] hover:text-[#18181b]'
                            }`}
                        >
                            Blog
                        </Link>
                        <Link
                            href="/posts/create"
                            prefetch
                            className="ml-2 inline-flex items-center gap-1.5 rounded-lg bg-[#18181b] px-3.5 py-1.5 text-sm font-medium text-[#faf9f6] shadow-xs transition hover:bg-[#f53003]"
                        >
                            <span aria-hidden="true">+</span>
                            <span>Write</span>
                        </Link>
                    </nav>
                </div>
            </header>

            {visibleToast && (
                <div className="mx-auto mt-5 w-full max-w-6xl px-6">
                    <div
                        role="status"
                        className="flex items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-sm text-emerald-950"
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />
                            <span className="font-medium">{visibleToast}</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setDismissedToast(visibleToast)}
                            className="rounded-md px-2 py-0.5 text-xs font-medium text-emerald-800 transition hover:bg-emerald-100"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            )}

            <main className="grow">{children}</main>

            <footer className="mt-20 border-t border-[#e7e5e0] bg-[#f5f3ee]/60">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-sm text-[#78716c] sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <span className="font-serif text-lg text-[#18181b]">Fieldnotes</span>
                        <span className="text-[#d6d3cd]">·</span>
                        <span>Built with Laravel for Go, Inertia, React &amp; SQLite</span>
                    </div>
                    <div className="flex items-center gap-5">
                        <Link href="/public" className="transition hover:text-[#18181b]">
                            Landing
                        </Link>
                        <Link href="/posts" className="transition hover:text-[#18181b]">
                            All posts
                        </Link>
                        <Link href="/posts/create" className="transition hover:text-[#18181b]">
                            New post
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
