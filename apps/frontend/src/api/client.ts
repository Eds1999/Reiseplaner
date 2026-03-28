import type {
  IAuthResponse,
  ITrip,
  ITripDetail,
  ITripItem,
  ICreateTrip,
  IUpdateTrip,
  ICreateTripItem,
  IUpdateTripItem,
  IUser,
} from '../types';

const API_BASE = '/api';

class ApiClient {
  private token: string | null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token: string | null): void {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Ein Fehler ist aufgetreten');
    }

    return data as T;
  }

  register(name: string, email: string, password: string): Promise<IAuthResponse> {
    return this.request<IAuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  }

  login(email: string, password: string): Promise<IAuthResponse> {
    return this.request<IAuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  getMe(): Promise<{ user: IUser }> {
    return this.request<{ user: IUser }>('/auth/me');
  }

  getTrips(): Promise<ITrip[]> {
    return this.request<ITrip[]>('/trips');
  }

  getTrip(id: string): Promise<ITripDetail> {
    return this.request<ITripDetail>(`/trips/${id}`);
  }

  createTrip(data: ICreateTrip): Promise<ITrip> {
    return this.request<ITrip>('/trips', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  updateTrip(id: string, data: IUpdateTrip): Promise<ITrip> {
    return this.request<ITrip>(`/trips/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  deleteTrip(id: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/trips/${id}`, { method: 'DELETE' });
  }

  getTripItems(tripId: string): Promise<ITripItem[]> {
    return this.request<ITripItem[]>(`/trips/${tripId}/items`);
  }

  createTripItem(tripId: string, data: ICreateTripItem): Promise<ITripItem> {
    return this.request<ITripItem>(`/trips/${tripId}/items`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  updateTripItem(tripId: string, itemId: string, data: IUpdateTripItem): Promise<ITripItem> {
    return this.request<ITripItem>(`/trips/${tripId}/items/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  deleteTripItem(tripId: string, itemId: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/trips/${tripId}/items/${itemId}`, {
      method: 'DELETE',
    });
  }

  addMember(tripId: string, email: string): Promise<ITrip> {
    return this.request<ITrip>(`/trips/${tripId}/members`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  removeMember(tripId: string, memberId: string): Promise<ITrip> {
    return this.request<ITrip>(`/trips/${tripId}/members/${memberId}`, {
      method: 'DELETE',
    });
  }
}

const api = new ApiClient();
export default api;
