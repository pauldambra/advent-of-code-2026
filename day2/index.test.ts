import { describe, it, expect, test } from 'vitest'
// import { leastCommonId, mostCommonId } from './index.ts'
// import fs from 'fs'

const waypoints = ['r', 'o', 'y', 'g', 'b', 'v']
const program = 'obbv'
// we always start at r == 0
const index = 0
// but also we know
const psns = {
    'r': 0, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5
}

const isPosition = (s: string): s is 'r'|'o'|'y'|'g'|'b'|'v' => {
    return !!waypoints.includes(s);
}

function programAsIndices(program: string): number[] {
    return program.trim().split('').map(w => {
        if (!isPosition(w)) {throw new Error('bad program, got ' + w)}
        return psns[w]
    })
}

const getStep = (currentIndex: number, nextIndex: number)=> {
    return (nextIndex - currentIndex + 6) % 6
}

function indicesToSteps(programIndices: number[]): number[] {
    let psn = 0
    const steps: number[] = []
    console.log(`program indices are ${programIndices}`)
    for (let i = 0; i < programIndices.length; i++) {
        const pi = programIndices[i]
        console.log(`at ${psn} seeking ${pi}`)
        if (pi === psn) {
            console.log('is equal so 6')
            steps.push(6)
            continue
        }
        const step = getStep(psn, pi)
        console.log(`it is step of ${step} to get from ${psn} to ${pi}`)
        steps.push(step)
        psn = pi
    }
    return steps
}

function stepsDistance(steps: number[]): number {
    return steps.reduce((p, c) => c + p, 0)
}

function sortedPrgm(prgm: number[]): number[] {
    // r then v, b then g then b then y then o
    console.log('sorting program', prgm)
    const sorted = prgm.sort((a, b) => {
        const l = a === 0 ? 6 : a
        const r = b === 0 ? 6 : b
        console.log('a', l)
        console.log('b', r)
        console.log('b-a', r-l)
        return r - l
    })
    console.log('sorted: ', sorted)
    return sorted
}

describe('day 2', () => {

    describe('part 1', () => {
        // normal circular indexing is
        // newIndex = (currentIndex + step) % arrayLength;
        // but we need newIndex, nice algebra
        // step = (newIndex - currentIndex + arrayLength) % arrayLength

        it('can travel through and count', () => {
            const indices = programAsIndices('obbvb')
            expect(indices).toEqual([1,4,4,5, 4])
            const steps = indicesToSteps(indices)
            expect(steps).toEqual([1,3,6,1,5])
            expect(stepsDistance(steps)).toEqual(16)
        })

        test.concurrent.for([
            {prgm: 'obbvb', expected: 16},
            {prgm: 'vbgyor', expected: 30},
            {prgm: 'roygbv', expected: 11},
            {prgm: 'vvvvvv', expected: 35},
        ])('$prgm gives $expected steps', ({prgm, expected}, { expect }) => {
            expect(stepsDistance(indicesToSteps(programAsIndices(prgm)))).toEqual(expected)
        })

        test('it can run part 1 on input', () => {
            const prgm = "byoobryorrbbvorbrvryvrvyvbbobbbbvborybyryyovborrbbrvvrrrrbboryroooyyrborbybbbrvvyobvybrbrrrorrybrvbrrroobbbobrbyovyvvrvybybbyyrrrbbvybbbrrrvobovbbrbvyryyybyobyrvybbrvbrbbbryorybrobrvboyyyoovbboryvbvrbbvborrboovobrorrrvyoryyvbvrbyyvryrorvbbbrvbrbyoorrvoobvryyvryyyyvooryrbbbbbobbyyvvrrryyobbbbbryyrbybrrrorrobyrvyyyoovybobbbbbroobyoyrrobryboyrbroyyvyyorobbyrrobrrbrrrorvovryvoorvvvyrbbbybbvrvvbbrbyroybyvvrrbbvrvbbvrrvorrryrbbrvboybrybobbyorbvbrbrrbbyorryyyrobobryoyvbboobbvboorvryooybvvobbrrybryyroyrrbryoroybrrybrvooybobbyrrrobrbvroryrroyrooobovrybbrobyrobrroryyrryoybrrryovvryrrbovbbovbbybyrvvorovboroyryvbvvvyobbrbbvyoovbvvvborybrbyyroobyvoovvoyyyvrovrororvovbbyrbybbbbyobborvvbyooryrvbrvroovrrbvvyyvyovryvyvbybvrrrbyrobrvvoboryybrrbrborvvvyyyrorbyrrrobyvbrrbbyroobrybrybyobyovyrobyrrbybrbrbvvbrbrbyrrvrbyvvvvrobbbybyrobryobovryyrybbvoryyrooybrvoyrrvoybybrvbbbrbrbrrrbrrbbrbybbrvvvybyvroyyrryybrrrryorbobbrrrvbrbbbbboyrrvobyyyobvvoovyobrooyrvbyvor"
            expect(stepsDistance(indicesToSteps(programAsIndices(prgm)))).toEqual(3582)
        })
    })

    describe('part 2', () => {
        test.concurrent.for([
            {prgm: 'vrvbvg', expected: 33},
            {prgm: 'groovyyoyo', expected: 55},
            {prgm: 'roygbvroygbvroygbv', expected: 103},
            {prgm: 'rybryb', expected: 32},
        ])('$prgm gives $expected steps when maximised', ({prgm, expected}, { expect }) => {
            expect(stepsDistance(indicesToSteps(sortedPrgm(
                programAsIndices(prgm)
            )))).toEqual(expected)
        })

        test('it can run part 2 on input', () => {
            const prgm = "byoobryorrbbvorbrvryvrvyvbbobbbbvborybyryyovborrbbrvvrrrrbboryroooyyrborbybbbrvvyobvybrbrrrorrybrvbrrroobbbobrbyovyvvrvybybbyyrrrbbvybbbrrrvobovbbrbvyryyybyobyrvybbrvbrbbbryorybrobrvboyyyoovbboryvbvrbbvborrboovobrorrrvyoryyvbvrbyyvryrorvbbbrvbrbyoorrvoobvryyvryyyyvooryrbbbbbobbyyvvrrryyobbbbbryyrbybrrrorrobyrvyyyoovybobbbbbroobyoyrrobryboyrbroyyvyyorobbyrrobrrbrrrorvovryvoorvvvyrbbbybbvrvvbbrbyroybyvvrrbbvrvbbvrrvorrryrbbrvboybrybobbyorbvbrbrrbbyorryyyrobobryoyvbboobbvboorvryooybvvobbrrybryyroyrrbryoroybrrybrvooybobbyrrrobrbvroryrroyrooobovrybbrobyrobrroryyrryoybrrryovvryrrbovbbovbbybyrvvorovboroyryvbvvvyobbrbbvyoovbvvvborybrbyyroobyvoovvoyyyvrovrororvovbbyrbybbbbyobborvvbyooryrvbrvroovrrbvvyyvyovryvyvbybvrrrbyrobrvvoboryybrrbrborvvvyyyrorbyrrrobyvbrrbbyroobrybrybyobyovyrobyrrbybrbrbvvbrbrbyrrvrbyvvvvrobbbybyrobryobovryyrybbvoryyrooybrvoyrrvoybybrvbbbrbrbrrrbrrbbrbybbrvvvybyvroyyrryybrrrryorbobbrrrvbrbbbbboyrrvobyyyobvvoovyobrooyrvbyvor"
            expect(stepsDistance(indicesToSteps(sortedPrgm(programAsIndices(prgm))))).toEqual(5695)
        })
    })
})