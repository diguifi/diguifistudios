import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, test } from 'vitest';
import { HomePage } from './HomePage';
import { loadGamesCatalog } from './catalog';

function renderPortfolio() {
  return render(<MemoryRouter><HomePage /></MemoryRouter>);
}

describe('HomePage', () => {
  test('keeps every project available through its own page', () => {
    renderPortfolio();
    for (const game of loadGamesCatalog()) {
      expect(screen.getByRole('link', { name: 'Open project: ' + game.title }))
        .toHaveAttribute('href', game.pageDetails.path);
    }
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('provides a top index with anchors to every project', () => {
    renderPortfolio();
    const index = screen.getByRole('navigation', { name: 'Project index' });
    for (const game of loadGamesCatalog()) {
      const link = within(index).getByRole('link', { name: game.title + ' (' + game.releaseYear + ')' });
      expect(link).toHaveAttribute('href', '#project-' + game.id);
      expect(document.getElementById('project-' + game.id)).toBeInTheDocument();
    }
  });

  test('marks the project selected from the index as current', async () => {
    const user = userEvent.setup();
    renderPortfolio();
    const index = screen.getByRole('navigation', { name: 'Project index' });
    const tinyLand = within(index).getByRole('link', { name: 'Tiny Land (2020)' });
    await user.click(tinyLand);
    expect(tinyLand).toHaveAttribute('aria-current', 'location');
    expect(within(index).getByRole('link', { name: /we're just old kids/i }))
      .not.toHaveAttribute('aria-current');
  });

  test('opens a project directly without an intermediate panel', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/games/were-just-old-kids" element={<h1>Project detail destination</h1>} />
    </Routes></MemoryRouter>);
    await user.click(screen.getByRole('link', { name: "Open project: We're just old kids" }));
    expect(screen.getByRole('heading', { name: 'Project detail destination' })).toBeInTheDocument();
  });

  test('uses local original screenshots for the opening works', () => {
    renderPortfolio();
    expect(screen.getByRole('img', { name: "Screenshot from We're just old kids" }))
      .toHaveAttribute('src', expect.stringContaining('old-kids-artwork.png'));
    expect(screen.getByRole('img', { name: 'Screenshot from Tiny Land' }))
      .toHaveAttribute('src', expect.stringContaining('tiny-land-artwork.png'));
  });

  test('keeps the studio introduction visible and sets portfolio metadata', () => {
    renderPortfolio();
    expect(screen.getByRole('heading', { name: 'A little of me, in every project.' })).toBeInTheDocument();
    expect(document.title).toContain('Diguifi Studios');
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content'))
      .toContain('self-expression');
  });
});
