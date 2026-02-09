const API_URL = 'https://student-growth-portal-backend.onrender.com/api';

// Helper to get auth token
const getToken = () => localStorage.getItem('nxtwave_token');

// Helper to clear auth and redirect to login
const handleAuthError = () => {
  localStorage.removeItem('nxtwave_token');
  localStorage.removeItem('nxtwave_user');
  // Redirect to login if not already there
  if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/signup') && !window.location.pathname.includes('/portal')) {
    window.location.href = '/login';
  }
};

// Helper for API calls
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const token = getToken();
  
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      // Handle auth errors - clear token and redirect to login
      if (response.status === 401 || data.message === 'Student not found') {
        handleAuthError();
        // Don't throw session expired if user is already on login/signup page
        if (window.location.pathname.includes('/login') || window.location.pathname.includes('/signup')) {
          throw new Error(data.message || 'Invalid credentials');
        }
        throw new Error('Session expired. Please log in again.');
      }
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error: any) {
    // Network error or JSON parse error
    if (error.message === 'Failed to fetch') {
      throw new Error('Unable to connect to server. Please check your connection.');
    }
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: async (name: string, niatId: string, email: string, password: string, section: string) => {
    const data = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, niatId, email, password, section }),
    });
    if (data.token) {
      localStorage.setItem('nxtwave_token', data.token);
      localStorage.setItem('nxtwave_user', JSON.stringify(data));
    }
    return data;
  },

  login: async (niatId: string, password: string) => {
    const data = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ niatId, password }),
    });
    if (data.token) {
      localStorage.setItem('nxtwave_token', data.token);
      localStorage.setItem('nxtwave_user', JSON.stringify(data));
    }
    return data;
  },

  logout: () => {
    localStorage.removeItem('nxtwave_token');
    localStorage.removeItem('nxtwave_user');
  },

  getMe: async () => {
    return await apiCall('/auth/me');
  },

  updateProfile: async (data: { name?: string; email?: string; profilePic?: string | null }) => {
    const result = await apiCall('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    // Update localStorage with new user data
    const currentUser = JSON.parse(localStorage.getItem('nxtwave_user') || '{}');
    const updatedUser = { ...currentUser, ...result };
    localStorage.setItem('nxtwave_user', JSON.stringify(updatedUser));
    return result;
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    return await apiCall('/auth/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },
};

// Targets API
export const targetsAPI = {
  getAll: async () => {
    return await apiCall('/targets');
  },

  add: async (subTopic: string, moduleName: string, subject: string, status: string = 'target') => {
    return await apiCall('/targets', {
      method: 'POST',
      body: JSON.stringify({ subTopic, moduleName, subject, status }),
    });
  },

  update: async (id: string, status: string) => {
    return await apiCall(`/targets/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  remove: async (id: string) => {
    return await apiCall(`/targets/${id}`, {
      method: 'DELETE',
    });
  },

  bulkUpdate: async (targets: Array<{ subTopic: string; moduleName: string; subject: string; status: string }>) => {
    return await apiCall('/targets/bulk/update', {
      method: 'PUT',
      body: JSON.stringify({ targets }),
    });
  },
};

// Approvals API
export const approvalsAPI = {
  // Create a new approval request (student)
  createRequest: async (subject: string, subTopic: string, moduleName: string, requestType: 'target' | 'completed') => {
    return await apiCall('/approvals', {
      method: 'POST',
      body: JSON.stringify({ subject, subTopic, moduleName, requestType }),
    });
  },

  // Get current student's requests
  getMyRequests: async () => {
    return await apiCall('/approvals/my-requests');
  },

  // Get pending requests (admin)
  getPending: async (section?: string) => {
    const params = section ? `?section=${section}` : '';
    return await apiCall(`/approvals/pending${params}`);
  },

  // Get all requests (admin)
  getAll: async (section?: string, status?: string) => {
    const params = new URLSearchParams();
    if (section) params.append('section', section);
    if (status) params.append('status', status);
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return await apiCall(`/approvals/all${queryString}`);
  },

  // Approve a request (admin)
  approve: async (id: string) => {
    return await apiCall(`/approvals/${id}/approve`, {
      method: 'PUT',
    });
  },

  // Reject a request (admin)
  reject: async (id: string) => {
    return await apiCall(`/approvals/${id}/reject`, {
      method: 'PUT',
    });
  },

  // Get stats
  getStats: async (section?: string) => {
    const params = section ? `?section=${section}` : '';
    return await apiCall(`/approvals/stats${params}`);
  },
};

// Subjects API
export const subjectsAPI = {
  // Get all subjects
  getAll: async () => {
    return await apiCall('/subjects');
  },

  // Get single subject by name or slug
  getByName: async (name: string) => {
    const subjects = await apiCall('/subjects');
    return subjects.find((s: any) => 
      s.name.toLowerCase() === name.toLowerCase() ||
      s.name.toLowerCase().replace(/\s+/g, '-') === name.toLowerCase()
    );
  },

  // Add a new subject (admin)
  add: async (name: string, topics: string[], color: string) => {
    return await apiCall('/subjects', {
      method: 'POST',
      body: JSON.stringify({ name, topics, color }),
    });
  },

  // Delete a subject (admin)
  remove: async (id: string) => {
    return await apiCall(`/subjects/${id}`, {
      method: 'DELETE',
    });
  },
};

export default { authAPI, targetsAPI, approvalsAPI, subjectsAPI };
