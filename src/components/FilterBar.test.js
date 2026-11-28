import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FilterBar from './FilterBar';

const renderFilterBar = () =>
  render(
    <FilterBar
      filters={{ name: '', type: '', legendary: '' }}
      types={[]}
      onFilterChange={jest.fn()}
      onClearFilters={jest.fn()}
    />
  );

describe('FilterBar', () => {
  it('labels the name input with "Search by Pokemon Name:"', () => {
    renderFilterBar();
    const input = screen.getByLabelText('Search by Pokemon Name:');
    expect(input).toHaveAttribute('id', 'name-filter');
  });

  it('no longer shows the old "Search by Name:" label', () => {
    renderFilterBar();
    expect(screen.queryByText('Search by Name:')).not.toBeInTheDocument();
  });

  it('marks only the name label with the red modifier class', () => {
    renderFilterBar();
    const nameLabel = screen.getByText('Search by Pokemon Name:');
    expect(nameLabel).toHaveClass('filter-label', 'filter-label--name');
    expect(screen.getByText('Filter by Type:')).not.toHaveClass('filter-label--name');
  });
});
