// PostToolUse hook: auto-format edited .js files with Prettier.
const { execFileSync } = require('node:child_process');
const path = require('node:path');

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  try {
    const event = JSON.parse(input);
    const file = event.tool_input && event.tool_input.file_path;
    if (!file || path.extname(file) !== '.js') return;
    if (file.split(path.sep).includes('node_modules')) return;
    const prettier = require.resolve('prettier/bin/prettier.cjs', {
      paths: [event.cwd || process.cwd()],
    });
    execFileSync(process.execPath, [prettier, '--write', file], { stdio: 'ignore' });
  } catch {
    // Never block an edit because formatting failed.
  }
});
