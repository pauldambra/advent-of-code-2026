import { describe, it, expect } from 'vitest'
import { leastCommonId, mostCommonId } from './index.ts'
import fs from 'fs'

const testList = `
    57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

describe('day 1', () => {
  it('finds most common in list', () => {
    expect(mostCommonId(testList)).toEqual([76, 57, 43])
  })

  it('finds least common in list', () => {
    expect(leastCommonId(testList)).toEqual([78, 55, 45])
  })

  it('calculates most common from the input file', () => {
    const list = fs.readFileSync(__dirname + '/INPUT.txt', { encoding: 'utf-8' })
    expect(mostCommonId(list)).toEqual([745, 394, 342])
    expect(745 * 394 * 342).toEqual(100387260)
  })

  it('calculates most common from the input file', () => {
    const list = fs.readFileSync(__dirname + '/INPUT.txt', { encoding: 'utf-8' })
    expect(leastCommonId(list)).toEqual([871, 812, 367])
    expect(871 * 812 * 367).toEqual(259561484)
  })
})
