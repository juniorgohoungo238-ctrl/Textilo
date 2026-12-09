import type {
  CaseConversionMode,
  CleanOptions,
  DiffResult,
  DiffSegment,
  TextStats,
} from '../types/textilo';

/**
 * Compute comprehensive real-time statistics for French and multilingual text.
 */
export function analyzeText(input: string): TextStats {
  if (!input) {
    return {
      words: 0,
      charsWithSpaces: 0,
      charsWithoutSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingTimeLabel: '0 s',
    };
  }

  const charsWithSpaces = input.length;
  const charsWithoutSpaces = input.replace(/\s/g, '').length;

  // Match words including accented French letters and digits; split hyphenated compounds cleanly or count standard tokens
  const trimmed = input.trim();
  const wordMatches = trimmed.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu);
  const words = wordMatches ? wordMatches.length : 0;

  // Sentences: segments ending with ., !, ?, … or standalone non-empty blocks
  const sentenceSegments = trimmed
    .split(/(?<=[.!?…]+)\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => /[\p{L}\p{N}]/u.test(s));
  const sentences = trimmed.length > 0 ? Math.max(sentenceSegments.length, words > 0 ? 1 : 0) : 0;

  // Paragraphs: non-empty blocks separated by line breaks
  const paragraphs = input
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0).length;

  const lines = input.split('\n').length;

  // Average adult reading speed: ~220 words/minute
  const totalSeconds = Math.ceil((words / 220) * 60);
  let readingTimeLabel = '0 s';
  if (words > 0) {
    if (totalSeconds < 60) {
      readingTimeLabel = `${Math.max(1, totalSeconds)} s`;
    } else {
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      readingTimeLabel = seconds > 0 ? `${minutes} min ${seconds} s` : `${minutes} min`;
    }
  }

  return {
    words,
    charsWithSpaces,
    charsWithoutSpaces,
    sentences,
    paragraphs,
    lines,
    readingTimeLabel,
  };
}

/**
 * Clean text according to selected options.
 */
export function cleanText(input: string, options: CleanOptions): string {
  if (!input) return '';

  let result = input.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  if (options.replaceTabsAndNbsp) {
    result = result.replace(/[\t\u00A0\u200B\uFEFF]+/g, ' ');
  }

  let lines = result.split('\n');

  if (options.trimLines) {
    lines = lines.map((line) => line.trim());
  }

  if (options.collapseSpaces) {
    lines = lines.map((line) => line.replace(/ {2,}/g, ' '));
  }

  if (options.removeEmptyLines) {
    lines = lines.filter((line) => line.trim().length > 0);
  }

  result = lines.join('\n');

  if (options.normalizeParagraphs) {
    if (options.removeEmptyLines) {
      // Join consecutive lines neatly with single newline, collapse extra spaces
      result = result
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .join('\n');
    } else {
      // Collapse 3+ consecutive newlines into clean double-newline paragraph breaks
      result = result.replace(/\n{3,}/g, '\n\n').trim();
    }
  }

  return result;
}

/**
 * Convert text case reliably across French accented characters.
 */
