type EntryWithCount = {
  entry: string;
  count: number;
}

export function getThreeMostFrequentEntries(entries: string[]): EntryWithCount[] {
  const entriesWithCount = getEntriesWithCount(entries);
  const sortedEntriesWithCount = entriesWithCount.sort((entryWithCountA, entryWithCountB) => entryWithCountB.count - entryWithCountA.count);
  return sortedEntriesWithCount.slice(0, 3);
}

export function getThreeLeastFrequentEntries(entries: string[]): EntryWithCount[] {
  const entriesWithCount = getEntriesWithCount(entries);
  const sortedEntriesWithCount = entriesWithCount.sort((entryWithCountA, entryWithCountB) => entryWithCountA.count - entryWithCountB.count);
  return sortedEntriesWithCount.slice(0, 3);
}



export function getEntriesWithCount(entries: string[]): EntryWithCount[] {
  return entries.reduce((acc, currentValue): EntryWithCount[] => {
    const currentValueInResultIndex = acc.findIndex(entry => entry.entry === currentValue);

    if (currentValueInResultIndex !== -1 && acc[currentValueInResultIndex]?.entry && acc[currentValueInResultIndex]?.count) {
      acc[currentValueInResultIndex].count++;
    } else {
      acc.push({ entry: currentValue, count: 1})
    }

    return acc;
  }, [] as EntryWithCount[])
}

export function multiplyThreeLeastFrequentEntries(entries: string[]) {
  const threeLeastFrequentEntries = getThreeLeastFrequentEntries(entries);
  return threeLeastFrequentEntries.reduce((result, currentEntry) => result = result * Number(currentEntry.entry), 1);
}


export function multiplyThreeMostFrequentEntries(entries: string[]) {
  const threeMostFrequentEntries = getThreeMostFrequentEntries(entries);
  return threeMostFrequentEntries.reduce((result, currentEntry) => result = result * Number(currentEntry.entry), 1);
}
