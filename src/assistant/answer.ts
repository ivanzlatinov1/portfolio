/*
 * Answers questions from the notes in src/content, in the browser, with no model
 * and no network. Two paths:
 *   1. Names of technologies are checked against the skill list.
 *   2. Everything else is scored against the notes, and refused below THRESHOLD.
 */
import { notes, type Note } from '../content/knowledge.ts'
import {
    moreSkills,
    notListed,
    skillGroups,
    type Skill,
} from '../content/skills.ts'

export type Answer =
    | { kind: 'note'; note: Note }
    | {
          kind: 'skills'
          current: string[]
          earlier: string[]
          missing: string[]
      }
    | { kind: 'unknown'; closest: Note[] }

/*
 * Both chosen on the `tune` questions; `npm test` prints the neighboring values.
 * A refusal costs a visitor one click, a wrong answer costs trust, so ties go to refusing.
 */
export const THRESHOLD = 0.4
const UNKNOWN_WEIGHT = 2.2

const STOPWORDS = new Set(
    `a about an and any anything are as at be been but by can could did do does doing
    ever for from get give had has have he her him his i if in into is it its
    ivan zlatinov ivans know let like me more most much my of on or our please she
    show so some tell than that the their them then there these they this to us was we
    were what whats when which will with would you your yours something thing
    done kind sort quick quickly candidate
    във за и на от с със ли е има какво какъв каква как той му иван в да си ти се`
        .split(/\s+/)
        .filter(Boolean)
)

/** Words that turn a skill name into "do you know X?" and say nothing else. */
const SKILL_CHATTER = new Set(
    `able comfortable commercial expert experience experienced familiar good hands
    knowledge level professional proficiency proficient skill skills skilled strong
    technology technologies tech stack use used uses using work worked works working
    year years about how well really also both either background framework tool`
        .split(/\s+/)
        .map((word) => stem(word))
)

/** Words that fit almost any question about a career, so they count for less. */
const GENERIC = new Set(
    `best big build building built call company country day develop developed give
    how save short tell type who write
    developer different first good hard help job level live long made make many model
    number opinion own page person prefer project real role start support talk team
    value where work worked working къде`
        .split(/\s+/)
        .map((word) => stem(word))
)

function stem(word: string): string {
    if (word.length < 5) return word
    return word
        .replace(/ies$/, 'y')
        .replace(/(?:ations|ation|ing|ed|es|s)$/, '')
        .replace(/e$/, '')
}

