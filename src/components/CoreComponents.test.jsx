import { render, screen } from '@testing-library/react';
import DynamicRenderer from '../renderer/DynamicRenderer.jsx';
import { registerAllComponents } from './registerComponents.js';

describe('Core components (section, text, field, card)', () => {
  beforeEach(() => {
    registerAllComponents();
  });

  it('renders section, text, field, and card with status border', () => {
    render(
      <DynamicRenderer
        node={{
          type: 'section',
          title: 'Expert Review',
          components: [
            {
              type: 'card',
              title: 'Pond Analysis',
              layout: 'grid',
              columns: 2,
              status: 'warning',
              content: [
                { type: 'field', label: 'Classification', value: 'Concerning' },
                { type: 'text', title: 'Summary', content: 'pH is elevated.' },
              ],
            },
          ],
        }}
      />
    );

    expect(screen.getByRole('heading', { name: 'Expert Review' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pond Analysis' })).toBeInTheDocument();
    expect(screen.getByText(/Classification:/)).toBeInTheDocument();
    expect(screen.getByText('Concerning')).toBeInTheDocument();
    expect(screen.getByText('pH is elevated.')).toBeInTheDocument();
  });

  it('skips text block when both title and content are empty', () => {
    const { container } = render(
      <DynamicRenderer node={{ type: 'text', title: '', content: '' }} />
    );
    expect(container).toBeEmptyDOMElement();
  });
});
