import { act, renderHook } from '@testing-library/react-native';
import { useAppStore } from '../../store/useAppStore';
import { useFetchItems } from '../useFetchItems';

const INITIAL = { pressCount: 0, items: [], loading: false, error: null };

beforeEach(() => {
  useAppStore.setState(INITIAL);
  global.fetch = jest.fn();
});

afterEach(() => jest.resetAllMocks());

describe('useFetchItems', () => {
  it('increments pressCount and populates items on success', async () => {
    const mockItems = [{ id: 1, title: 'Test item' }];
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok:   true,
      json: async () => mockItems,
    });

    const { result } = renderHook(() => useFetchItems());
    await act(async () => { await result.current(); });

    const state = useAppStore.getState();
    expect(state.pressCount).toBe(1);
    expect(state.items).toEqual(mockItems);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('sets error on non-OK HTTP response', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false, status: 500 });

    const { result } = renderHook(() => useFetchItems());
    await act(async () => { await result.current(); });

    const state = useAppStore.getState();
    expect(state.error).toBe('HTTP 500');
    expect(state.loading).toBe(false);
  });

  it('sets error on network failure', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useFetchItems());
    await act(async () => { await result.current(); });

    expect(useAppStore.getState().error).toBe('Network error');
  });

  it('ignores AbortError — does not set error state', async () => {
    const abortError = new Error('Aborted');
    abortError.name  = 'AbortError';
    (global.fetch as jest.Mock).mockRejectedValueOnce(abortError);

    const { result } = renderHook(() => useFetchItems());
    await act(async () => { await result.current(); });

    expect(useAppStore.getState().error).toBeNull();
  });

  it('clears previous error before a new fetch', async () => {
    useAppStore.setState({ error: 'Old error' });
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok:   true,
      json: async () => [],
    });

    const { result } = renderHook(() => useFetchItems());
    await act(async () => { await result.current(); });

    expect(useAppStore.getState().error).toBeNull();
  });
});
