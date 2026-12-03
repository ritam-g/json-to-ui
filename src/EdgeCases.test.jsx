import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App.jsx';
import DynamicRenderer from './renderer/DynamicRenderer.jsx';
import { registerComponent } from './renderer/registry.js';
import { registerAllComponents } from './components/registerComponents.js';

describe('Edge cases', () => {
  beforeEach(() => {
    registerAllComponents();
  });

  it('handles invalid JSON with line and column without crashing', async () => {
    render(<App />);
    const textarea = screen.getByLabelText(/json input/i);
    fireEvent.change(textarea, {
      target: {
        value: '{\n  "message": "ok",\n  "ui": [\n    { "type": "text" \n  ]\n}',
      },
    });

    await waitFor(() => {
      expect(screen.getByText(/unable to display this json/i)).toBeInTheDocument();
    });
    expect(screen.getAllByText(/line \d+, column \d+/i).length).toBeGreaterThanOrEqual(1);
  });

  it('renders unknown component types with nested objects, arrays, booleans, and empty values', () => {
    render(
      <DynamicRenderer
        node={{
          type: 'water_sensor_card',
          sensor_id: 'S-12',
          isOnline: false,
          lastNote: '',
          tags: ['salinity', 'temp'],
          calibration: { offset: 0.05, verified: true },
          history: [{ date: '2026-10-13', ph: 8.34 }],
        }}
      />
    );

    expect(screen.getByText(/Sensor Id:/)).toBeInTheDocument();
    expect(screen.getByText('S-12')).toBeInTheDocument();
    expect(screen.getByText(/Is Online:/)).toBeInTheDocument();
    expect(screen.getByText('No')).toBeInTheDocument();
    expect(screen.getByText(/Last Note:/)).toBeInTheDocument();
    expect(screen.getByText('Not available')).toBeInTheDocument();
    expect(screen.getByText('salinity')).toBeInTheDocument();
    expect(screen.getByText('0.05')).toBeInTheDocument();
    expect(screen.getByText('8.34')).toBeInTheDocument();
  });

  it('handles missing keys and empty values gracefully without crashing', () => {
    render(
      <DynamicRenderer
        node={[
          { type: 'section', components: [{ type: 'field', label: 'Status' }] },
          { type: 'card', content: [{ type: 'list', items: ['One'] }] },
          { type: 'alert', severity: 'info' },
          { type: 'text' },
        ]}
      />
    );

    expect(screen.getByText(/Status:/)).toBeInTheDocument();
    expect(screen.getByText('Not available')).toBeInTheDocument();
    expect(screen.getByText('One')).toBeInTheDocument();
  });

  it('handles multiple fenced/commented objects and chip clicks in the full app', async () => {
    render(<App />);
    const textarea = screen.getByLabelText(/json input/i);
    fireEvent.change(textarea, {
      target: {
        value: `
          Here are two responses:
          \`\`\`json
          {
            // First response
            "message": "Pond 1 summary",
            "ui": [
              { "type": "chips", "items": ["Check oxygen", "Show feed log"] },
            ],
          }
          \`\`\`
          {
            "message": "Pond 2 summary",
            "ui": [],
          }
        `,
      },
    });

    await waitFor(() => {
      expect(screen.getByRole('tab', { name: 'Response 1' })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: 'Response 2' })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Show feed log' }));
    expect(screen.getByText('You asked: Show feed log')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Response 2' }));
    expect(screen.getByText('Pond 2 summary')).toBeInTheDocument();
  });

  it('isolates a throwing component via ErrorBoundary while keeping siblings visible', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function ExplodingComponent() {
      throw new Error('Unexpected widget failure');
    }
    registerComponent('exploding_widget', ExplodingComponent);

    render(
      <DynamicRenderer
        node={{
          type: 'section',
          title: 'Mixed Section',
          components: [
            { type: 'exploding_widget' },
            { type: 'text', title: 'Healthy Block', content: 'Still renders fine.' },
          ],
        }}
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent(/Unexpected widget failure/);
    expect(screen.getByText('Healthy Block')).toBeInTheDocument();
    expect(screen.getByText('Still renders fine.')).toBeInTheDocument();
    spy.mockRestore();
  });
});
