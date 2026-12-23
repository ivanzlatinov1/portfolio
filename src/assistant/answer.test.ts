import assert from 'node:assert/strict'
import { test } from 'node:test'
import { notes, topics } from '../content/knowledge.ts'
import { THRESHOLD, answer, findSkills, rank } from './answer.ts'
import { holdout, tune } from './questions.ts'

type Cases = typeof tune

function score(cases: Cases, threshold: number) {
    const misses: string[] = []
    let right = 0
    let refused = 0
    for (const { q, note } of cases) {
        const best = rank(q)[0]
        const got = best && best.score >= threshold ? best.note.id : null
        const wanted = Array.isArray(note) ? note : [note]
        if (wanted.includes(got as never)) {
            if (got) right++
            else refused++
        } else
            misses.push(
                `  "${q}" gave ${got} (${best?.note.id} ${best?.score.toFixed(2)}), expected ${wanted}`
            )
    }
    const refusable = cases.filter(({ note }) => note === null).length
    return {
        right,
        answerable: cases.length - refusable,
        refused,
        refusable,
        misses,
    }
}

test('threshold report', () => {
    for (const t of [0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65]) {
        const s = score(tune, t)
        console.log(
            `threshold ${t}: ${s.right}/${s.answerable} answered, ${s.refused}/${s.refusable} refused`
        )
    }
})

for (const [name, cases] of Object.entries({ tune, holdout }))
    test(`${name} questions`, () => {
        const s = score(cases, THRESHOLD)
        console.log(
            `${name}: ${s.right}/${s.answerable} answered, ${s.refused}/${s.refusable} refused`
        )
        if (s.misses.length) console.log(s.misses.join('\n'))
        assert.ok(s.right / s.answerable >= 0.9, 'too many wrong answers')
        assert.ok(s.refused / s.refusable >= 0.9, 'too many invented answers')
    })

test('every note finds itself by its own question', () => {
    for (const note of notes)
        for (const ask of [note.question, ...note.asks])
            assert.equal(rank(ask)[0]?.note.id, note.id, ask)
})

test('links between notes are valid', () => {
    const ids = new Set(notes.map(({ id }) => id))
    assert.equal(ids.size, notes.length, 'duplicate id')
    for (const note of notes)
        for (const id of note.related) {
            assert.ok(ids.has(id), `${note.id} links to missing ${id}`)
            assert.notEqual(id, note.id, `${note.id} links to itself`)
        }
    for (const topic of topics) assert.ok(ids.has(topic.note), topic.label)
})

test('skill check', () => {
    const check = (q: string) => {
        const a = answer(q)
        assert.equal(a.kind, 'skills', q)
        return a as Extract<typeof a, { kind: 'skills' }>
    }
    assert.deepEqual(check('Does he know Azure?').current, ['Azure'])
    assert.deepEqual(check('Terraform').earlier, ['Terraform'])
    assert.deepEqual(check('Do you have experience with Kubernetes?').missing, [
        'Kubernetes',
    ])
    const native = check('React Native')
    assert.deepEqual(native.missing, ['React Native'])
    assert.deepEqual(native.current, [])

    const post = check(
        'We need a developer with C#, ASP.NET Core, React, TypeScript, SQL Server, Docker, Kubernetes and Kafka. Azure DevOps is a plus. You will go to client meetings.'
    )
    assert.deepEqual(post.missing, ['Kubernetes', 'Kafka'], 'text order')
    assert.deepEqual(post.current.slice(0, 3), ['C#', 'ASP.NET Core', 'React'])
    assert.deepEqual(post.earlier, ['SQL Server'])
    assert.ok(post.current.includes('ASP.NET Core'))
    assert.ok(!post.missing.includes('Go'))
})

test('no skill is listed twice', () => {
    const { count } = findSkills('JavaScript and Java')
    assert.equal(count, 2)
})
