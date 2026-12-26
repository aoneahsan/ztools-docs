/**
 * Builds the site once per offered language, English first: its build clears `build/`, the others write to
 * `build/<code>/`.
 *
 * Each language is a process of its own. The search plugin sets up its language once per process, so one run over all of
 * them would index Chinese with the English rules; and `seo/finish.mjs` reads the page dates Docusaurus left behind for
 * the language it built last.
 */
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {OFFERED_LOCALES, localePrefix} from './locales.ts';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docusaurus = path.join(siteDir, 'node_modules/@docusaurus/core/bin/docusaurus.mjs');

/** Runs one step in the site folder and stops the build when it fails. */
function run(args: readonly string[]): void {
  const env = {...process.env, NODE_OPTIONS: '--no-experimental-webstorage'};
  const {status} = spawnSync(process.execPath, args, {cwd: siteDir, env, stdio: 'inherit'});
  if (status !== 0) process.exit(status ?? 1);
}

for (const code of OFFERED_LOCALES) {
  run([docusaurus, 'build', '--locale', code]);
  run(['seo/finish.mjs', `build${localePrefix(code)}`, 'docs']);
}
