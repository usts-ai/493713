import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Loty app', () => {
  render(<App />);
  const elements = screen.getAllByText(/Loty/i);
  expect(elements.length).toBeGreaterThan(0);
});
