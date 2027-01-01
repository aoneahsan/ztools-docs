/**
 * The tool pages name web addresses as samples: "http://example.com", or just "https://". Markdown makes a link out of
 * each one. That sends readers to sites that don't exist, and in Arabic, where a direction mark follows the address, it
 * stops the build. On these pages such an address stays text. Links written as links, with their own words, are kept.
 */
type Node = {type: string; url?: string; value?: string; children?: Node[]};

const words = (node: Node): string => node.value ?? (node.children ?? []).map(words).join('');
const named = (address: string): string => address.replace(/^(https?:\/\/|mailto:)/i, '');

function unlink(node: Node): void {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    unlink(child);
    return child.type === 'link' && named(words(child)) === named(child.url ?? '') ? {type: 'text', value: words(child)} : child;
  });
}

export default function plainSamples() {
  return (tree: Node, file: {path: string}): void => {
    if (/[\\/]tools[\\/]/.test(file.path)) unlink(tree);
  };
}
