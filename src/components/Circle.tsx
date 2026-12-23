import { useState } from 'react'

interface CircleProps {
    number: number
    title: string
    short: string
    detail: string
    isLast: boolean
}

/** A disc that flips on large screens, and a plain list item on small ones. */
const Circle = ({ number, title, short, detail, isLast }: CircleProps) => {
    const [flipped, setFlipped] = useState(false)

    return (
        <li className={`step ${flipped ? 'is-flipped' : ''}`}>
            <div className="step-disc contents lg:block">
                <div className="step-front contents lg:flex">
                    <span className="step-number">{number}</span>
                    <h3 className="text-lg leading-snug font-bold lg:mt-1">
                        {title}
                    </h3>
                    <p className="step-short mt-2 leading-snug text-soft">
                        {short}
                    </p>
                    <p
                        aria-hidden="true"
                        className="step-hint mt-3 font-mono text-sm text-accent"
                    >
                        [ flip ]
                    </p>
                </div>
                <p className="step-back mt-1 text-soft lg:mt-0 lg:text-base lg:leading-snug lg:text-ink">
                    {detail}
                </p>
            </div>
            <button
                type="button"
                className="step-flip"
                aria-pressed={flipped}
                aria-label={`Show details: ${title}`}
                onClick={() => setFlipped((side) => !side)}
            />
            {!isLast && (
                <svg
                    aria-hidden="true"
                    className="step-arrow"
                    viewBox="0 0 100 12"
                    preserveAspectRatio="xMidYMid meet"
                >
                    <path
                        d="M12 6 H80"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeDasharray="6 5"
                    />
                    <path d="M79 1 L89 6 L79 11 Z" fill="currentColor" />
                </svg>
            )}
        </li>
    )
}

export default Circle
