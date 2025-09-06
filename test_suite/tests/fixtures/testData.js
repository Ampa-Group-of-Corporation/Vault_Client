export const mockUser = {
  uid: 'test-user-123',
  email: 'testuser@example.com',
  displayName: 'Test User',
  emp_id: 'EMP_MFC_123',
  emp_role: 'ADMIN',
  department: 'IT',
  designation: 'Manager'
};

export const mockEmployees = [
  {
    _id: '1',
    emp_id: 'EMP_MFC_001',
    full_name: 'John Doe',
    email: 'john.doe@example.com',
    department: 'IT',
    designation: 'Developer',
    status: 'Active',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    _id: '2',
    emp_id: 'EMP_MFC_002',
    full_name: 'Jane Smith',
    email: 'jane.smith@example.com',
    department: 'HR',
    designation: 'Manager',
    status: 'Active',
    created_at: '2024-01-02T00:00:00Z'
  },
  {
    _id: '3',
    emp_id: 'EMP_MFC_003',
    full_name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    department: 'Finance',
    designation: 'Analyst',
    status: 'Pending',
    created_at: '2024-01-03T00:00:00Z'
  }
];

export const mockChitData = [
  {
    _id: '1',
    chit_id: 'MC25L/001',
    chit_name: 'Monthly Chit 25L',
    chit_value: 2500000,
    installments: 25,
    status: 'Active',
    start_date: '2024-01-01',
    members: 25
  },
  {
    _id: '2',
    chit_id: 'MC50L/002',
    chit_name: 'Monthly Chit 50L',
    chit_value: 5000000,
    installments: 50,
    status: 'Pending',
    start_date: '2024-02-01',
    members: 50
  }
];

export const mockTableHeadings = [
  { _id: '1', head: '_id' },
  { _id: '2', head: 'Full Name' },
  { _id: '3', head: 'Email' },
  { _id: '4', head: 'Department' },
  { _id: '5', head: 'Status' }
];

export const mockPaginationData = {
  currentPage: 1,
  totalPages: 5,
  rowsPerPage: 10,
  totalRecords: 50
};

export const mockFilterOptions = {
  searchFields: [
    { key: 'full_name', placeholder: 'Search by name', label: 'Name' },
    { key: 'email', placeholder: 'Search by email', label: 'Email' }
  ],
  dropdownFields: [
    {
      key: 'department',
      label: 'Department',
      options: ['All', 'IT', 'HR', 'Finance', 'Operations']
    },
    {
      key: 'status',
      label: 'Status',
      options: ['All', 'Active', 'Pending', 'Rejected']
    }
  ],
  datePickerFields: [
    { key: 'created_at', label: 'Created Year', type: 'year' }
  ]
};

export const mockFormData = {
  login: {
    valid: {
      emp_id: '123',
      pwd: 'password123'
    },
    invalid: {
      emp_id: '',
      pwd: ''
    }
  },
  employee: {
    valid: {
      full_name: 'John Doe',
      email: 'john@example.com',
      department: 'IT',
      designation: 'Developer',
      phone: '1234567890'
    },
    invalid: {
      full_name: '',
      email: 'invalid-email',
      department: '',
      designation: '',
      phone: 'invalid-phone'
    }
  }
};

export const mockApiEndpoints = {
  auth: '/auth_creditials',
  login: '/login',
  employees: '/employees',
  chits: '/chits',
  auction: '/auction',
  collection: '/collection',
  payment: '/payment'
};

export const mockLocalStorage = {
  'emp_role': 'ADMIN',
  'department': 'IT',
  'designation': 'Manager',
  'email': 'test@example.com',
  'emp_rights': JSON.stringify(['READ', 'WRITE']),
  'emp_id': 'EMP_MFC_123',
  'emp_name': 'Test User'
};