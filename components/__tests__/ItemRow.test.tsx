import { render, screen } from '@testing-library/react-native';
import { ItemRow } from '../ItemRow';

jest.mock('../../hooks/useTheme', () => ({
  useTheme: () => ({ TEXT_PRIMARY: '#eaeaf2', TEXT_SECONDARY: '#8a8fa8' }),
}));

describe('ItemRow', () => {
  it('renders the item title', () => {
    render(<ItemRow item={{ id: 1, title: 'Buy groceries' }} />);
    expect(screen.getByText('Buy groceries')).toBeTruthy();
  });

  it('pads single-digit id with a leading zero', () => {
    render(<ItemRow item={{ id: 5, title: 'Task' }} />);
    expect(screen.getByText('05')).toBeTruthy();
  });

  it('does not pad double-digit id', () => {
    render(<ItemRow item={{ id: 12, title: 'Task' }} />);
    expect(screen.getByText('12')).toBeTruthy();
  });
});
