import { configureStore } from '@reduxjs/toolkit';
import resourceReducer from '../../src/redux/resourceSlice';
import store from '../../src/redux/store';

describe('Redux Store', () => {
  describe('Store Configuration', () => {
    it('should have the correct initial state structure', () => {
      const state = store.getState();
      
      expect(state).toHaveProperty('resource');
      expect(state.resource).toHaveProperty('resources');
      expect(state.resource).toHaveProperty('globalStore');
      expect(state.resource).toHaveProperty('loading');
      expect(state.resource).toHaveProperty('error');
    });

    it('should have initial state values', () => {
      const state = store.getState();
      
      expect(state.resource.resources).toEqual({});
      expect(state.resource.globalStore).toEqual({});
      expect(state.resource.loading).toBe(false);
      expect(state.resource.error).toBe(null);
    });

    it('should be able to create a new store instance', () => {
      const newStore = configureStore({
        reducer: {
          resource: resourceReducer
        }
      });

      expect(newStore).toBeDefined();
      expect(newStore.getState()).toEqual(store.getState());
    });

    it('should dispatch actions correctly', () => {
      const testAction = { type: 'test/action', payload: 'test' };
      
      expect(() => {
        store.dispatch(testAction);
      }).not.toThrow();
    });

    it('should subscribe to store changes', () => {
      const listener = jest.fn();
      const unsubscribe = store.subscribe(listener);
      
      store.dispatch({ type: 'test/action' });
      
      expect(listener).toHaveBeenCalled();
      unsubscribe();
    });
  });

  describe('Store Integration', () => {
    it('should maintain state consistency across actions', () => {
      const initialState = store.getState();
      
      // Dispatch a test action
      store.dispatch({ type: 'test/maintain-state' });
      
      const newState = store.getState();
      
      // State structure should remain consistent
      expect(newState.resource).toHaveProperty('resources');
      expect(newState.resource).toHaveProperty('globalStore');
      expect(newState.resource).toHaveProperty('loading');
      expect(newState.resource).toHaveProperty('error');
    });

    it('should handle multiple reducers if added', () => {
      // Test that the store can handle additional reducers
      const testStore = configureStore({
        reducer: {
          resource: resourceReducer,
          test: (state = { value: 'test' }) => state
        }
      });

      const state = testStore.getState();
      expect(state).toHaveProperty('resource');
      expect(state).toHaveProperty('test');
      expect(state.test.value).toBe('test');
    });
  });
});