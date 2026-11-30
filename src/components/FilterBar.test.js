import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import FilterBar from './FilterBar';
import fs from 'fs';
import path from 'path';

it('labels the name input "Search by Pokemon Name:"', () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);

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

  root.unmount();
  container.remove();
});

// react-scripts stubs CSS imports in Jest, so load the real stylesheet to let jsdom apply it.
it('shows the "Search by Pokemon Name:" label in red and leaves the other labels unchanged', () => {
  const style = document.createElement('style');
  style.textContent = fs.readFileSync(path.join(__dirname, 'FilterBar.css'), 'utf8');
  document.head.appendChild(style);
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);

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

  const nameLabel = container.querySelector('label[for="name-filter"]');
  const typeLabel = container.querySelector('label[for="type-filter"]');
  expect(nameLabel.textContent.trim()).toBe('Search by Pokemon Name:');
  expect(window.getComputedStyle(nameLabel).color).toBe('red');
  expect(window.getComputedStyle(typeLabel).color).not.toBe('red');

  root.unmount();
  container.remove();
  style.remove();
});
