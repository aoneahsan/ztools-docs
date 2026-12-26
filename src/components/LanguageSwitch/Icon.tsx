import React, {type ReactNode} from 'react';

/** The app's icons (Lucide), drawn inline. */
export function Icon({paths, size, className}: {paths: readonly string[]; size: number; className?: string}): ReactNode {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((path) => <path key={path} d={path} />)}
    </svg>
  );
}
