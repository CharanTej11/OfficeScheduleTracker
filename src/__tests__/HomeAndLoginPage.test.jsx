import { vi } from 'vitest';
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// ---- Mocks before imports ----
let navigateMock = vi.fn();
let loginFn = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => navigateMock,
    Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
  };
});

vi.mock('../auth/AuthContext', () => ({
  useAuth: () => ({ login: loginFn }),
}));

vi.mock('react-toastify', () => {
  globalThis.toastMock = {
    warn: vi.fn(),
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  };
  return {
    toast: globalThis.toastMock,
    default: { toast: globalThis.toastMock },
  };
});

vi.mock('../api/axios', () => ({
  default: {
    post: vi.fn(async (url, body) => {
      if (url === '/auth/login') {
        if (body.email === 'manager@example.com' && body.password === 'Manager@1234') {
          return { data: { token: 'faketoken', $id: 'm1', role: 'Manager', name: 'Test Manager' } };
        }
        const err = new Error('Unauthorized');
        err.response = { status: 401 };
        throw err;
      }
      throw new Error('Unknown POST');
    }),
  },
}));

import Home from '../pages/Home';
import LoginPage from '../pages/LoginPage';

describe('Home component', () => {
  it('renders logo, heading, subheading, and two buttons', () => {
    render(<Home />);
    expect(screen.getByText(/office schedule tracker/i)).toBeInTheDocument();
    expect(screen.getByText(/effortlessly manage employee schedules/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
    expect(screen.getByText(/🏢/)).toBeInTheDocument();
  });

  it('has Register and Login links with correct hrefs', () => {
    render(<Home />);
    expect(screen.getByText(/login/i).closest('a')).toHaveAttribute('href', '/login');
    expect(screen.getByText(/register/i).closest('a')).toHaveAttribute('href', '/register');
  });

  it('shows footer with current year', () => {
    render(<Home />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });
});

describe('LoginPage component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    navigateMock.mockClear();
    loginFn.mockClear();
    if (globalThis.toastMock) {
      Object.values(globalThis.toastMock).forEach(fn => fn.mockClear());
    }
    window.localStorage.clear();
  });

  it('renders email, password, login button, and register link', () => {
    render(<LoginPage />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByText(/register/i).closest('a')).toHaveAttribute('href', '/register');
  });

  it('shows error toast on invalid credentials', async () => {
    render(<LoginPage />);
    await userEvent.type(screen.getByLabelText(/email/i), 'someone@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'badpassword');
    await userEvent.click(screen.getByRole('button', { name: /login/i }));
    await waitFor(() =>
      expect(globalThis.toastMock.error).toHaveBeenCalledWith("Invalid credentials"),
    );
    expect(loginFn).not.toHaveBeenCalled();
    expect(navigateMock).not.toHaveBeenCalled();
  });

  it('successful login puts all user values in localStorage and redirects', async () => {
    render(<LoginPage />);
    await userEvent.type(screen.getByLabelText(/email/i), 'manager@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'Manager@1234');
    await userEvent.click(screen.getByRole('button', { name: /login/i }));

    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/manager'));
    expect(window.localStorage.getItem('token')).toBe('faketoken');
    expect(window.localStorage.getItem('userRole')).toBe('Manager');
    expect(window.localStorage.getItem('userName')).toBe('Test Manager');
    expect(window.localStorage.getItem('userId')).toBe('m1');
    expect(loginFn).toHaveBeenCalledWith('faketoken');
    expect(globalThis.toastMock.success).toHaveBeenCalledWith(expect.stringMatching(/login successful/i));
  });

  it('redirects based on role (Manager vs Employee)', async () => {
    const axios = (await import('../api/axios')).default;
    axios.post.mockImplementationOnce(async () =>
      ({ data: { token: 'faketoken', $id: 'e1', role: 'Employee', name: 'E' } })
    );
    render(<LoginPage />);
    await userEvent.type(screen.getByLabelText(/email/i), 'employee@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'SomePW');
    await userEvent.click(screen.getByRole('button', { name: /login/i }));
    await waitFor(() =>
      expect(navigateMock).toHaveBeenCalledWith('/employee')
    );
  });

  it('calls login context function when submitting form', async () => {
    render(<LoginPage />);
    await userEvent.type(screen.getByLabelText(/email/i), 'manager@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'Manager@1234');
    await userEvent.click(screen.getByRole('button', { name: /login/i }));

    await waitFor(() => expect(loginFn).toHaveBeenCalledWith('faketoken'));
  });
});
