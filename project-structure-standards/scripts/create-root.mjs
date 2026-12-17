import { mkdirSync, realpathSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, normalize, relative } from 'node:path';

const layouts = {
  basic: ['.tmp'],
  ayon: ['.tmp', 'assets', 'prototypes', 'runs', 'releases'],
};

function createRoot(args) {
  const [layout, destination] = args;
  if (args.length !== 2 || !Object.hasOwn(layouts, layout)) {
    throw new Error('Usage: node create-root.mjs <basic|ayon> <absolute-project-directory>');
  }
  const windows = process.platform === 'win32';
  if (!isAbsolute(destination) || (windows && !/^[a-z]:[\\/]/i.test(destination))) {
    throw new Error('Provide an absolute local path, including the drive on Windows.');
  }
  const parts = destination.split(windows ? /[\\/]/ : '/');
  if (parts.some(part => part === '..' || part === '.')) {
    throw new Error('Use an exact path without dot segments.');
  }
  if (windows && parts.slice(1).some(part =>
    /[<>:"|?*\x00-\x1f]|[ .]$/.test(part) ||
    /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(part))) {
    throw new Error('Invalid Windows directory name.');
  }

  const root = normalize(destination).replace(windows ? /[\\/]+$/ : /\/+$/, '');
  if (!isAbsolute(root) || root === dirname(root) || /^\.git$/i.test(basename(root))) {
    throw new Error('Choose a project directory below the filesystem root.');
  }
  const parent = dirname(root);
  const actual = realpathSync.native(parent);
  if (relative(parent, actual) !== '') {
    throw new Error(`The parent resolves to ${actual}. Check the destination first.`);
  }

  // Exclusive creation protects existing projects, even if they look empty.
  mkdirSync(root);
  const folders = layouts[layout];
  for (const folder of folders) mkdirSync(join(root, folder));
  const encoded = encodeURIComponent(root).replace(/[!'()*]/g,
    char => '%' + char.charCodeAt(0).toString(16).toUpperCase());
  return { root, layout, folders, codexUrl: 'codex://new?path=' + encoded };
}

try {
  console.log(JSON.stringify(createRoot(process.argv.slice(2))));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
