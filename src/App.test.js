import { render, screen } from '@testing-library/react';
import App from './App';

test('renders opening page', () => {
  render(<App />);
  const linkElement = screen.getByRole("heading", { level: 1, name: "Landon Murray" });
  expect(linkElement).toBeInTheDocument();
});
