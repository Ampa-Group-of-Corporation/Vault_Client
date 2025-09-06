import { configureStore } from '@reduxjs/toolkit';
import {
  fetchDynamicResource,
  createDynamicResource,
  updateDynamicResource,
  deleteDynamicResource
} from '../../src/redux/resourceSlice';
import resourceReducer from '../../src/redux/resourceSlice';
import { mockApiResponses, mockAxiosInstance } from '../mocks/apiMock';
import { mockEmployees } from '../fixtures/testData';

// Mock the instance module
jest.mock('../../src/utills/instance', () => ({
  instance: mockAxiosInstance
}));

// Mock Helpers
const mockHelpers = {
  notifySuccess: jest.fn(),
  notifyError: jest.fn()
};

jest.mock('../../src/utills/Helpers', () => ({
  default: mockHelpers
}));

describe('API Integration Tests', () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        resource: resourceReducer
      }
    });
    jest.clearAllMocks();
  });

  describe('Employee Management API', () => {
    describe('Fetch Operations', () => {
      it('should fetch employee list successfully', async () => {
        const responseData = mockEmployees;
        mockAxiosInstance.get.mockResolvedValue({ data: responseData });

        const result = await store.dispatch(fetchDynamicResource({
          resourceType: 'employees',
          params: {},
          order: []
        }));

        expect(result.type).toBe(fetchDynamicResource.fulfilled.type);
        expect(mockAxiosInstance.get).toHaveBeenCalledWith('employees');
        
        const state = store.getState().resource;
        expect(state.resources.employees).toEqual(responseData);
        expect(state.loading).toBe(false);
        expect(state.error).toBe(null);
      });

      it('should fetch employees with filters', async () => {
        const filteredEmployees = mockEmployees.filter(emp => emp.department === 'IT');
        mockAxiosInstance.get.mockResolvedValue({ data: filteredEmployees });

        await store.dispatch(fetchDynamicResource({
          resourceType: 'employees',
          params: { department: 'IT', status: 'Active' },
          order: ['department', 'status']
        }));

        expect(mockAxiosInstance.get).toHaveBeenCalledWith(
          'employees?department=IT&status=Active'
        );
        
        const state = store.getState().resource;
        expect(state.resources.employees).toEqual(filteredEmployees);
      });

      it('should handle fetch employee failure', async () => {
        const errorMessage = 'Network error';
        mockAxiosInstance.get.mockRejectedValue(new Error(errorMessage));

        const result = await store.dispatch(fetchDynamicResource({
          resourceType: 'employees',
          params: {},
          order: []
        }));

        expect(result.type).toBe(fetchDynamicResource.rejected.type);
        expect(result.payload).toBe(errorMessage);
        
        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(errorMessage);
      });

      it('should fetch with pagination parameters', async () => {
        mockAxiosInstance.get.mockResolvedValue({ data: mockEmployees.slice(0, 10) });

        await store.dispatch(fetchDynamicResource({
          resourceType: 'employees',
          params: { page: 1, limit: 10 },
          order: []
        }));

        expect(mockAxiosInstance.get).toHaveBeenCalledWith(
          'employees?page=1&limit=10'
        );
      });
    });

    describe('Create Operations', () => {
      it('should create new employee successfully', async () => {
        const newEmployee = {
          full_name: 'New Employee',
          email: 'new@example.com',
          department: 'IT',
          designation: 'Developer'
        };
        
        const createdEmployee = { ...newEmployee, _id: 'new-id' };
        mockAxiosInstance.post.mockResolvedValue({ 
          data: createdEmployee,
          message: 'Employee created successfully'
        });

        const result = await store.dispatch(createDynamicResource({
          resourceType: 'employees',
          data: newEmployee,
          params: {},
          headers: {},
          order: []
        }));

        expect(result.type).toBe(createDynamicResource.fulfilled.type);
        expect(mockAxiosInstance.post).toHaveBeenCalledWith('employees', newEmployee, {
          headers: {}
        });
        expect(mockHelpers.notifySuccess).toHaveBeenCalled();
        
        const state = store.getState().resource;
        expect(state.loading).toBe(false);
        expect(state.error).toBe(null);
      });

      it('should handle create employee validation failure', async () => {
        const invalidEmployee = { full_name: '' }; // Missing required fields
        const errorResponse = {
          response: {
            data: { message: 'Validation failed: full_name is required' }
          }
        };
        
        mockAxiosInstance.post.mockRejectedValue(errorResponse);

        const result = await store.dispatch(createDynamicResource({
          resourceType: 'employees',
          data: invalidEmployee,
          params: {},
          headers: {},
          order: []
        }));

        expect(result.type).toBe(createDynamicResource.rejected.type);
        expect(mockHelpers.notifyError).toHaveBeenCalledWith(
          'Validation failed: full_name is required'
        );
      });

      it('should create employee with custom headers', async () => {
        const newEmployee = mockEmployees[0];
        const customHeaders = { 'Authorization': 'Bearer token123' };
        
        mockAxiosInstance.post.mockResolvedValue({ data: newEmployee });

        await store.dispatch(createDynamicResource({
          resourceType: 'employees',
          data: newEmployee,
          params: {},
          headers: customHeaders,
          order: []
        }));

        expect(mockAxiosInstance.post).toHaveBeenCalledWith(
          'employees',
          newEmployee,
          { headers: customHeaders }
        );
      });
    });

    describe('Update Operations', () => {
      it('should update employee successfully', async () => {
        const updatedEmployee = {
          ...mockEmployees[0],
          full_name: 'Updated Name',
          department: 'HR'
        };
        
        mockAxiosInstance.put.mockResolvedValue({ data: updatedEmployee });

        const result = await store.dispatch(updateDynamicResource({
          resourceType: 'employees',
          data: updatedEmployee,
          params: { id: updatedEmployee._id },
          headers: {},
          successMessage: 'Employee updated successfully',
          order: []
        }));

        expect(result.type).toBe(updateDynamicResource.fulfilled.type);
        expect(mockAxiosInstance.put).toHaveBeenCalledWith(
          `employees?id=${updatedEmployee._id}`,
          updatedEmployee,
          { headers: {} }
        );
        expect(mockHelpers.notifySuccess).toHaveBeenCalledWith(
          'Employee updated successfully'
        );
      });

      it('should handle update employee failure', async () => {
        const updatedEmployee = mockEmployees[0];
        const errorMessage = 'Employee not found';
        
        mockAxiosInstance.put.mockRejectedValue(new Error(errorMessage));

        const result = await store.dispatch(updateDynamicResource({
          resourceType: 'employees',
          data: updatedEmployee,
          params: { id: updatedEmployee._id },
          headers: {},
          order: []
        }));

        expect(result.type).toBe(updateDynamicResource.rejected.type);
        expect(mockHelpers.notifyError).toHaveBeenCalledWith(
          'Failed to update resource'
        );
      });

      it('should update with partial data', async () => {
        const partialUpdate = { _id: '1', status: 'Inactive' };
        
        mockAxiosInstance.put.mockResolvedValue({ data: partialUpdate });

        await store.dispatch(updateDynamicResource({
          resourceType: 'employees',
          data: partialUpdate,
          params: { id: '1' },
          headers: {},
          order: []
        }));

        expect(mockAxiosInstance.put).toHaveBeenCalledWith(
          'employees?id=1',
          partialUpdate,
          { headers: {} }
        );
      });
    });

    describe('Delete Operations', () => {
      it('should delete employee successfully', async () => {
        const employeeId = '1';
        mockAxiosInstance.delete.mockResolvedValue({ 
          data: { id: employeeId, message: 'Employee deleted' }
        });

        const result = await store.dispatch(deleteDynamicResource({
          resourceType: 'employees',
          params: { id: employeeId },
          headers: {},
          successMessage: 'Employee deleted successfully',
          order: []
        }));

        expect(result.type).toBe(deleteDynamicResource.fulfilled.type);
        expect(mockAxiosInstance.delete).toHaveBeenCalledWith(
          'employees?id=1',
          undefined,
          { headers: {} }
        );
        expect(mockHelpers.notifySuccess).toHaveBeenCalledWith(
          'Employee deleted successfully'
        );
      });

      it('should handle delete employee failure', async () => {
        const employeeId = '999';
        const errorMessage = 'Employee not found';
        
        mockAxiosInstance.delete.mockRejectedValue(new Error(errorMessage));

        const result = await store.dispatch(deleteDynamicResource({
          resourceType: 'employees',
          params: { id: employeeId },
          headers: {},
          order: []
        }));

        expect(result.type).toBe(deleteDynamicResource.rejected.type);
        expect(mockHelpers.notifyError).toHaveBeenCalledWith(
          'Failed to delete resource'
        );
      });

      it('should delete with authorization header', async () => {
        const employeeId = '1';
        const authHeaders = { 'Authorization': 'Bearer token123' };
        
        mockAxiosInstance.delete.mockResolvedValue({ data: { id: employeeId } });

        await store.dispatch(deleteDynamicResource({
          resourceType: 'employees',
          params: { id: employeeId },
          headers: authHeaders,
          order: []
        }));

        expect(mockAxiosInstance.delete).toHaveBeenCalledWith(
          'employees?id=1',
          undefined,
          { headers: authHeaders }
        );
      });
    });
  });

  describe('Authentication API Integration', () => {
    it('should handle successful authentication workflow', async () => {
      const authData = {
        emp_id: 'EMP_MFC_123',
        pwd: 'password123'
      };
      
      const authResponse = mockApiResponses.authSuccess;
      mockAxiosInstance.post.mockResolvedValue(authResponse);

      const result = await store.dispatch(createDynamicResource({
        resourceType: 'auth_creditials',
        data: authData,
        params: {},
        headers: {},
        order: []
      }));

      expect(result.type).toBe(createDynamicResource.fulfilled.type);
      expect(mockAxiosInstance.post).toHaveBeenCalledWith(
        'auth_creditials',
        authData,
        { headers: {} }
      );
      expect(mockHelpers.notifySuccess).toHaveBeenCalled();
    });

    it('should handle authentication failure', async () => {
      const authData = {
        emp_id: 'EMP_MFC_123',
        pwd: 'wrongpassword'
      };
      
      const errorResponse = mockApiResponses.authFailure;
      mockAxiosInstance.post.mockRejectedValue(errorResponse);

      const result = await store.dispatch(createDynamicResource({
        resourceType: 'auth_creditials',
        data: authData,
        params: {},
        headers: {},
        order: []
      }));

      expect(result.type).toBe(createDynamicResource.rejected.type);
      expect(mockHelpers.notifyError).toHaveBeenCalledWith('Invalid credentials');
    });
  });

  describe('Chit Management API', () => {
    it('should fetch chit groups successfully', async () => {
      const chitGroups = [
        { _id: '1', chit_name: 'Monthly Chit 25L', status: 'Active' },
        { _id: '2', chit_name: 'Monthly Chit 50L', status: 'Pending' }
      ];
      
      mockAxiosInstance.get.mockResolvedValue({ data: chitGroups });

      await store.dispatch(fetchDynamicResource({
        resourceType: 'chit-groups',
        params: {},
        order: []
      }));

      expect(mockAxiosInstance.get).toHaveBeenCalledWith('chit-groups');
      
      const state = store.getState().resource;
      expect(state.resources['chit-groups']).toEqual(chitGroups);
    });

    it('should create new chit group', async () => {
      const newChit = {
        chit_name: 'New Chit Group',
        chit_value: 1000000,
        installments: 20
      };
      
      mockAxiosInstance.post.mockResolvedValue({ 
        data: { ...newChit, _id: 'new-chit-id' }
      });

      await store.dispatch(createDynamicResource({
        resourceType: 'chit-groups',
        data: newChit,
        params: {},
        headers: {},
        order: []
      }));

      expect(mockAxiosInstance.post).toHaveBeenCalledWith(
        'chit-groups',
        newChit,
        { headers: {} }
      );
    });
  });

  describe('Collection Management API', () => {
    it('should fetch due collections', async () => {
      const dueCollections = [
        { _id: '1', amount: 25000, due_date: '2024-01-15', status: 'Due' },
        { _id: '2', amount: 50000, due_date: '2024-01-20', status: 'Overdue' }
      ];
      
      mockAxiosInstance.get.mockResolvedValue({ data: dueCollections });

      await store.dispatch(fetchDynamicResource({
        resourceType: 'collections/dues',
        params: { status: 'Due' },
        order: []
      }));

      expect(mockAxiosInstance.get).toHaveBeenCalledWith('collections/dues?status=Due');
    });

    it('should update collection status', async () => {
      const collectionUpdate = {
        _id: '1',
        status: 'Paid',
        payment_date: '2024-01-16'
      };
      
      mockAxiosInstance.put.mockResolvedValue({ data: collectionUpdate });

      await store.dispatch(updateDynamicResource({
        resourceType: 'collections',
        data: collectionUpdate,
        params: { id: '1' },
        headers: {},
        order: []
      }));

      expect(mockAxiosInstance.put).toHaveBeenCalledWith(
        'collections?id=1',
        collectionUpdate,
        { headers: {} }
      );
    });
  });

  describe('Auction Management API', () => {
    it('should fetch future auctions', async () => {
      const futureAuctions = [
        { _id: '1', auction_date: '2024-02-01', chit_id: 'MC25L/001' },
        { _id: '2', auction_date: '2024-02-15', chit_id: 'MC50L/002' }
      ];
      
      mockAxiosInstance.get.mockResolvedValue({ data: futureAuctions });

      await store.dispatch(fetchDynamicResource({
        resourceType: 'auction/future',
        params: {},
        order: []
      }));

      expect(mockAxiosInstance.get).toHaveBeenCalledWith('auction/future');
    });

    it('should fetch completed auctions', async () => {
      const completedAuctions = [
        { _id: '1', auction_date: '2024-01-01', winner: 'John Doe' },
        { _id: '2', auction_date: '2024-01-15', winner: 'Jane Smith' }
      ];
      
      mockAxiosInstance.get.mockResolvedValue({ data: completedAuctions });

      await store.dispatch(fetchDynamicResource({
        resourceType: 'auction/completed',
        params: { year: '2024' },
        order: []
      }));

      expect(mockAxiosInstance.get).toHaveBeenCalledWith('auction/completed?year=2024');
    });
  });

  describe('Error Handling and Edge Cases', () => {
    it('should handle network timeout errors', async () => {
      const timeoutError = new Error('Network timeout');
      timeoutError.code = 'NETWORK_TIMEOUT';
      
      mockAxiosInstance.get.mockRejectedValue(timeoutError);

      const result = await store.dispatch(fetchDynamicResource({
        resourceType: 'employees',
        params: {},
        order: []
      }));

      expect(result.type).toBe(fetchDynamicResource.rejected.type);
      expect(result.payload).toBe('Network timeout');
    });

    it('should handle 500 server errors', async () => {
      const serverError = {
        response: {
          status: 500,
          data: { message: 'Internal server error' }
        }
      };
      
      mockAxiosInstance.get.mockRejectedValue(serverError);

      const result = await store.dispatch(fetchDynamicResource({
        resourceType: 'employees',
        params: {},
        order: []
      }));

      expect(result.type).toBe(fetchDynamicResource.rejected.type);
    });

    it('should handle concurrent API requests', async () => {
      // Mock different responses for different endpoints
      mockAxiosInstance.get
        .mockResolvedValueOnce({ data: mockEmployees })
        .mockResolvedValueOnce({ data: [{ _id: '1', name: 'Chit 1' }] });

      // Dispatch multiple requests concurrently
      const promises = [
        store.dispatch(fetchDynamicResource({
          resourceType: 'employees',
          params: {},
          order: []
        })),
        store.dispatch(fetchDynamicResource({
          resourceType: 'chits',
          params: {},
          order: []
        }))
      ];

      const results = await Promise.all(promises);

      expect(results[0].type).toBe(fetchDynamicResource.fulfilled.type);
      expect(results[1].type).toBe(fetchDynamicResource.fulfilled.type);
      
      const state = store.getState().resource;
      expect(state.resources.employees).toEqual(mockEmployees);
      expect(state.resources.chits).toEqual([{ _id: '1', name: 'Chit 1' }]);
    });

    it('should handle special characters in query parameters', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: [] });

      await store.dispatch(fetchDynamicResource({
        resourceType: 'employees',
        params: {
          search: 'John & Jane',
          filter: 'status=active&department=IT'
        },
        order: []
      }));

      // Should properly encode special characters
      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        'employees?search=John%20%26%20Jane&filter=status%3Dactive%26department%3DIT'
      );
    });
  });
});