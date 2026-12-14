/**
 * @jest-environment node
 */
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const renderFilterBar = () =>
  renderToStaticMarkup(
    <FilterBar
      filters={{ name: '', type: '', legendary: '' }}
      types={[]}
      onFilterChange={() => {}}
      onClearFilters={() => {}}
    />
  );

describe('FilterBar name search label', () => {
  it('shows the Pokemon name label', () => {
    expect(renderFilterBar()).toContain('Search by Pokemon Name:');
  });

  it('does not show the old label', () => {
    expect(renderFilterBar()).not.toContain('Search by Name:');
  });

  it('keeps the label bound to the name input', () => {
    const html = renderFilterBar();
    expect(html).toContain('for="name-filter"');
    expect(html).toContain('id="name-filter"');
  });
});
