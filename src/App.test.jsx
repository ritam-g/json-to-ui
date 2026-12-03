import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App.jsx';

describe('App', () => {
  it('renders the application heading and empty preview state', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /json to ui/i })).toBeInTheDocument();
    expect(screen.getByText(/preview will appear here/i)).toBeInTheDocument();
  });

  it('loads the example JSON and renders the shrimp-pond UI', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /load example/i }));

    expect(
      screen.getByText(
        /^Lower high pH by adding acid, increasing water exchange/i,
        { selector: 'p' }
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Expert Review' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pond Analysis' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show pH trend' })).toBeInTheDocument();
  });

  it('clears the input and returns to empty state', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /load example/i }));
    fireEvent.click(screen.getByRole('button', { name: /clear/i }));

    expect(screen.getByText(/preview will appear here/i)).toBeInTheDocument();
  });

  it('shows tabs when multiple JSON objects are pasted', async () => {
    render(<App />);
    const textarea = screen.getByLabelText(/json input/i);
    fireEvent.change(textarea, {
      target: {
        value: '{"message":"First response","ui":[]} {"message":"Second response","ui":[]}',
      },
    });

    await waitFor(() => {
      expect(screen.getByRole('tab', { name: 'Response 1' })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: 'Response 2' })).toBeInTheDocument();
    });

    expect(screen.getByText('First response')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Response 2' }));
    expect(screen.getByText('Second response')).toBeInTheDocument();
  });

  it('shows a plain-language error on invalid JSON without crashing', async () => {
    render(<App />);
    const textarea = screen.getByLabelText(/json input/i);
    fireEvent.change(textarea, {
      target: { value: '{\n  "message": "broken"\n  "ui": []\n}' },
    });

    await waitFor(() => {
      expect(screen.getByText(/unable to display this json/i)).toBeInTheDocument();
    });
  });

  it('hides Data panel when empty and shows Data & Additional Details when present', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /load example/i }));
    expect(screen.queryByRole('button', { name: /^data/i })).not.toBeInTheDocument();

    const textarea = screen.getByLabelText(/json input/i);
    fireEvent.change(textarea, {
      target: {
        value: JSON.stringify({
          message: 'Pond 1 needs attention',
          ui: [],
          data: { pond_name: 'Pond 1', dissolvedOxygen: 3.8 },
          row_count_verified: true,
        }),
      },
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /data/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Additional Details' })).toBeInTheDocument();
    });

    expect(screen.getByText(/Row Count Verified:/)).toBeInTheDocument();
    expect(screen.getByText('Yes')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /data/i }));
    expect(screen.getByText(/Pond Name:/)).toBeInTheDocument();
    expect(screen.getByText('3.8')).toBeInTheDocument();
  });
});
