export const mockApiResponses = {
  // Authentication responses
  authSuccess: {
    data: {
      emp_role: 'ADMIN',
      department: 'IT',
      designation: 'Manager',
      email: 'test@example.com',
      emp_rights: ['READ', 'WRITE'],
      emp_id: 'EMP_MFC_123',
      full_name: 'Test User'
    },
    status: 200
  },
  
  authFailure: {
    response: {
      data: { error: 'Invalid credentials' },
      status: 401
    }
  },

  // Employee data
  employeeList: {
    data: [
      {
        _id: '1',
        emp_id: 'EMP_MFC_123',
        full_name: 'John Doe',
        department: 'IT',
        designation: 'Manager',
        status: 'Active'
      },
      {
        _id: '2',
        emp_id: 'EMP_MFC_124',
        full_name: 'Jane Smith',
        department: 'HR',
        designation: 'Executive',
        status: 'Active'
      }
    ],
    status: 200
  },

  // Generic success
  genericSuccess: {
    data: { message: 'Operation completed successfully' },
    status: 200
  },

  // Generic error
  genericError: {
    response: {
      data: { message: 'Something went wrong' },
      status: 500
    }
  }
};

export const mockAxiosInstance = {
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
  create: jest.fn().mockReturnThis()
};

// Helper functions for setting up API mocks
export const mockApiSuccess = (response = mockApiResponses.genericSuccess) => {
  Object.keys(mockAxiosInstance).forEach(method => {
    if (typeof mockAxiosInstance[method] === 'function') {
      mockAxiosInstance[method].mockResolvedValue(response);
    }
  });
};

export const mockApiError = (error = mockApiResponses.genericError) => {
  Object.keys(mockAxiosInstance).forEach(method => {
    if (typeof mockAxiosInstance[method] === 'function') {
      mockAxiosInstance[method].mockRejectedValue(error);
    }
  });
};