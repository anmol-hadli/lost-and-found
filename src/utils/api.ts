const API_BASE_URL = 'http://localhost:5000/api';
export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '');

const getToken = () => localStorage.getItem('token');

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  return response.json();
};

// Auth API
export const authAPI = {
  signup: async (name: string, email: string, password: string) => {
    try {
      console.log('Signup request to:', `${API_BASE_URL}/auth/signup`);
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  },

  login: async (email: string, password: string) => {
    try {
      console.log('Login request to:', `${API_BASE_URL}/auth/login`);
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  getMe: async () => {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('GetMe error:', error);
      throw error;
    }
  },

  updateMe: async (name?: string, email?: string) => {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email }),
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('UpdateMe error:', error);
      throw error;
    }
  },
};

// Items API
export const itemsAPI = {
  createItem: async (formData: FormData) => {
    try {
      const token = getToken();
      console.log('Create item request to:', `${API_BASE_URL}/items`, 'Token:', !!token);
      const response = await fetch(`${API_BASE_URL}/items`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      return await handleResponse(response); // { success, item, matches? }
    } catch (error) {
      console.error('Create item error:', error);
      throw error;
    }
  },

  match: async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/items/match/${id}`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Match items error:', error);
      throw error;
    }
  },

  getItems: async (query?: string, type?: string, location?: string, status?: string) => {
    try {
      const params = new URLSearchParams();
      if (query) params.append('q', query);
      if (type && type !== 'All Types') params.append('type', type);
      if (location && location !== 'All Locations') params.append('location', location);
      if (status && status !== 'All') params.append('status', status);

      console.log('Get items request to:', `${API_BASE_URL}/items?${params.toString()}`);
      const response = await fetch(`${API_BASE_URL}/items?${params.toString()}`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Get items error:', error);
      throw error;
    }
  },

  getItem: async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/items/${id}`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Get item error:', error);
      throw error;
    }
  },

  updateItem: async (id: string, formData: FormData) => {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/items/${id}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Update item error:', error);
      throw error;
    }
  },

  deleteItem: async (id: string) => {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/items/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Delete item error:', error);
      throw error;
    }
  },

  getMyItems: async () => {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/items/my-items`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Get my items error:', error);
      throw error;
    }
  },
};
