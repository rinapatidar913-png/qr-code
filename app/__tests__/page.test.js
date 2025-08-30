import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../page';

describe('Home component', () => {
  it('renders the main heading', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { name: /आर्यन शर्मा/i, level: 1 });
    expect(heading).toBeInTheDocument();
  });
});