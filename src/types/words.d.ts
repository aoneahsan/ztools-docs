/** The words of one page: `i18n/<language>/site/<name>.json` in the language being built (plugins/locale-files.ts). */
declare module '@words/*' {
  const words: Readonly<Record<string, string>>;
  export default words;
}
