export function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = Array.from({ length: b.length + 1 }, () =>
    Array(a.length + 1).fill(0)
  );

  for (let i = 0; i <= b.length; i++) {
    matrix[i][0] = i;
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const cost = a[j - 1] === b[i - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[b.length][a.length];
}

export function fuzzyMatch(
  text: string,
  query: string,
  threshold = 0
): boolean {
  if (query.trim() === "") return true;

  const textLower = text.toLowerCase();
  const queryLower = query.toLowerCase();
  if (textLower.includes(queryLower)) return true;
  if (queryLower.length > textLower.length + threshold) return false;
  if (textLower.length <= threshold || queryLower.length <= threshold) {
    return levenshteinDistance(textLower, queryLower) <= threshold;
  }

  const queryWords = queryLower.split(/\s+/).filter(Boolean);
  const textWords = textLower.split(/\s+/).filter(Boolean);

  return queryWords.some((queryWord) =>
    textWords.some((textWord) => {
      if (queryWord.length <= threshold) {
        return (
          textWord.includes(queryWord) ||
          levenshteinDistance(textWord, queryWord) <= threshold
        );
      }
      return levenshteinDistance(textWord, queryWord) <= threshold;
    })
  );
}
