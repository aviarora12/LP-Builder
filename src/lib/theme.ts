import type { CSSProperties } from 'react';
import type { Theme } from './types';

// Expose theme as CSS variables so .lp-surface and child components can
// pick up the brand colors/fonts without prop-drilling.
export function themeToCss(theme: Theme): CSSProperties {
  return {
    ['--lp-color-primary' as string]: theme.colors.primary,
    ['--lp-color-bg' as string]: theme.colors.bg,
    ['--lp-color-fg' as string]: theme.colors.fg,
    ['--lp-color-accent' as string]: theme.colors.accent,
    ['--lp-color-muted' as string]: theme.colors.muted,
    ['--lp-font-heading' as string]: theme.fonts.heading,
    ['--lp-font-body' as string]: theme.fonts.body,
  };
}
