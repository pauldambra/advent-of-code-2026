function listAsNumbers(list: string): number[] {
  return list
    .split('\n')
    .map((s) => s.trim())
    .filter((s) => !!s)
    .map((s) => parseInt(s, 10))
}

function countedNumbers(numbers: number[]): Map<number, number> {
  const found: Map<number, number> = new Map<number, number>()
  numbers.forEach((n) => {
    const current = found.get(n) || 0
    found.set(n, current + 1)
  })

  return new Map(
    [...found].sort((a, b) => {
      if (a[1] > b[1]) return -1
      if (a[1] == b[1]) return 0
      if (a[1] < b[1]) return 1
      return 0
    })
  )
}

export const mostCommonId = (list: string): number[] => {
  const ns = countedNumbers(listAsNumbers(list))
  return ns.keys().toArray().slice(0, 3).sort().reverse()
}

export const leastCommonId = (list: string): number[] => {
  const ns = countedNumbers(listAsNumbers(list))
  return ns.keys().toArray().reverse().slice(0, 3).sort().reverse()
}
