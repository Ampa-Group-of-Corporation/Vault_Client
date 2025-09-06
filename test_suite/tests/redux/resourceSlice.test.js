import { configureStore } from '@reduxjs/toolkit';
import resourceReducer, {
  fetchDynamicResource,
  createDynamicResource,
  updateDynamicResource,
  deleteDynamicResource,
  setResource,
  storeFetchedData,
  getResourceCode
} from '../../src/redux/resourceSlice';
import { mockApiResponses, mockAxiosInstance } from '../mocks/apiMock';
import { mockEmployees } from '../fixtures/testData';

// Mock the instance module
jest.mock('../../src/utills/instance', () => ({
  instance: mockAxiosInstance
}));

// Mock Helpers
jest.mock('../../src/utills/Helpers', () => ({
  default: {
    notifySuccess: jest.fn(),
    notifyError: jest.fn()
  }
}));

describe('Resource Slice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        resource: resourceReducer
      }
    });
    jest.clearAllMocks();
  });

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      const state = store.getState().resource;
      
      expect(state).toEqual({
        resources: {},
        globalStore: {},
        loading: false,
        error: null
      });
    });
  });

  describe('Synchronous Actions', () => {
    describe('setResource', () => {
      it('should add resources to existing resource type', () => {
        const resourceType = 'employees';
        const data = mockEmployees;

        store.dispatch(setResource({ resourceType, data }));
        
        const state = store.getState().resource;
        expect(state.resources[resourceType]).toEqual(data);
      });

      it('should create new resource type if it does not exist', () => {
        const resourceType = 'newResource';
        const data = [{ id: 1, name: 'test' }];

        store.dispatch(setResource({ resourceType, data }));
        
        const state = store.getState().resource;
        expect(state.resources[resourceType]).toEqual(data);
      });

      it('should append to existing resources', () => {
        const resourceType = 'employees';
        const initialData = [mockEmployees[0]];
        const newData = [mockEmployees[1]];

        // Set initial data
        store.dispatch(setResource({ resourceType, data: initialData }));
        
        // Add new data
        store.dispatch(setResource({ resourceType, data: newData }));
        
        const state = store.getState().resource;
        expect(state.resources[resourceType]).toEqual([...initialData, ...newData]);
      });
    });

    describe('storeFetchedData', () => {
      it('should store data in globalStore', () => {
        const key = 'testKey';
        const data = { test: 'data' };

        store.dispatch(storeFetchedData({ key, data }));
        
        const state = store.getState().resource;
        expect(state.globalStore[key]).toEqual(data);
      });

      it('should overwrite existing data in globalStore', () => {
        const key = 'testKey';
        const initialData = { test: 'initial' };
        const newData = { test: 'updated' };

        store.dispatch(storeFetchedData({ key, data: initialData }));
        store.dispatch(storeFetchedData({ key, data: newData }));
        
        const state = store.getState().resource;
        expect(state.globalStore[key]).toEqual(newData);
      });
    });
  });

  describe('Async Actions', () => {
    describe('fetchDynamicResource', () => {
      it('should handle successful fetch', async () => {
        const resourceType = 'employees';
        const responseData = mockEmployees;
        mockAxiosInstance.get.mockResolvedValue({ data: responseData });

        await store.dispatch(fetchDynamicResource({ 
          resourceType, 
          params: {}, 
          order: [] 
        }));

        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(null);
        expect(state.resources[resourceType]).toEqual(responseData);
        expect(state.globalStore[resourceType]).toEqual(responseData);
      });

      it('should handle fetch with query parameters', async () => {
        const resourceType = 'employees';
        const params = { department: 'IT', status: 'Active' };
        const responseData = mockEmployees.filter(emp => emp.department === 'IT');
        
        mockAxiosInstance.get.mockResolvedValue({ data: responseData });

        await store.dispatch(fetchDynamicResource({ 
          resourceType, 
          params, 
          order: ['department', 'status'] 
        }));

        expect(mockAxiosInstance.get).toHaveBeenCalledWith(
          'employees?department=IT&status=Active'
        );
        
        const state = store.getState().resource;
        expect(state.resources[resourceType]).toEqual(responseData);
      });

      it('should handle fetch failure', async () => {
        const resourceType = 'employees';
        const errorMessage = 'Network error';
        mockAxiosInstance.get.mockRejectedValue(new Error(errorMessage));

        await store.dispatch(fetchDynamicResource({ 
          resourceType, 
          params: {}, 
          order: [] 
        }));

        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(errorMessage);
      });

      it('should set loading state during fetch', async () => {
        const resourceType = 'employees';
        let resolvePromise;
        const promise = new Promise((resolve) => {
          resolvePromise = resolve;
        });
        
        mockAxiosInstance.get.mockReturnValue(promise);

        const fetchPromise = store.dispatch(fetchDynamicResource({ 
          resourceType, 
          params: {}, 
          order: [] 
        }));

        // Check loading state is true during fetch
        expect(store.getState().resource.loading).toBe(true);

        // Resolve the promise
        resolvePromise({ data: mockEmployees });
        await fetchPromise;

        // Check loading state is false after fetch
        expect(store.getState().resource.loading).toBe(false);
      });
    });

    describe('createDynamicResource', () => {
      it('should handle successful create', async () => {
        const resourceType = 'employees';
        const newEmployee = mockEmployees[0];
        const responseData = { ...newEmployee, _id: 'new-id' };
        
        mockAxiosInstance.post.mockResolvedValue({ data: responseData });

        await store.dispatch(createDynamicResource({ 
          resourceType, 
          data: newEmployee,
          params: {},
          headers: {},
          order: []
        }));

        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(null);
        expect(state.resources[resourceType]).toContainEqual({ data: responseData });
      });

      it('should handle create failure', async () => {
        const resourceType = 'employees';
        const newEmployee = mockEmployees[0];
        const errorResponse = {
          response: {
            data: { message: 'Validation failed' }
          }
        };
        
        mockAxiosInstance.post.mockRejectedValue(errorResponse);

        await store.dispatch(createDynamicResource({ 
          resourceType, 
          data: newEmployee,
          params: {},
          headers: {},
          order: []
        }));

        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBeTruthy();
      });
    });

    describe('updateDynamicResource', () => {
      it('should handle successful update', async () => {
        const resourceType = 'employees';
        const updatedEmployee = { ...mockEmployees[0], full_name: 'Updated Name' };
        
        // Set initial data
        store.dispatch(setResource({ 
          resourceType, 
          data: [mockEmployees[0]] 
        }));

        mockAxiosInstance.put.mockResolvedValue({ data: updatedEmployee });

        await store.dispatch(updateDynamicResource({ 
          resourceType, 
          data: updatedEmployee,
          params: {},
          headers: {},
          successMessage: 'Updated successfully',
          order: []
        }));

        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(null);
      });

      it('should handle update failure', async () => {
        const resourceType = 'employees';
        const updatedEmployee = mockEmployees[0];
        const errorMessage = 'Update failed';
        
        mockAxiosInstance.put.mockRejectedValue(new Error(errorMessage));

        await store.dispatch(updateDynamicResource({ 
          resourceType, 
          data: updatedEmployee,
          params: {},
          headers: {},
          order: []
        }));

        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(errorMessage);
      });
    });

    describe('deleteDynamicResource', () => {
      it('should handle successful delete', async () => {
        const resourceType = 'employees';
        const employeeToDelete = mockEmployees[0];
        
        // Set initial data
        store.dispatch(setResource({ 
          resourceType, 
          data: mockEmployees 
        }));

        mockAxiosInstance.delete.mockResolvedValue({ 
          data: { id: employeeToDelete._id } 
        });

        await store.dispatch(deleteDynamicResource({ 
          resourceType,
          params: { id: employeeToDelete._id },
          headers: {},
          successMessage: 'Deleted successfully',
          order: []
        }));

        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(null);
      });

      it('should handle delete failure', async () => {
        const resourceType = 'employees';
        const errorMessage = 'Delete failed';
        
        mockAxiosInstance.delete.mockRejectedValue(new Error(errorMessage));

        await store.dispatch(deleteDynamicResource({ 
          resourceType,
          params: { id: '1' },
          headers: {},
          order: []
        }));

        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(errorMessage);
      });
    });
  });

  describe('Selectors', () => {
    describe('getResourceCode', () => {
      it('should return correct resource data', () => {
        const resourceType = 'employees';
        const data = mockEmployees;
        
        store.dispatch(setResource({ resourceType, data }));
        
        const state = store.getState();
        const result = getResourceCode(state, resourceType);
        
        expect(result).toEqual(data);
      });

      it('should return undefined for non-existent resource', () => {
        const state = store.getState();
        const result = getResourceCode(state, 'nonexistent');
        
        expect(result).toBeUndefined();
      });
    });
  });

  describe('Query Parameter Building', () => {
    it('should build query parameters correctly', async () => {
      const resourceType = 'employees';
      const params = {
        department: 'IT',
        status: 'Active',
        page: 1,
        limit: 10
      };
      const order = ['department', 'status'];
      
      mockAxiosInstance.get.mockResolvedValue({ data: [] });

      await store.dispatch(fetchDynamicResource({ 
        resourceType, 
        params, 
        order 
      }));

      const expectedUrl = 'employees?department=IT&status=Active&page=1&limit=10';
      expect(mockAxiosInstance.get).toHaveBeenCalledWith(expectedUrl);
    });

    it('should filter out null and undefined parameters', async () => {
      const resourceType = 'employees';
      const params = {
        department: 'IT',
        status: null,
        page: undefined,
        limit: 10
      };
      
      mockAxiosInstance.get.mockResolvedValue({ data: [] });

      await store.dispatch(fetchDynamicResource({ 
        resourceType, 
        params, 
        order: [] 
      }));

      const expectedUrl = 'employees?department=IT&limit=10';
      expect(mockAxiosInstance.get).toHaveBeenCalledWith(expectedUrl);
    });

    it('should handle empty parameters', async () => {
      const resourceType = 'employees';
      
      mockAxiosInstance.get.mockResolvedValue({ data: [] });

      await store.dispatch(fetchDynamicResource({ 
        resourceType, 
        params: {}, 
        order: [] 
      }));

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(resourceType);
    });
  });
});