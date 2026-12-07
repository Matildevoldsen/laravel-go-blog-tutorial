export interface Post {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    body: string;
    author: string;
    category: string;
    published_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface PostFilters {
    q: string;
    category: string;
    status: string;
}

export function formatPostDate(iso: string): string {
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(iso));
}

export function estimateReadMinutes(body: string): number {
    const words = body.trim().split(/\s+/).filter(Boolean).length;

    return Math.max(1, Math.round(words / 200));
}
