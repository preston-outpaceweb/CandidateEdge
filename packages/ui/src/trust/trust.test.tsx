import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AskInRoomFooter } from './AskInRoomFooter.js';
import { CitationChip } from './CitationChip.js';
import { EstimateTag } from './EstimateTag.js';
import { StatusPill } from './StatusPill.js';

describe('StatusPill', () => {
  it('renders the kind label and glyph', () => {
    render(<StatusPill kind="grounded" />);
    expect(screen.getByText('GROUNDED')).toBeInTheDocument();
    expect(screen.getByText('●')).toBeInTheDocument();
  });
});

describe('CitationChip', () => {
  it('renders the index as plain text when no source', () => {
    render(<CitationChip index={3} />);
    expect(screen.getByLabelText('Source 3')).toHaveTextContent('3');
  });

  it('renders a link to the source when provided', () => {
    render(
      <CitationChip
        index={1}
        source={{ title: 'FY2025 10-K', url: 'https://sec.gov/x', publisher: 'SEC' }}
      />,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://sec.gov/x');
    expect(link).toHaveAttribute('title', 'FY2025 10-K · SEC');
  });
});

describe('EstimateTag', () => {
  it('flags estimates and unverified distinctly', () => {
    const { rerender } = render(<EstimateTag variant="estimate" />);
    expect(screen.getByText('EST')).toBeInTheDocument();
    rerender(<EstimateTag variant="unverified" />);
    expect(screen.getByText('⚑ UNVERIFIED')).toBeInTheDocument();
  });
});

describe('AskInRoomFooter', () => {
  it('renders grounded questions with optional citation', () => {
    render(
      <AskInRoomFooter
        questions={[{ text: 'How is the Acme integration going?', citationIndex: 2 }]}
      />,
    );
    expect(screen.getByText(/Ask in the room/i)).toBeInTheDocument();
    expect(screen.getByText(/Acme integration/)).toBeInTheDocument();
    expect(screen.getByLabelText('Source 2')).toBeInTheDocument();
  });
});
