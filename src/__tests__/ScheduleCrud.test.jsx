import { vi } from 'vitest';

let navigateMock = vi.fn();
let useParamsMock = () => ({ id: '0' }); 

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => navigateMock,
    useParams: () => useParamsMock(),
    Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>
  };
});

const mockUsers = [
  { id: 'u1', name: 'Alice', role: 'Employee' },
  { id: 'u2', name: 'Bob', role: 'Employee' }
];

let nextScheduleId = 1;
let schedulesData = [
  {
    scheduleId: 0,
    userId: 'u1',
    isMondayOnSite: true,
    isTuesdayOnSite: true,
    isWednesdayOnSite: true,
    isThursdayOnSite: true,
    isFridayOnSite: true,
    notes: 'Test schedule',
    isArchived: false,
    createdAt: '2025-08-05T04:31:52.922Z',
    updatedAt: '2025-08-05T04:31:52.922Z'
  }
];

// Correct mock path for your project structure!
vi.mock('../api/axios', () => ({
  default: {
    get: vi.fn(async (url) => {
      if (url.toLowerCase().includes('/users')) {
        return { data: mockUsers };
      }
      if (url === '/schedules') {
        return { data: schedulesData };
      }
      if (url.startsWith('/schedules/')) {
        const id = parseInt(url.split('/').pop(), 10);
        return { data: schedulesData.find(s => s.scheduleId === id) };
      }
      return { data: [] };
    }),
    post: vi.fn(async (url, body) => {
      if (url === '/schedules') {
        const newSchedule = {
          scheduleId: nextScheduleId++,
          userId: body.userId,
          isMondayOnSite: body.isMondayOnSite ?? false,
          isTuesdayOnSite: body.isTuesdayOnSite ?? false,
          isWednesdayOnSite: body.isWednesdayOnSite ?? false,
          isThursdayOnSite: body.isThursdayOnSite ?? false,
          isFridayOnSite: body.isFridayOnSite ?? false,
          notes: body.notes ?? '',
          isArchived: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        schedulesData.push(newSchedule);
        return { data: newSchedule };
      }
      throw new Error('Unknown POST');
    }),
    put: vi.fn(async (url, body) => {
      if (url.startsWith('/schedules/')) {
        const id = parseInt(url.split('/').pop(), 10);
        const idx = schedulesData.findIndex(s => s.scheduleId === id);
        if (idx >= 0) {
          schedulesData[idx] = {
            ...schedulesData[idx],
            ...body,
            updatedAt: new Date().toISOString(),
          };
          return { data: schedulesData[idx] };
        }
      }
      throw new Error('Unknown PUT');
    }),
    delete: vi.fn(async (url) => {
      if (url.startsWith('/schedules/')) {
        const id = parseInt(url.split('/').pop(), 10);
        schedulesData = schedulesData.filter(s => s.scheduleId !== id);
        return {};
      }
      throw new Error('Unknown DELETE');
    }),
  }
}));

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ScheduleForm from '../components/schedules/ScheduleForm';
import ScheduleList from '../components/schedules/ScheduleList';

describe('Manager schedule CRUD - API shape', () => {
  beforeEach(() => {
    window.localStorage.setItem('token', 'faketoken');
    window.localStorage.setItem('userId', 'm1');
    window.localStorage.setItem('userRole', 'Manager');
    window.localStorage.setItem('userName', 'Manager');
    schedulesData = [
      {
        scheduleId: 0,
        userId: 'u1',
        isMondayOnSite: true,
        isTuesdayOnSite: true,
        isWednesdayOnSite: true,
        isThursdayOnSite: true,
        isFridayOnSite: true,
        notes: 'Test schedule',
        isArchived: false,
        createdAt: '2025-08-05T04:31:52.922Z',
        updatedAt: '2025-08-05T04:31:52.922Z'
      }
    ];
    nextScheduleId = 1;
    useParamsMock = () => ({});
    vi.clearAllMocks();
    navigateMock.mockClear();
  });

  it('creates a schedule after login', async () => {
    render(<ScheduleForm />);
    expect(await screen.findByRole('option', { name: 'Alice' })).toBeInTheDocument();

    userEvent.selectOptions(screen.getByRole('combobox'), 'u2');
    userEvent.click(screen.getByLabelText('Monday'));
    userEvent.click(screen.getByLabelText('Wednesday'));
    userEvent.type(screen.getByPlaceholderText('Enter any additional notes...'), 'schedule for Bob');
    userEvent.click(screen.getByRole('button', { name: /Create Schedule/i }));

    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/schedules'));

    render(<ScheduleList />);
    await waitFor(() => {
    expect(screen.getByText('Bob', { selector: 'td' })).toBeInTheDocument();
      expect(screen.getByText(/schedule for Bob/)).toBeInTheDocument();
    });
  });

  it('shows and filters schedules', async () => {
    render(<ScheduleList />);
    expect(await screen.findByText('Alice')).toBeInTheDocument();
    expect(screen.getByText(/Test schedule/)).toBeInTheDocument();

    const search = screen.getByPlaceholderText(/search by employee name/i);
    await userEvent.type(search, 'ali');
    expect(await screen.findByText('Alice')).toBeInTheDocument();
    expect(screen.queryByText('Bob')).not.toBeInTheDocument();
  });

  it('edits an existing schedule', async () => {
    useParamsMock = () => ({ id: 0 });
    render(<ScheduleForm />);
    expect(await screen.findByRole('option', { name: 'Alice' })).toBeInTheDocument();

    const notesInput = screen.getByPlaceholderText('Enter any additional notes...');
    await userEvent.clear(notesInput);
    await userEvent.type(notesInput, 'Manager update');
    userEvent.click(screen.getByLabelText('Tuesday'));
    userEvent.click(screen.getByRole('button', { name: /Update Schedule/i }));

    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/schedules'));
    render(<ScheduleList />);
    await waitFor(() => {
      expect(screen.getByText('Alice')).toBeInTheDocument();
      expect(screen.getByText(/Manager update/)).toBeInTheDocument();
    });
  });

  it('deletes a schedule', async () => {
    render(<ScheduleList />);
    expect(await screen.findByText('Alice')).toBeInTheDocument();

    window.confirm = () => true;
    await userEvent.click(screen.getAllByRole('button', { name: /Delete/i })[0]);
    await waitFor(() =>
      expect(screen.queryByText('Test schedule')).not.toBeInTheDocument()
    );
  });
});
