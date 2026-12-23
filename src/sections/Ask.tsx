import { useEffect, useRef, useState, type FormEvent } from 'react'
import SectionHeader from '../components/SectionHeader'
import { answer, getNote, suggest, type Answer } from '../assistant/answer'
import { topics, type Note } from '../content/knowledge'
import { links, sections } from '../content/profile'

const actions = {
    email: { label: 'Email me', href: `mailto:${links.email}` },
    linkedin: { label: 'LinkedIn', href: links.linkedin },
    github: { label: 'GitHub', href: links.github },
    security: { label: 'Cybersecurity portfolio', href: links.security },
    cv: { label: 'Download my CV', href: links.cv },
}

interface Shown {
    asked: string
    answer: Answer
}

const showNote = (id: string): Shown => {
    const note = getNote(id)
    return { asked: note.question, answer: { kind: 'note', note } }
}

const list = (items: string[]) =>
    new Intl.ListFormat('en', { type: 'conjunction' }).format(items)

const SkillAnswer = ({
    current,
    earlier,
    missing,
}: Extract<Answer, { kind: 'skills' }>) => {
    const total = current.length + earlier.length + missing.length
    const rows = [
        { label: 'In my current work', items: current, now: true },
        { label: 'From earlier work, projects or study', items: earlier },
        { label: 'Not something I can show experience in', items: missing },
    ].filter(({ items }) => items.length)

    return (
        <>
            {total > 1 && (
                <p>
                    I can show experience with {total - missing.length} of the{' '}
                    {total} skills I recognized.
                </p>
            )}
            <dl className="space-y-4">
                {rows.map(({ label, items, now }) => (
                    <div key={label}>
                        <dt
                            className={`text-[0.9375rem] ${now ? 'now text-city' : 'text-soft'}`}
                        >
                            {label}
                        </dt>
                        <dd className="font-semibold">{list(items)}</dd>
                    </div>
                ))}
            </dl>
        </>
    )
}

