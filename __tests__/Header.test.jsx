import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../app/Header';

// Mock heavy or portal-based components to keep the test fast and isolated
jest.mock('../app/LoginModal', () => () => null);
jest.mock('../app/SupportModal', () => () => null);
jest.mock('../app/OrderModal', () => () => null);

describe('Header', () => {
  test('renders logo and navigation links', () => {
    render(<Header />);

    // Logo
    expect(screen.getByText('Bi8')).toBeInTheDocument();

    // Desktop links exist in the DOM (even if hidden due to responsive classes during JSDOM)
    expect(screen.getAllByText('Home')[0]).toBeInTheDocument();
    expect(screen.getAllByText('About')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Book Now')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Menu')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Support')[0]).toBeInTheDocument();
  });

  test('opens mobile menu when hamburger clicked', () => {
    render(<Header />);

    const toggleBtn = screen.getByRole('button', { name: /toggle navigation menu/i });
    fireEvent.click(toggleBtn);

    // After opening, mobile menu items become interactive in DOM
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });
});
