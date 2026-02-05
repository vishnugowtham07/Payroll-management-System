import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
test('renders app without crashing', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
