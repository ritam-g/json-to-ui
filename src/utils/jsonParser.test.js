import { parseJsonInput } from './jsonParser.js';

describe('parseJsonInput', () => {
  it('returns empty status for blank or whitespace input', () => {
    expect(parseJsonInput('')).toEqual({ status: 'empty', items: [], error: null });
    expect(parseJsonInput('   \n\t  ')).toEqual({ status: 'empty', items: [], error: null });
  });

  it('parses a standard JSON object', () => {
    const result = parseJsonInput('{"message":"Hello","ui":[],"data":{}}');
    expect(result.status).toBe('ok');
    expect(result.error).toBeNull();
    expect(result.items).toEqual([{ message: 'Hello', ui: [], data: {} }]);
  });

  it('strips markdown code fences', () => {
    const input = '```json\n{"message": "Pond 1"}\n```';
    const result = parseJsonInput(input);
    expect(result.status).toBe('ok');
    expect(result.items).toEqual([{ message: 'Pond 1' }]);
  });

  it('strips // comments outside strings', () => {
    const input = `{
      // Header comment
      "message": "OK", // inline comment
      "ui": []
    }`;
    const result = parseJsonInput(input);
    expect(result.status).toBe('ok');
    expect(result.items).toEqual([{ message: 'OK', ui: [] }]);
  });

  it('strips trailing commas in objects and arrays', () => {
    const input = `{
      "message": "OK",
      "ui": [
        { "type": "text", "content": "Hi", },
      ],
    }`;
    const result = parseJsonInput(input);
    expect(result.status).toBe('ok');
    expect(result.items).toEqual([
      { message: 'OK', ui: [{ type: 'text', content: 'Hi' }] },
    ]);
  });

  it('ignores surrounding text before and after JSON', () => {
    const input = `Sure! Here is the assistant response:

    \`\`\`json
    {"message": "All good", "ui": []}
    \`\`\`

    Let me know if you need anything else.`;
    const result = parseJsonInput(input);
    expect(result.status).toBe('ok');
    expect(result.items).toEqual([{ message: 'All good', ui: [] }]);
  });

  it('parses multiple back-to-back JSON objects', () => {
    const input = `
      {"message": "First", "ui": []}
      {"message": "Second", "ui": []}
    `;
    const result = parseJsonInput(input);
    expect(result.status).toBe('ok');
    expect(result.items).toHaveLength(2);
    expect(result.items[0].message).toBe('First');
    expect(result.items[1].message).toBe('Second');
  });

  it('never alters //, trailing commas, or code fences inside JSON strings', () => {
    const input = `{
      "url": "https://example.com//path",
      "note": "keep , ] } and // intact",
      "fence": "\`\`\`json\\n{a:1}\\n\`\`\`"
    }`;
    const result = parseJsonInput(input);
    expect(result.status).toBe('ok');
    expect(result.items[0]).toEqual({
      url: 'https://example.com//path',
      note: 'keep , ] } and // intact',
      fence: '```json\n{a:1}\n```',
    });
  });

  it('returns plain-language error with line and column for invalid JSON', () => {
    const input = '{\n  "message": "Hello",\n  "ui": [\n}';
    const result = parseJsonInput(input);
    expect(result.status).toBe('error');
    expect(result.items).toEqual([]);
    expect(result.error).not.toBeNull();
    expect(result.error.line).toBe(4);
    expect(result.error.column).toBeGreaterThanOrEqual(1);
    expect(result.error.message).toMatch(/line 4, column/i);
  });

  it('returns plain-language error when no JSON object is present', () => {
    const result = parseJsonInput('just some plain text without braces');
    expect(result.status).toBe('error');
    expect(result.error.line).toBe(1);
    expect(result.error.column).toBe(1);
    expect(result.error.message).toMatch(/line 1, column 1/i);
  });
});
