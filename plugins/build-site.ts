/**
 * Builds the site once per offered language, English first: its build clears `build/`, the others write to
 * `build/<code>/`. Codes after the command build only those languages, into the site that is there: `build-site.ts hi es`.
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

const wanted = process.argv.slice(2);
const unknown = wanted.filter((code) => !OFFERED_LOCALES.some((offered) => offered === code));
if (unknown.length > 0) throw new Error(`Not an offered language: ${unknown.join(', ')}`);

for (const code of OFFERED_LOCALES.filter((offered) => wanted.length === 0 || wanted.includes(offered))) {
  run([docusaurus, 'build', '--locale', code]);
  run(['seo/finish.mjs', `build${localePrefix(code)}`, 'docs']);
}
