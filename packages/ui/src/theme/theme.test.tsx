import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';

import { ThemeProvider } from './ThemeProvider.js';
import { ThemeToggle } from './ThemeToggle.js';

afterEach(() => {
  document.documentElement.removeAttribute('data-theme');
  window.localStorage.clear();
});

describe('ThemeToggle', () => {
  it('defaults to offering Light (dark theme active) and toggles to Dark', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Light');

    await user.click(button);
    expect(button).toHaveTextContent('Dark');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('ce-theme')).toBe('light');
  });
});
