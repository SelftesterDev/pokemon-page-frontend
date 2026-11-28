import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const renderFilterBar = () =>
  renderToStaticMarkup(
    <FilterBar
      filters={{ name: '', type: '', legendary: '' }}
      types={['fire']}
      onFilterChange={() => {}}
      onClearFilters={() => {}}
    />
  );

describe('FilterBar name label', () => {
  it("renders label text 'Search by Pokemon Name:'", () => {
    expect(renderFilterBar()).toContain('Search by Pokemon Name:');
  });

  it("no longer renders 'Search by Name:'", () => {
    expect(renderFilterBar()).not.toContain('>Search by Name:');
  });

  it('keeps the label tied to the name input', () => {
    expect(renderFilterBar()).toContain('for="name-filter"');
  });

  const labelTag = (id) =>
    renderFilterBar().match(new RegExp(`<label[^>]*for="${id}"[^>]*>`))[0];

  it('marks the name label with the red modifier class', () => {
    expect(labelTag('name-filter')).toContain('filter-label filter-label--name');
  });

  it('does not apply the red modifier to other labels', () => {
    expect(labelTag('type-filter')).not.toContain('filter-label--name');
    expect(labelTag('legendary-filter')).not.toContain('filter-label--name');
  });
});
