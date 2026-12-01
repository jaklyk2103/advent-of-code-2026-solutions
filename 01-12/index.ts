import { readFile } from "fs/promises";
import { multiplyThreeLeastFrequentEntries, multiplyThreeMostFrequentEntries  } from './entriesWithCount'

const input = await readFile('./input.txt', 'utf-8');
const entries = input.split('\n')
  .filter(Boolean)
  .map(entry => entry.trim());

const multipliedThreeMostFrequentEntries = multiplyThreeMostFrequentEntries(entries);
const multipliedThreeLeastFrequentEntries = multiplyThreeLeastFrequentEntries(entries);

console.log('multipliedThreeMostFrequentEntries: ', multipliedThreeMostFrequentEntries)
console.log('multipliedThreeLeastFrequentEntries: ', multipliedThreeLeastFrequentEntries)
