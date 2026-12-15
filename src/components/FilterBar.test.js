import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

let container;
let root;

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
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
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

it('labels the name input as Search by Pokemon Name:', () => {
  const label = container.querySelector('label[for=name-filter]');
  expect(label.textContent).toBe('Search by Pokemon Name:');
  expect(container.querySelector('input#name-filter')).not.toBeNull();
});