const Ask = () => {
    const [shown, setShown] = useState<Shown>(() => showNote(topics[0].note))
    const [input, setInput] = useState('')
    const heading = useRef<HTMLHeadingElement>(null)
    const field = useRef<HTMLTextAreaElement>(null)
    const hasAsked = useRef(false)

    const { asked, answer: reply } = shown
    const activeNote = reply.kind === 'note' ? reply.note : null
    const matches = input.trim().length > 2 ? suggest(input) : []

    const show = (next: Shown) => {
        hasAsked.current = true
        setShown(next)
        setInput('')
    }

    // Grow with a pasted job description, up to a point.
    useEffect(() => {
        const el = field.current
        if (!el) return
        el.style.height = 'auto'
        el.style.height = `${Math.min(el.scrollHeight + 2, 220)}px`
    }, [input])

    // On a phone the answer can be off screen after a tap.
    useEffect(() => {
        if (hasAsked.current)
            heading.current?.scrollIntoView({ block: 'nearest' })
    }, [shown])

    const submit = (e?: FormEvent) => {
        e?.preventDefault()
        const question = input.trim()
        if (question) show({ asked: question, answer: answer(question) })
    }

    const noteButtons = (notes: Note[]) => (
        <ul className="flex flex-wrap gap-2">
            {notes.map(({ id, question }) => (
                <li key={id}>
                    <button
                        type="button"
                        className="chip"
                        onClick={() => show(showNote(id))}
                    >
                        {question}
                    </button>
                </li>
            ))}
        </ul>
    )

    const askByEmail = `mailto:${links.email}?subject=${encodeURIComponent(
        'A question from your portfolio'
    )}&body=${encodeURIComponent(asked)}`

    return (
        <section id="chat" aria-labelledby="chat-title" className="section">
            <div className="wrap">
                <SectionHeader
                    id="chat-title"
                    title="Ask about my work"
                    description="Ask a question, or paste a job description to see which of its skills I have used."
                />

                <div className="overflow-hidden rounded-xl border border-line bg-panel">
                    <form
                        onSubmit={submit}
                        className="border-b border-line p-4 sm:p-6"
                    >
                        <label htmlFor="question" className="sr-only">
                            Your question or a job description
                        </label>
                        <div className="flex items-end gap-3">
                            <textarea
                                ref={field}
                                id="question"
                                rows={1}
                                value={input}
                                maxLength={8000}
                                placeholder="Do you know Azure?"
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (
                                        e.key === 'Enter' &&
                                        !e.shiftKey &&
                                        !e.nativeEvent.isComposing
                                    ) {
                                        e.preventDefault()
                                        submit()
                                    }
                                }}
                                className="block min-h-12 min-w-0 flex-1 resize-none rounded-lg border border-edge bg-night px-4 py-2.5 text-ink placeholder:whitespace-nowrap placeholder:text-soft/80"
                            />
                            <button
                                type="submit"
                                className="button button-primary px-6"
                            >
                                Ask
                            </button>
                        </div>
                        {matches.length > 0 && (
                            <div className="mt-4">{noteButtons(matches)}</div>
                        )}
                    </form>

                    <div className="md:grid md:grid-cols-[13.5rem_1fr]">
                        <ul
                            aria-label="Topics"
                            className="flex gap-1 overflow-x-auto border-b border-line p-2 [scrollbar-width:none] md:flex-col md:border-r md:border-b-0 md:p-3"
                        >
                            {topics.map(({ label, note }) => {
                                const isActive = activeNote?.id === note
                                return (
                                    <li key={note} className="shrink-0">
                                        <button
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => show(showNote(note))}
                                            className={`min-h-10 w-full rounded-lg px-3 py-1.5 text-left whitespace-nowrap transition-colors duration-150 ${
                                                isActive
                                                    ? 'bg-raised font-semibold text-ink'
                                                    : 'text-soft hover:bg-raised/60 hover:text-ink'
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>

                        <div className="p-5 sm:p-7 md:min-h-[25.5rem]">
                            <div
                                aria-live="polite"
                                className="max-w-[62ch] space-y-4"
                            >
                                <h3
                                    ref={heading}
                                    className="scroll-mt-24 text-xl leading-snug font-bold [overflow-wrap:anywhere]"
                                >
                                    {asked.length > 140
                                        ? 'How my skills match this description'
                                        : asked}
                                </h3>

                                {reply.kind === 'note' &&
                                    reply.note.answer.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}

                                {reply.kind === 'skills' && (
                                    <SkillAnswer {...reply} />
                                )}

                                {reply.kind === 'unknown' && (
                                    <p>
                                        I don’t have a note that answers this,
                                        so I won’t guess. You can{' '}
                                        <a href={askByEmail} className="link">
                                            email me the question
                                        </a>
                                        , or try one of these.
                                    </p>
                                )}

                                {activeNote && (
                                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                                        {activeNote.section && (
                                            <li>
                                                <a
                                                    href={`#${activeNote.section}`}
                                                    className="link"
                                                >
                                                    See it in{' '}
                                                    {
                                                        sections.find(
                                                            ({ id }) =>
                                                                id ===
                                                                activeNote.section
                                                        )?.label
                                                    }
                                                </a>
                                            </li>
                                        )}
                                        {activeNote.actions?.map((key) => (
                                            <li key={key}>
                                                <a
                                                    href={actions[key].href}
                                                    className="link"
                                                    {...(key === 'email'
                                                        ? {}
                                                        : {
                                                              target: '_blank',
                                                              rel: 'noopener noreferrer',
                                                          })}
                                                >
                                                    {actions[key].label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <div className="pt-6">
                                {noteButtons(
                                    reply.kind === 'note'
                                        ? reply.note.related.map(getNote)
                                        : reply.kind === 'unknown'
                                          ? reply.closest
                                          : ['now', 'ai', 'contact'].map(
                                                getNote
                                            )
                                )}
                            </div>
                        </div>
                    </div>

                    <p className="border-t border-line px-5 py-3 text-[0.9375rem] text-soft sm:px-6">
                        Answers come from notes about my work, not from an AI
                        model. What you type stays on this page.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Ask
