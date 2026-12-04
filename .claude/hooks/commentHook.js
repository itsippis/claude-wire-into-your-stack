// PostToolUse hook (commentHook): check that recently changed code has comments.
// Looks at the code just written/edited; if it is non-trivial and contains no
// comments, feeds a reminder back to Claude so it adds them.
const path = require('node:path');

const CODE_EXTS = new Set(['.js', '.cjs', '.mjs', '.ts']);
const MIN_CODE_LINES = 3; // ignore tiny changes
const COMMENT_RE = /^\s*(\/\/|\/\*|\*)|\/\*.*\*\/|\s\/\/\s/;

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  try {
    const event = JSON.parse(input);
    const ti = event.tool_input || {};
    const file = ti.file_path;
    if (!file || !CODE_EXTS.has(path.extname(file))) return;
    if (file.split(/[\\/]/).includes('node_modules')) return;

    // Edit -> the replacement text; Write -> the whole file content.
    const changed = ti.new_string ?? ti.content;
    if (typeof changed !== 'string') return;

    const lines = changed.split('\n').filter((l) => l.trim() !== '');
    const hasComment = lines.some((l) => COMMENT_RE.test(l));
    if (lines.length < MIN_CODE_LINES || hasComment) return;

    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: 'PostToolUse',
          additionalContext:
            `commentHook: the code you just changed in ${path.basename(file)} has no comments. ` +
            'Add brief comments explaining intent or non-obvious logic.',
        },
      }),
    );
  } catch {
    // Never block an edit because the check failed.
  }
});
