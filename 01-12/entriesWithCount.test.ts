import { describe, expect, test } from "bun:test";
import { getEntriesWithCount, getThreeMostFrequentEntries, multiplyThreeLeastFrequentEntries, multiplyThreeMostFrequentEntries } from "./entriesWithCount";

describe('entriesWithCount tests', () => {
  describe('getEntriesWithCount tests', () => {
    test('correctly maps entries with their count', () => {
      const result = getEntriesWithCount(['1', '1', '1', '2', '4', '5', '6', '7', '7', '8', '2', '1']);
      console.log(result)
      expect(result).toEqual([
        {
          entry: '1',
          count: 4
        },
        {
          entry: '2',
          count: 2
        }, {
          entry: '4',
          count: 1
        },
        {
          entry: '5',
          count: 1
        },
        {
          entry: '6',
          count: 1
        },
        {
          entry: '7',
          count: 2
        },
        {
          entry: '8',
          count: 1
        }
      ]);
    })
  })

  describe('getThreeMostFrequentEntries tests', () => {
    test('correctly extracts three entries which are most frequent', () => {
      const result = getThreeMostFrequentEntries(['1', '1', '1', '2', '53', '2', '3', '4', '4', '4', '4', '4', '53', '53'])
      expect(result).toEqual([
        {
          entry: '4',
          count: 5,
        },
        {
          entry: '1',
          count: 3
        },
        {
          entry: '53',
          count: 3
        }
      ]);
    });
  });

  describe('multiplyThreeMostFrequentEntries tests', () => {
    test('correctly calculates the result in `multiplyThreeMostFrequentEntries`', () => {
      const result = multiplyThreeMostFrequentEntries([
        '1', '1', '1', '2', '3', '4', '4', '4', '4', '5', '2', '3', '3', '99', '100', '101'
      ])
      // 1 * 4 * 3 = 12
      expect(result).toBe(12);
    })
  })

  describe('multiplyThreeLeastFrequentEntries tests', () => {
    test('correctly calculates the result in `multiplyThreeLeastFrequentEntries`', () => {
      const result = multiplyThreeLeastFrequentEntries([
        '1', '1', '1', '2', '3', '4', '4', '4', '4', '5', '2', '3', '3', '99'
      ])
      // 2 * 5 * 99 = 990
      expect(result).toBe(990);
    })
  })
})
