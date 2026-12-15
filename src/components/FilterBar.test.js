import React from 'react';
import ReactDOM from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

test('name search label reads "Search by Pokemon Name:" and binds to the input', () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = ReactDOM.createRoot(container);
  act(() => {
    root.render(
      <FilterBar
        filters={{ name: '', type: '', legendary: '' }}
        types={[]}
        onFilterChange={() => {}}
        onClearFilters={() => {}}
      />
    );
  });
  const label = container.querySelector('label[for="name-filter"]');
  expect(label.textContent).toBe('Search by Pokemon Name:');
  expect(container.querySelector('input#name-filter')).not.toBeNull();
  act(() => root.unmount());
  container.remove();
});
