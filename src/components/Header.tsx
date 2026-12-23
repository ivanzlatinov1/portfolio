import { useEffect, useRef, useState } from 'react'
import { profile, sections } from '../content/profile'

const Header = () => {
    const progress = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(sections[0].id)
    const [menuOpen, setMenuOpen] = useState(false)

    // The page renders after load, so a shared link such as /#career needs a nudge.
    useEffect(() => {
        const id = window.location.hash.slice(1)
        if (id) document.getElementById(id)?.scrollIntoView()
    }, [])

    useEffect(() => {
        const onScroll = () => {
            const { scrollHeight } = document.documentElement
            const range = scrollHeight - window.innerHeight
            const ratio = range > 0 ? window.scrollY / range : 0
            progress.current?.style.setProperty('scale', `${ratio} 1`)

            const isAtEnd = ratio > 0.995
            const current = sections.findLast(({ id }) => {
                const top = document
                    .getElementById(id)
                    ?.getBoundingClientRect().top
                return top !== undefined && (isAtEnd || top <= 140)
            })
            setActive(current?.id ?? sections[0].id)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (!menuOpen) return
        const onKeyDown = (e: KeyboardEvent) =>
            e.key === 'Escape' && setMenuOpen(false)
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [menuOpen])

    const navLinks = sections.map(({ id, label }) => (
        <li key={id}>
            <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center font-mono text-[0.9375rem] transition-colors duration-150 md:px-1 ${
                    active === id
                        ? 'font-bold text-accent'
                        : 'font-medium text-soft hover:text-ink'
                }`}
            >
                {label}
            </a>
        </li>
    ))

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-night">
            <div className="wrap flex h-14 items-center justify-between md:justify-center">
                <a
                    href="#about"
                    className="font-mono font-bold md:hidden"
                    onClick={() => setMenuOpen(false)}
                >
                    {profile.name}
                </a>

                <nav aria-label="Main" className="hidden md:block">
                    <ul className="flex gap-8">{navLinks}</ul>
                </nav>

                <button
                    type="button"
                    className="-mr-3 flex size-11 flex-col items-center justify-center gap-1.5 md:hidden"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label="Menu"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                >
                    {[
                        'translate-y-2 rotate-45',
                        'opacity-0',
                        '-translate-y-2 -rotate-45',
                    ].map((whenOpen) => (
                        <span
                            key={whenOpen}
                            className={`block h-0.5 w-6 bg-ink transition duration-200 ${menuOpen ? whenOpen : ''}`}
                        />
                    ))}
                </button>
            </div>

            <nav
                id="mobile-menu"
                aria-label="Main"
                hidden={!menuOpen}
                className="border-t border-line md:hidden"
            >
                <ul className="wrap py-2">{navLinks}</ul>
            </nav>

            <div
                ref={progress}
                className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
                style={{ scale: '0 1' }}
            />
        </header>
    )
}

export default Header
