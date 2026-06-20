import { DEFAULT_THEME, THEME_STORAGE_KEY } from '@candidate-edge/tokens';

/**
 * Inline, render-blocking script that sets `data-theme` from localStorage before
 * first paint — prevents the dark/light flash on SSR hydration. Render in `<head>`.
 */
export function ThemeInitScript() {
  // Self-contained IIFE; reads the stored preference, falls back to the default.
  const script = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
    THEME_STORAGE_KEY,
  )});if(t!=='dark'&&t!=='light'){t=${JSON.stringify(
    DEFAULT_THEME,
  )};}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme',${JSON.stringify(
    DEFAULT_THEME,
  )});}})();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
