import { Link } from '@inertiajs/react';
import AppLayout from "@/layouts/AppLayout";
import PostForm from "@/components/PostForm";

interface Props {
    categories: string[];
}
export default function Create({ categories }: Props) {
    return (
        <AppLayout>
            <section className="mx-auto max-w-4xl px-6 py-10">
                <div className="mb-8">
                    <Link className="inline-flex items-center gap-1 5 text-sm font-medium text-[#57534e] transition hover:text-[#18181b]">
                        <span aria-hidden="true">&larr;</span>
                        <span>Back to blog</span>
                    </Link>

                    <h1 className="mt-4 font-serif text-4xl tracking-tight text-[#18181b] sm:text-5xl">
                        Write a new post
                    </h1>
                    <p className="mt-2 text-sm text-[#57534e]">
                        Draft an idea or publish straight to the landing page and blog index.
                    </p>
                </div>

                <PostForm
                    action="/posts"
                    method="post"
                    categories={categories}
                    submitLabel="Publish post"
                    cancelHref="/posts"
                />
            </section>
        </AppLayout>
    );
}