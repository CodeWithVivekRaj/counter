import { useAppStore } from '../useAppStore';

const INITIAL = {
  pressCount: 0,
  items:      [],
  loading:    false,
  error:      null,
  isDark:     true,
};

beforeEach(() => useAppStore.setState(INITIAL));

describe('useAppStore — actions', () => {
  it('has correct initial state', () => {
    const state = useAppStore.getState();
    expect(state.pressCount).toBe(0);
    expect(state.items).toEqual([]);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.isDark).toBe(true);
  });

  it('increments pressCount by 1 each call', () => {
    const { incrementPressCount } = useAppStore.getState();
    incrementPressCount();
    incrementPressCount();
    expect(useAppStore.getState().pressCount).toBe(2);
  });

  it('replaces items on setItems', () => {
    const items = [{ id: 1, title: 'First' }, { id: 2, title: 'Second' }];
    useAppStore.getState().setItems(items);
    expect(useAppStore.getState().items).toEqual(items);
  });

  it('sets loading flag', () => {
    useAppStore.getState().setLoading(true);
    expect(useAppStore.getState().loading).toBe(true);
    useAppStore.getState().setLoading(false);
    expect(useAppStore.getState().loading).toBe(false);
  });

  it('sets and clears error', () => {
    useAppStore.getState().setError('Something went wrong');
    expect(useAppStore.getState().error).toBe('Something went wrong');
    useAppStore.getState().setError(null);
    expect(useAppStore.getState().error).toBeNull();
  });

  it('toggles isDark back and forth', () => {
    useAppStore.getState().toggleTheme();
    expect(useAppStore.getState().isDark).toBe(false);
    useAppStore.getState().toggleTheme();
    expect(useAppStore.getState().isDark).toBe(true);
  });
});
