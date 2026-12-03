import React from 'react';
import fs from 'fs';
import path from 'path';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const filterBarMarkup = () =>
  renderToStaticMarkup(
    <FilterBar
      filters={{ name: '', type: '', legendary: '' }}
      types={[]}
      onFilterChange={() => {}}
      onClearFilters={() => {}}
    />
  );

test('name filter label reads "Search by Pokemon Name:" and stays bound to the input', () => {
  expect(filterBarMarkup()).toMatch(/<label for="name-filter" class="filter-label filter-label--name">\s*Search by Pokemon Name:\s*<\/label>/);
});

test('only the name filter label gets the red modifier class, and the CSS makes it red', () => {
  expect(filterBarMarkup()).toMatch(/<label for="type-filter" class="filter-label">/);
  expect(filterBarMarkup()).toMatch(/<label for="legendary-filter" class="filter-label">/);

  // CRA's Jest stubs CSS imports, so read the stylesheet directly.
  const css = fs.readFileSync(path.join(__dirname, 'FilterBar.css'), 'utf8');
  expect(css).toMatch(/\.filter-label--name\s*\{[^}]*color:\s*#d32f2f;/);
});
