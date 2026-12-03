import { render, screen } from '@testing-library/react';
import DynamicRenderer from './DynamicRenderer.jsx';
import { registerComponent } from './registry.js';

describe('DynamicRenderer', () => {
  it('renders unknown component types using GenericView with formatted keys and values', () => {
    render(
      <DynamicRenderer
        node={{
          type: 'unknown_widget',
          pond_name: 'Pond 1',
          is_active: true,
          remarks: null,
          issues: ['Low oxygen', 'High ammonia'],
          feed: { type: 'Pellet', quantity: 25 },
          readings: [{ day: 1, ph: 7.8 }],
        }}
      />
    );

    expect(screen.getByText(/Pond Name:/)).toBeInTheDocument();
    expect(screen.getByText('Pond 1')).toBeInTheDocument();
    expect(screen.getByText(/Is Active:/)).toBeInTheDocument();
    expect(screen.getByText('Yes')).toBeInTheDocument();
    expect(screen.getByText(/Remarks:/)).toBeInTheDocument();
    expect(screen.getByText('Not available')).toBeInTheDocument();
    expect(screen.getByText('Low oxygen')).toBeInTheDocument();
    expect(screen.getByText('Pellet')).toBeInTheDocument();
    expect(screen.getByText('7.8')).toBeInTheDocument();
  });

  it('isolates component errors with ErrorBoundary', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function BrokenWidget() {
      throw new Error('Boom');
    }
    registerComponent('broken_test_widget', BrokenWidget);

    render(
      <div>
        <DynamicRenderer node={{ type: 'broken_test_widget' }} />
        <p>Still alive</p>
      </div>
    );

    expect(screen.getByRole('alert')).toHaveTextContent(/Boom/);
    expect(screen.getByText('Still alive')).toBeInTheDocument();
    spy.mockRestore();
  });
});
