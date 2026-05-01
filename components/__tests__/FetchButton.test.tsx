import { fireEvent, render, screen } from '@testing-library/react-native';
import { FetchButton } from '../FetchButton';

jest.mock('../../hooks/useTheme', () => ({
  useTheme: () => ({ ACCENT: '#e44dab' }),
}));

describe('FetchButton', () => {
  it('renders label when not loading', () => {
    render(<FetchButton onPress={() => {}} loading={false} />);
    expect(screen.getByText('Fetch Data')).toBeTruthy();
  });

  it('hides label and shows spinner when loading', () => {
    render(<FetchButton onPress={() => {}} loading={true} />);
    expect(screen.queryByText('Fetch Data')).toBeNull();
  });

  it('calls onPress when tapped', () => {
    const onPress = jest.fn();
    render(<FetchButton onPress={onPress} loading={false} />);
    fireEvent.press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled (loading)', () => {
    const onPress = jest.fn();
    render(<FetchButton onPress={onPress} loading={true} />);
    fireEvent.press(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
