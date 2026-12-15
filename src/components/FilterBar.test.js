import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

test('name search label reads "Search by Pokemon Name:" and stays bound to the name input', () => {
  const markup = renderToStaticMarkup(
    <FilterBar
      filters={{ name: '', type: '', legendary: '' }}
      types={[]}
      onFilterChange={() => {}}
      onClearFilters={() => {}}
    />
  );

  expect(markup).toMatch(/<label for="name-filter"[^>]*>Search by Pokemon Name:<\/label>/);
  expect(markup).toMatch(/<input id="name-filter"/);
});
