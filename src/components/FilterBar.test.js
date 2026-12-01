import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import FilterBar from './FilterBar';

let container;
let root;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  root.unmount();
  container.remove();
});

test('labels the name search input "Search by Pokemon Name:"', () => {
  flushSync(() => {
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
  expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
});

test('renders the name search label in red', () => {
  flushSync(() => {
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
  expect(label.style.color).toBe('red');
  expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  expect(container.querySelector('label[for="type-filter"]').style.color).toBe('');
});
