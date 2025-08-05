import { render, screen, fireEvent } from '@testing-library/react';
import ScheduleForm from '../components/schedules/ScheduleForm';
import { BrowserRouter } from 'react-router-dom';

describe('ScheduleForm', () => {
  const mockEmployees = [
    { id: 'emp1', name: 'John Doe' },
    { id: 'emp2', name: 'Jane Smith' },
  ];

  const defaultForm = {
    userId: '',
    isMondayOnSite: false,
    isTuesdayOnSite: false,
    isWednesdayOnSite: false,
    isThursdayOnSite: false,
    isFridayOnSite: false,
    notes: '',
    isArchived: false,
  };

  const renderForm = (form = defaultForm, isEdit = false, onSubmit = jest.fn()) => {
    render(
      <BrowserRouter>
        <ScheduleForm
          form={form}
          setForm={() => {}}
          employees={mockEmployees}
          handleChange={e => {
            // simulate handleChange behavior for testing purposes
            const { name, value, type, checked } = e.target;
            form[name] = type === 'checkbox' ? checked : value;
          }}
          handleSubmit={onSubmit}
          isEdit={isEdit}
        />
      </BrowserRouter>
    );
  };

  it('renders create schedule form correctly', () => {
    renderForm();
    expect(screen.getByText('Create Schedule')).toBeInTheDocument();
    expect(screen.getByLabelText('Select Employee')).toBeInTheDocument();
    expect(screen.getByText('Monday')).toBeInTheDocument();
    expect(screen.queryByLabelText('Archive Schedule')).not.toBeInTheDocument();
  });

  it('renders edit mode with archive checkbox', () => {
    renderForm({ ...defaultForm, userId: 'emp1' }, true);
    expect(screen.getByText('Edit Schedule')).toBeInTheDocument();
    expect(screen.getByLabelText('Archive Schedule')).toBeInTheDocument();
  });

  it('selects employee and enters notes', () => {
    const handleSubmit = jest.fn();
    renderForm(defaultForm, false, handleSubmit);

    fireEvent.change(screen.getByLabelText('Select Employee'), { target: { value: 'emp2' } });
    fireEvent.change(screen.getByPlaceholderText(/Enter any additional notes/i), {
      target: { value: 'Weekly onsite' },
    });

    fireEvent.click(screen.getByText('Create Schedule'));
    expect(handleSubmit).toHaveBeenCalled();
  });

  it('checks weekdays and toggles archive in edit mode', () => {
    const form = { ...defaultForm, userId: 'emp1', isArchived: false };
    renderForm(form, true);

    const mondayCheckbox = screen.getByLabelText('Monday');
    fireEvent.click(mondayCheckbox);
    expect(mondayCheckbox.checked).toBe(true);

    const archiveCheckbox = screen.getByLabelText('Archive Schedule');
    fireEvent.click(archiveCheckbox);
    expect(archiveCheckbox.checked).toBe(true);
  });
});
