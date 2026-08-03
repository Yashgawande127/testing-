import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AuthPage from './AuthPage';

const renderAuthPage = (route = '/login', mode = 'login') => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthPage initialMode={mode} />
    </MemoryRouter>
  );
};

describe('AuthPage Component', () => {
  test('renders Sign In mode correctly with title and inputs', () => {
    renderAuthPage('/login', 'login');
    
    expect(screen.getByText('Welcome back')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email address')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByText('Forgot password?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument();
  });

  test('renders Sign Up mode correctly when route is /signup', () => {
    renderAuthPage('/signup', 'signup');

    expect(screen.getByText('Create account')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Full name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email address')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign Up/i })).toBeInTheDocument();
  });

  test('toggles password visibility when clicking eye button', () => {
    renderAuthPage('/login', 'login');

    const passwordInput = screen.getByPlaceholderText('Password');
    expect(passwordInput).toHaveAttribute('type', 'password');

    const toggleBtn = screen.getByLabelText('Toggle password visibility');
    fireEvent.click(toggleBtn);

    expect(passwordInput).toHaveAttribute('type', 'text');
  });

  test('renders social sign in options', () => {
    renderAuthPage('/login', 'login');

    expect(screen.getByText('Google')).toBeInTheDocument();
    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('Facebook')).toBeInTheDocument();
  });
});
