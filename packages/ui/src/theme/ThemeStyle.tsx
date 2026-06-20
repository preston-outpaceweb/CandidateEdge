import { themeCss } from '@candidate-edge/tokens';

/**
 * Server component that injects the full two-theme stylesheet exactly once.
 * Render inside `<head>` so the CSS custom properties exist before paint.
 */
export function ThemeStyle() {
  return <style data-candidate-edge-theme dangerouslySetInnerHTML={{ __html: themeCss }} />;
}