export function tokenize(text: string): string[] {
    return text
        .toLowerCase()
        .replace(/[’']s\b/g, '')
        .replace(/c#/g, 'csharp')
        .replace(/asp\.net/g, 'aspnet')
        .replace(/\.net\b/g, 'dotnet')
        .replace(/(\p{L})-(?=\p{L})/gu, '$1')
        .split(/[^\p{L}\p{N}]+/u)
        .filter((word) => word && !STOPWORDS.has(word))
        .map(stem)
}

/* ---------- 1. Skills ---------- */

type Status = 'current' | 'earlier' | 'missing'

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const skillTerms = [
    ...[...skillGroups.flatMap((group) => group.skills), ...moreSkills].map(
        (skill) => ({
            skill,
            status: (skill.current ? 'current' : 'earlier') as Status,
        })
    ),
    ...notListed.map((skill: Skill) => ({
        skill,
        status: 'missing' as Status,
    })),
]
    .flatMap(({ skill, status }) =>
        [skill.name, ...(skill.aliases ?? [])].map((term) => ({
            name: skill.name,
            status,
            term,
            // "Go" is also a verb, so its bare form only counts capitalized in a list.
            pattern:
                term === 'Go'
                    ? /(?<![\p{L}\p{N}])Go(?=\s*(?:[,/;)?]|$|and\b|or\b|developer))/gu
                    : new RegExp(
                          `(?<![\\p{L}\\p{N}])${escape(term)}(?![\\p{L}\\p{N}+#])`,
                          'giu'
                      ),
        }))
    )
    .sort((a, b) => b.term.length - a.term.length)

/**
 * Finds skill names, longest first, so "React Native" is not read as "React".
 * Each match is blanked out in place, which keeps the order of the original text.
 */
export function findSkills(text: string) {
    const found = new Map<string, { status: Status; at: number }>()
    let rest = text
    for (const { name, status, pattern } of skillTerms) {
        rest = rest.replace(pattern, (match, at: number) => {
            const first = Math.min(at, found.get(name)?.at ?? at)
            found.set(name, { status, at: first })
            return ' '.repeat(match.length)
        })
    }
    const inOrder = [...found].sort(([, a], [, b]) => a.at - b.at)
    const pick = (wanted: Status) =>
        inOrder
            .filter(([, { status }]) => status === wanted)
            .map(([name]) => name)
    return {
        rest,
        count: found.size,
        current: pick('current'),
        earlier: pick('earlier'),
        missing: pick('missing'),
    }
}

/* ---------- 2. Notes ---------- */

const indexed = notes.map((note) => {
    const asks = [note.question, ...note.asks].map(
        (ask) => new Set(tokenize(ask))
    )
    const strong = new Set([
        ...asks.flatMap((ask) => [...ask]),
        ...note.keywords.flatMap(tokenize),
    ])
    const weak = new Set(note.answer.flatMap(tokenize))
    return { note, asks, strong, weak }
})

const documentCount = new Map<string, number>()
for (const { strong } of indexed)
    for (const word of strong)
        documentCount.set(word, (documentCount.get(word) ?? 0) + 1)

const vocabulary = [...documentCount.keys()]
/** Rare words matter more. Words no note contains still count against a match. */
const weight = (word: string) => {
    const seen = documentCount.get(word)
    if (!seen) return UNKNOWN_WEIGHT
    return Math.log(1 + notes.length / seen) * (GENERIC.has(word) ? 0.35 : 1)
}

const sum = (words: string[]) =>
    words.reduce((all, word) => all + weight(word), 0)

/** Edit distance with swaps, capped: only "is it within `max`?" matters. */
function isTypo(a: string, b: string, max: number): boolean {
    if (Math.abs(a.length - b.length) > max) return false
    let before: number[] = []
    let row = Array.from({ length: b.length + 1 }, (_, j) => j)
    for (let i = 1; i <= a.length; i++) {
        const next = [i]
        for (let j = 1; j <= b.length; j++) {
            next[j] = Math.min(
                row[j] + 1,
                next[j - 1] + 1,
                row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
            )
            if (
                i > 1 &&
                j > 1 &&
                a[i - 1] === b[j - 2] &&
                a[i - 2] === b[j - 1]
            )
                next[j] = Math.min(next[j], before[j - 2] + 1)
        }
        before = row
        row = next
    }
    return row[b.length] <= max
}

function correct(word: string, isUnfinished: boolean): string {
    if (documentCount.has(word)) return word
    if (isUnfinished && word.length >= 4) {
        const started = vocabulary.find((known) => known.startsWith(word))
        if (started) return started
    }
    if (word.length < 6) return word
    const max = word.length >= 9 ? 2 : 1
    return (
        vocabulary.find(
            (known) => known[0] === word[0] && isTypo(word, known, max)
        ) ?? word
    )
}

export function rank(question: string, isTyping = false) {
    const words = [
        ...new Set(
            tokenize(question).map((word, i, all) =>
                correct(word, isTyping && i === all.length - 1)
            )
        ),
    ]
    const total = sum(words)
    // "Tell me about Ivan" has no other words to match on.
    if (!total)
        return /ivan|иван/i.test(question)
            ? [{ note: getNote('who'), score: 1 }]
            : []

    return indexed
        .map(({ note, asks, strong, weak }) => {
            const covered = words.reduce(
                (all, word) =>
                    all +
                    weight(word) *
                        (strong.has(word) ? 1 : weak.has(word) ? 0.4 : 0),
                0
            )
            const closest = Math.max(
                ...asks.map((ask) => {
                    const shared = sum(words.filter((word) => ask.has(word)))
                    return (2 * shared) / (sum([...ask]) + total)
                })
            )
            return { note, score: 0.7 * (covered / total) + 0.3 * closest }
        })
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
}

/** Notes to offer while someone is still typing. */
export const suggest = (text: string, limit = 3): Note[] =>
    rank(text, true)
        .filter(({ score }) => score >= THRESHOLD * 0.6)
        .slice(0, limit)
        .map(({ note }) => note)

export const getNote = (id: string): Note =>
    notes.find((note) => note.id === id) ?? notes[0]

export function answer(question: string): Answer {
    const { rest, count, current, earlier, missing } = findSkills(question)
    const isPlainSkillCheck = tokenize(rest).every((word) =>
        SKILL_CHATTER.has(word)
    )
    const isJobPost = count >= 4
    if (count && (isPlainSkillCheck || missing.length || isJobPost))
        return { kind: 'skills', current, earlier, missing }

    const ranked = rank(question)
    if (ranked.length && ranked[0].score >= THRESHOLD)
        return { kind: 'note', note: ranked[0].note }
    if (count) return { kind: 'skills', current, earlier, missing }

    const closest = ranked.slice(0, 3).map(({ note }) => note)
    return {
        kind: 'unknown',
        closest: closest.length
            ? closest
            : ['now', 'ai', 'contact'].map(getNote),
    }
}
