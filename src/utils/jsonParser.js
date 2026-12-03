/**
 * Converts a 0-based character index into 1-based line and column numbers.
 * @param {string} text
 * @param {number} index
 * @returns {{ line: number, column: number }}
 */
function getLineAndColumn(text, index) {
  const safeIndex = Math.max(0, Math.min(index, text.length));
  let line = 1;
  let column = 1;

  for (let i = 0; i < safeIndex; i++) {
    if (text[i] === '\n') {
      line += 1;
      column = 1;
    } else {
      column += 1;
    }
  }

  return { line, column };
}

/**
 * Replaces code fences (``` ... ```) and // line comments outside JSON strings
 * with spaces so line and column offsets remain identical to the original input.
 * @param {string} text
 * @returns {string}
 */
function stripFencesAndComments(text) {
  const out = [];
  let inString = false;
  let escaped = false;
  let i = 0;

  while (i < text.length) {
    const ch = text[i];

    if (inString) {
      out.push(ch);
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      i += 1;
      continue;
    }

    if (ch === '"') {
      inString = true;
      out.push(ch);
      i += 1;
      continue;
    }

    // Strip // comment until end of line
    if (ch === '/' && text[i + 1] === '/') {
      while (i < text.length && text[i] !== '\n') {
        out.push(text[i] === '\r' ? '\r' : ' ');
        i += 1;
      }
      continue;
    }

    // Strip markdown code fence line (``` or ```json etc.)
    if (ch === '`' && text.slice(i, i + 3) === '```') {
      while (i < text.length && text[i] !== '\n') {
        out.push(text[i] === '\r' ? '\r' : ' ');
        i += 1;
      }
      continue;
    }

    out.push(ch);
    i += 1;
  }

  return out.join('');
}

/**
 * Replaces trailing commas before `}` or `]` outside JSON strings with spaces,
 * preserving line and column numbers.
 * @param {string} text
 * @returns {string}
 */
function stripTrailingCommas(text) {
  const out = text.split('');
  let inString = false;
  let escaped = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
      continue;
    }

    if (ch === ',') {
      let j = i + 1;
      while (j < text.length && /\s/.test(text[j])) {
        j += 1;
      }
      if (j < text.length && (text[j] === '}' || text[j] === ']')) {
        out[i] = ' ';
      }
    }
  }

  return out.join('');
}

/**
 * Extracts top-level JSON object/array slices from cleaned text, ignoring
 * surrounding prose outside `{...}` or `[...]`.
 * @param {string} text
 * @returns {Array<{ slice: string, startOffset: number, unclosed: boolean }>}
 */
function extractCandidates(text) {
  const candidates = [];
  let inString = false;
  let escaped = false;
  let depth = 0;
  let startOffset = -1;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
      continue;
    }

    if (depth === 0) {
      if (ch === '{' || ch === '[') {
        depth = 1;
        startOffset = i;
      }
    } else {
      if (ch === '{' || ch === '[') {
        depth += 1;
      } else if (ch === '}' || ch === ']') {
        depth -= 1;
        if (depth === 0) {
          candidates.push({
            slice: text.slice(startOffset, i + 1),
            startOffset,
            unclosed: false,
          });
          startOffset = -1;
        }
      }
    }
  }

  if (depth > 0 && startOffset !== -1) {
    candidates.push({
      slice: text.slice(startOffset),
      startOffset,
      unclosed: true,
    });
  }

  return candidates;
}

/**
 * Fallback scanner to locate the offset of a bracket mismatch or unclosed
 * delimiter when the JS engine's SyntaxError omits position/line/column.
 * @param {string} slice
 * @returns {number}
 */
function findSyntaxIssueOffset(slice) {
  const stack = [];
  let inString = false;
  let escaped = false;

  for (let i = 0; i < slice.length; i++) {
    const ch = slice[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
      continue;
    }

    if (ch === '{' || ch === '[') {
      stack.push({ ch, offset: i });
    } else if (ch === '}' || ch === ']') {
      const expected = ch === '}' ? '{' : '[';
      if (stack.length === 0 || stack[stack.length - 1].ch !== expected) {
        return i;
      }
      stack.pop();
    }
  }

  if (inString) {
    return slice.length;
  }
  if (stack.length > 0) {
    return stack[stack.length - 1].offset;
  }
  return 0;
}

/**
 * Parses a JSON.parse SyntaxError message into a plain-language message with
 * line and column relative to the original input.
 * @param {Error} err
 * @param {string} cleanedText
 * @param {number} startOffset
 * @param {string} slice
 * @returns {{ message: string, line: number, column: number }}
 */
function formatParseError(err, cleanedText, startOffset, slice) {
  const rawMessage = err?.message || 'Invalid JSON syntax';

  // V8/Node format: "... at position 12 (line X column Y)" or "... at position 12"
  const posMatch = rawMessage.match(/position\s+(\d+)/i);
  let globalOffset = null;

  if (posMatch) {
    globalOffset = startOffset + Number(posMatch[1]);
  } else {
    // Fallback: some engines report "(line X column Y)"
    const lcMatch = rawMessage.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lcMatch) {
      const startLC = getLineAndColumn(cleanedText, startOffset);
      const relLine = Number(lcMatch[1]);
      const relCol = Number(lcMatch[2]);
      const line = startLC.line + relLine - 1;
      const column = relLine === 1 ? startLC.column + relCol - 1 : relCol;
      const reason = rawMessage.replace(/\s*\(line\s+\d+\s+column\s+\d+\)\s*/i, '').trim();
      return {
        line,
        column,
        message: `Could not read JSON at line ${line}, column ${column}. ${reason}.`,
      };
    }
  }

  if (globalOffset === null) {
    globalOffset = startOffset + findSyntaxIssueOffset(slice);
  }

  const { line, column } = getLineAndColumn(cleanedText, globalOffset);
  const cleanReason = rawMessage
    .replace(/\s*in JSON at position \d+.*$/i, '')
    .replace(/\s*\(line \d+ column \d+\)\s*$/i, '')
    .replace(/,\s*"[\s\S]*"\s+is not valid JSON$/i, '')
    .trim();

  return {
    line,
    column,
    message: `Could not read JSON at line ${line}, column ${column}${cleanReason ? `: ${cleanReason}` : '.'}`,
  };
}

/**
 * Parses user-pasted JSON input tolerantly:
 * - Strips markdown code fences, // comments, trailing commas, and surrounding text
 * - Never modifies content inside JSON strings
 * - Supports multiple back-to-back JSON objects
 * - Returns plain-language errors with line and column on invalid JSON
 *
 * @param {string} input
 * @returns {{
 *   status: 'empty' | 'ok' | 'error',
 *   items: Array<unknown>,
 *   error: { message: string, line: number, column: number } | null
 * }}
 */
export function parseJsonInput(input) {
  if (typeof input !== 'string' || input.trim() === '') {
    return { status: 'empty', items: [], error: null };
  }

  const withoutComments = stripFencesAndComments(input);
  const cleaned = stripTrailingCommas(withoutComments);
  const candidates = extractCandidates(cleaned);

  if (candidates.length === 0) {
    return {
      status: 'error',
      items: [],
      error: {
        line: 1,
        column: 1,
        message: 'No JSON object found at line 1, column 1. Paste JSON starting with { and ending with }.',
      },
    };
  }

  const items = [];
  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate.slice);
      items.push(parsed);
    } catch (err) {
      return {
        status: 'error',
        items: [],
        error: formatParseError(err, cleaned, candidate.startOffset, candidate.slice),
      };
    }
  }

  return { status: 'ok', items, error: null };
}
