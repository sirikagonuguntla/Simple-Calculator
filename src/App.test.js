import { render, screen } from '@testing-library/react';
import App from './App';

test('renders calculator title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Simple Calculator/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders two input boxes', () => {
  render(<App />);
  const inputs = screen.getAllByPlaceholderText(/number/i);
  expect(inputs.length).toBe(2);
});

test('renders operation buttons', () => {
  render(<App />);
  expect(screen.getByText('+')).toBeInTheDocument();
  expect(screen.getByText('-')).toBeInTheDocument();
  expect(screen.getByText('*')).toBeInTheDocument();
  expect(screen.getByText('/')).toBeInTheDocument();
});