export function convertTextCase(input: string, mode: CaseConversionMode): string {
  if (!input) return '';

  switch (mode) {
    case 'uppercase':
      return input.toLocaleUpperCase('fr-FR');

    case 'lowercase':
      return input.toLocaleLowerCase('fr-FR');

    case 'first-letter': {
      const lower = input.toLocaleLowerCase('fr-FR');
      return lower.replace(/^(\s*)(\p{L})/u, (_, ws: string, ch: string) => {
        return ws + ch.toLocaleUpperCase('fr-FR');
      });
    }

    case 'sentence-case': {
      const lower = input.toLocaleLowerCase('fr-FR');
      return lower.replace(
        /(^\s*|[.!?…]\s+|\n\s*)(\p{L})/gu,
        (_, prefix: string, ch: string) => prefix + ch.toLocaleUpperCase('fr-FR')
      );
    }

    case 'title-case': {
      const lower = input.toLocaleLowerCase('fr-FR');
      return lower.replace(
        /(^|[\s\-’'«(\[])(\p{L})/gu,
        (_, boundary: string, ch: string) => boundary + ch.toLocaleUpperCase('fr-FR')
      );
    }

    case 'toggle-case': {
      return Array.from(input)
        .map((ch) => {
          const upper = ch.toLocaleUpperCase('fr-FR');
          const lower = ch.toLocaleLowerCase('fr-FR');
          if (ch === upper && ch !== lower) return lower;
          if (ch === lower && ch !== upper) return upper;
          return ch;
        })
        .join('');
    }
  }
}

/**
 * Compute Longest Common Subsequence (LCS) diff for arrays of strings.
 */
function computeLcsDiff(a: string[], b: string[]): Array<{ type: 'equal' | 'add' | 'remove'; value: string }> {
  const m = a.length;
  const n = b.length;

  // Guard against huge inputs causing O(m*n) memory explosion
  if (m * n > 250000) {
    const fallback: Array<{ type: 'equal' | 'add' | 'remove'; value: string }> = [];
    const maxLen = Math.max(m, n);
    for (let i = 0; i < maxLen; i++) {
      if (i < m && i < n && a[i] === b[i]) {
        fallback.push({ type: 'equal', value: a[i] });
      } else {
        if (i < m) fallback.push({ type: 'remove', value: a[i] });
        if (i < n) fallback.push({ type: 'add', value: b[i] });
      }
    }
    return fallback;
  }

  const dp: Uint32Array[] = Array.from({ length: m + 1 }, () => new Uint32Array(n + 1));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
  }

  const out: Array<{ type: 'equal' | 'add' | 'remove'; value: string }> = [];
  let i = 0;
  let j = 0;

  while (i < m && j < n) {
    if (a[i] === b[j]) {
      out.push({ type: 'equal', value: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: 'remove', value: a[i] });
      i++;
    } else {
      out.push({ type: 'add', value: b[j] });
      j++;
    }
  }

  while (i < m) {
    out.push({ type: 'remove', value: a[i] });
    i++;
  }

  while (j < n) {
    out.push({ type: 'add', value: b[j] });
    j++;
  }

  return out;
}

/**
 * Compare two texts line-by-line and word-by-word.
 */
export function compareTexts(textA: string, textB: string): DiffResult {
  const normA = textA.replace(/\r\n/g, '\n');
  const normB = textB.replace(/\r\n/g, '\n');

  const linesA = normA === '' ? [] : normA.split('\n');
  const linesB = normB === '' ? [] : normB.split('\n');

  const rawLineDiff = computeLcsDiff(linesA, linesB);
  let lineA = 1;
  let lineB = 1;
  let addedLines = 0;
  let removedLines = 0;
  let unchangedLines = 0;

  const lineSegments: DiffSegment[] = rawLineDiff.map((seg) => {
    if (seg.type === 'equal') {
      unchangedLines++;
      return {
        type: 'equal',
        value: seg.value,
        lineNumberA: lineA++,
        lineNumberB: lineB++,
      };
    }
    if (seg.type === 'remove') {
      removedLines++;
      return {
        type: 'remove',
        value: seg.value,
        lineNumberA: lineA++,
      };
    }
    addedLines++;
    return {
      type: 'add',
      value: seg.value,
      lineNumberB: lineB++,
    };
  });

  // Tokenize preserving whitespace for clean inline word diff
  const tokenize = (s: string) => (s === '' ? [] : s.split(/(\s+)/).filter((t) => t.length > 0));
  const tokensA = tokenize(normA);
  const tokensB = tokenize(normB);
  const wordSegments = computeLcsDiff(tokensA, tokensB);

  let addedWords = 0;
  let removedWords = 0;
  let equalNonSpace = 0;
  let totalNonSpace = 0;

  for (const seg of wordSegments) {
    const isContent = /\S/.test(seg.value);
    if (!isContent) continue;
    if (seg.type === 'equal') {
      equalNonSpace += 2;
      totalNonSpace += 2;
    } else if (seg.type === 'add') {
      addedWords++;
      totalNonSpace += 1;
    } else {
      removedWords++;
      totalNonSpace += 1;
    }
  }

  const similarityPercent =
    totalNonSpace === 0
      ? normA === normB
        ? 100
        : 0
      : Math.round((equalNonSpace / totalNonSpace) * 100);

  return {
    lineSegments,
    wordSegments,
    addedLines,
    removedLines,
    unchangedLines,
    addedWords,
    removedWords,
    similarityPercent,
  };
}
