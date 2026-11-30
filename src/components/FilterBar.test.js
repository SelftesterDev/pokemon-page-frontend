import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import FilterBar from './FilterBar';

it('labels the name input "Search by Pokemon Name:"', () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <FilterBar
        filters={{ name: '', type: '', legendary: '' }}
        types={[]}
        onFilterChange={() => {}}
        onClearFilters={() => {}}
      />
    )
  );

  const label = container.querySelector('label[for="name-filter"]');
  expect(label.textContent.trim()).toBe('Search by Pokemon Name:');

  root.unmount();
  container.remove();
});
