import { fireEvent, render, screen } from '@testing-library/react';
import DynamicRenderer from '../renderer/DynamicRenderer.jsx';
import { registerAllComponents } from './registerComponents.js';

describe('Rich components (list, alert, table, chips)', () => {
  beforeEach(() => {
    registerAllComponents();
  });

  it('renders bullet and numbered lists', () => {
    render(
      <div>
        <DynamicRenderer
          node={{
            type: 'list',
            title: 'Actions',
            style: 'bullet',
            items: ['Run aerators', 'Reduce feed'],
          }}
        />
        <DynamicRenderer
          node={{
            type: 'list',
            style: 'numbered',
            items: ['Step one', 'Step two'],
          }}
        />
      </div>
    );

    expect(screen.getByText('Actions')).toBeInTheDocument();
    expect(screen.getByText('Run aerators')).toBeInTheDocument();
    expect(screen.getByText('Step two')).toBeInTheDocument();
  });

  it('renders alert callout with message', () => {
    render(
      <DynamicRenderer
        node={{
          type: 'alert',
          severity: 'warning',
          message: 'Dissolved oxygen is low.',
        }}
      />
    );

    expect(screen.getByRole('status')).toHaveTextContent('Dissolved oxygen is low.');
  });

  it('renders table headers and rows', () => {
    render(
      <DynamicRenderer
        node={{
          type: 'table',
          headers: ['Index', 'Value'],
          rows: [
            ['pH', '7.8'],
            ['DO', null],
          ],
        }}
      />
    );

    expect(screen.getByRole('columnheader', { name: 'Index' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '7.8' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Not available' })).toBeInTheDocument();
  });

  it('renders chips and shows "You asked: <item>" on click', () => {
    render(
      <DynamicRenderer
        node={{
          type: 'chips',
          items: ['Show pH trend', 'Compare ponds'],
        }}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Show pH trend' }));
    expect(screen.getByText('You asked: Show pH trend')).toBeInTheDocument();
  });
});
