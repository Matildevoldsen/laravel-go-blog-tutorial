import { Form, Link } from '@inertiajs/react';
import { useState } from 'react';

import ArticleBody from './ArticleBody';

import type { Post } from '@/types/post';

interface Props {
    action: string;
    method: 'post' | 'put';
    categories: string[];
    post?: Post;
    submitLabel: string;
    cancelHref: string;
}

export default function PostForm({ action, method, categories, post, submitLabel, cancelHref }: Props) {
    const [mode, setMode] = useState<'write' | 'preview'>('write');
    const [excerpt, setExcerpt] = useState(post?.excerpt ?? '');
    const [body, setBody] = useState(post?.body ?? '');
    const defaultStatus = post ? (post.published_at ? 'published' : 'draft') : 'published';

    return (
        <Form action={action} method={method} className="flex flex-col gap-6">
            {({ errors, processing }) => (
                <>
                    <div className="rounded-2xl border border-[#e7e5e0] bg-white p-6 shadow-xs sm:p-8">
                        <div className="flex flex-col gap-6">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-[#18181b]">
                                    Title
                                </label>
                                <input
                                    id="title"
                                    name="title"
                                    type="text"
                                    required
                                    maxLength={180}
                                    defaultValue={post?.title ?? ''}
                                    placeholder="e.g. Shipping Single-Binary Web Apps with Laravel for Go"
                                    className="mt-2 w-full rounded-xl border border-[#d6d3cd] bg-[#faf9f6] px-4 py-3 font-serif text-2xl text-[#18181b] placeholder:text-[#a8a29e] focus:border-[#18181b] focus:bg-white focus:outline-none"
                                />
                                {errors.title && <p className="mt-1.5 text-sm text-red-600">{errors.title}</p>}
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                                <div>
                                    <label htmlFor="author" className="block text-sm font-medium text-[#18181b]">
                                        Author
                                    </label>
                                    <input
                                        id="author"
                                        name="author"
                                        type="text"
                                        required
                                        maxLength={120}
                                        defaultValue={post?.author ?? ''}
                                        placeholder="Your name"
                                        className="mt-2 w-full rounded-xl border border-[#d6d3cd] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#18181b] placeholder:text-[#a8a29e] focus:border-[#18181b] focus:bg-white focus:outline-none"
                                    />
                                    {errors.author && <p className="mt-1.5 text-sm text-red-600">{errors.author}</p>}
                                </div>

                                <div>
                                    <label htmlFor="category" className="block text-sm font-medium text-[#18181b]">
                                        Category
                                    </label>
                                    <select
                                        id="category"
                                        name="category"
                                        defaultValue={post?.category ?? categories[0] ?? 'Engineering'}
                                        className="mt-2 w-full rounded-xl border border-[#d6d3cd] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#18181b] focus:border-[#18181b] focus:bg-white focus:outline-none"
                                    >
                                        {categories.map((category) => (
                                            <option key={category} value={category}>
                                                {category}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.category && (
                                        <p className="mt-1.5 text-sm text-red-600">{errors.category}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="status" className="block text-sm font-medium text-[#18181b]">
                                        Visibility
                                    </label>
                                    <select
                                        id="status"
                                        name="status"
                                        defaultValue={defaultStatus}
                                        className="mt-2 w-full rounded-xl border border-[#d6d3cd] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#18181b] focus:border-[#18181b] focus:bg-white focus:outline-none"
                                    >
                                        <option value="published">Published</option>
                                        <option value="draft">Draft</option>
                                    </select>
                                    {errors.status && <p className="mt-1.5 text-sm text-red-600">{errors.status}</p>}
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between gap-2">
                                    <label htmlFor="excerpt" className="block text-sm font-medium text-[#18181b]">
                                        Excerpt
                                    </label>
                                    <span className="text-xs text-[#78716c]">{excerpt.length}/500</span>
                                </div>
                                <textarea
                                    id="excerpt"
                                    name="excerpt"
                                    required
                                    rows={2}
                                    maxLength={500}
                                    value={excerpt}
                                    onChange={(event) => setExcerpt(event.target.value)}
                                    placeholder="A concise two-sentence summary shown on the landing page and blog index."
                                    className="mt-2 w-full rounded-xl border border-[#d6d3cd] bg-[#faf9f6] px-4 py-3 text-sm leading-6 text-[#18181b] placeholder:text-[#a8a29e] focus:border-[#18181b] focus:bg-white focus:outline-none"
                                />
                                {errors.excerpt && <p className="mt-1.5 text-sm text-red-600">{errors.excerpt}</p>}
                            </div>

                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <label htmlFor="body" className="block text-sm font-medium text-[#18181b]">
                                        Article body
                                    </label>
                                    <div className="flex items-center gap-1 rounded-lg border border-[#e7e5e0] bg-[#faf9f6] p-0.5 text-xs">
                                        <button
                                            type="button"
                                            onClick={() => setMode('write')}
                                            className={`rounded-md px-2.5 py-1 font-medium transition ${
                                                mode === 'write'
                                                    ? 'bg-white text-[#18181b] shadow-2xs'
                                                    : 'text-[#78716c] hover:text-[#18181b]'
                                            }`}
                                        >
                                            Write
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setMode('preview')}
                                            className={`rounded-md px-2.5 py-1 font-medium transition ${
                                                mode === 'preview'
                                                    ? 'bg-white text-[#18181b] shadow-2xs'
                                                    : 'text-[#78716c] hover:text-[#18181b]'
                                            }`}
                                        >
                                            Preview
                                        </button>
                                    </div>
                                </div>

                                <p className="mt-1 text-xs text-[#78716c]">
                                    Supports blank-line paragraphs, <code className="font-mono">## Headings</code>,{' '}
                                    <code className="font-mono">&gt; Quotes</code>, and{' '}
                                    <code className="font-mono">- Bullet lists</code>.
                                </p>

                                <textarea
                                    id="body"
                                    name="body"
                                    required
                                    rows={14}
                                    value={body}
                                    onChange={(event) => setBody(event.target.value)}
                                    placeholder="Write your essay here..."
                                    className={`mt-2 w-full rounded-xl border border-[#d6d3cd] bg-[#faf9f6] px-4 py-3.5 font-sans text-[15px] leading-7 text-[#18181b] placeholder:text-[#a8a29e] focus:border-[#18181b] focus:bg-white focus:outline-none ${
                                        mode === 'preview' ? 'hidden' : ''
                                    }`}
                                />

                                {mode === 'preview' && (
                                    <div className="mt-2 min-h-[340px] rounded-xl border border-[#e7e5e0] bg-[#faf9f6] p-6">
                                        {body.trim() ? (
                                            <ArticleBody body={body} />
                                        ) : (
                                            <p className="text-sm text-[#a8a29e]">
                                                Start writing to preview your formatted post.
                                            </p>
                                        )}
                                    </div>
                                )}

                                {errors.body && <p className="mt-1.5 text-sm text-red-600">{errors.body}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href={cancelHref}
                            className="rounded-xl border border-[#d6d3cd] bg-white px-4 py-2.5 text-sm font-medium text-[#57534e] transition hover:bg-[#f5f3ee] hover:text-[#18181b]"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center justify-center rounded-xl bg-[#18181b] px-6 py-2.5 text-sm font-medium text-[#faf9f6] shadow-xs transition hover:bg-[#f53003] disabled:opacity-60"
                        >
                            {processing ? 'Saving...' : submitLabel}
                        </button>
                    </div>
                </>
            )}
        </Form>
    );
}
