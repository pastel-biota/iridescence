export function shuffle<T>(originalArray: T[]): T[] {
  const copiedArray = [...originalArray];

  for (let i = 0; i < copiedArray.length; i++) {
    const destIndex = Math.floor(Math.random() * copiedArray.length);

    const wasSource = copiedArray[i];
    const wasDest = copiedArray[destIndex];
    if (wasSource == undefined || wasDest == undefined) {
      throw new Error(
        "Thought to be indexing within the boundary, the element disappeared??",
      );
    }

    copiedArray[i] = wasDest;
    copiedArray[destIndex] = wasSource;
  }

  return copiedArray;
}
