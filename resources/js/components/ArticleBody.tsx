interface Props {
    body: string;
}

type Block =
    | { kind: 'heading'; text: string }
    | { kind: 'quote'; text: string }
    | { kind: 'list'; items: string[] }
    | { kind: 'paragraph'; text: string };

function parseBlocks(body: string): Block[] {
    const rawBlocks = body
        .replaceAll('\r\n', '\n')
        .split(/\n{2,}/)
        .map((chunk) => chunk.trim())
        .filter(Boolean);

    const blocks: Block[] = [];

    for (const chunk of rawBlocks) {
        if (chunk.startsWith('## ')) {
            blocks.push({ kind: 'heading', text: chunk.slice(3).trim() });
            continue;
        }

        if (chunk.startsWith('> ')) {
            const text = chunk
                .split('\n')
                .map((line) => line.replace(/^>\s?/, ''))
                .join(' ')
                .trim();
            blocks.push({ kind: 'quote', text });
            continue;
        }

        const lines = chunk.split('\n').map((line) => line.trim());
        if (lines.every((line) => line.startsWith('- ') || line.startsWith('* '))) {
            blocks.push({
                kind: 'list',
                items: lines.map((line) => line.slice(2).trim()),
            });
            continue;
        }

        blocks.push({ kind: 'paragraph', text: chunk });
    }

    return blocks;
}

export default function ArticleBody({ body }: Props) {
    const blocks = parseBlocks(body);

    return (
        <div className="flex flex-col gap-6 text-[17px] leading-8 text-[#292524]">
            {blocks.map((block, index) => {
                if (block.kind === 'heading') {
                    return (
                        <h2
                            key={index}
                            className="mt-4 font-serif text-3xl leading-tight tracking-tight text-[#18181b]"
                        >
                            {block.text}
                        </h2>
                    );
                }

                if (block.kind === 'quote') {
                    return (
                        <blockquote
                            key={index}
                            className="my-2 border-l-2 border-[#f53003] bg-[#f5f3ee]/80 px-6 py-4 font-serif text-2xl leading-snug text-[#18181b] italic"
                        >
                            {block.text}
                        </blockquote>
                    );
                }

                if (block.kind === 'list') {
                    return (
                        <ul key={index} className="flex flex-col gap-2.5 pl-5 marker:text-[#f53003] list-disc">
                            {block.items.map((item, itemIndex) => (
                                <li key={itemIndex} className="pl-1">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    );
                }

                return (
                    <p key={index} className="whitespace-pre-line">
                        {block.text}
                    </p>
                );
            })}
        </div>
    );
}
