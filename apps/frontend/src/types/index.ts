export interface IUser {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface ITripMember {
  _id: string;
  user: IUser;
  role: 'owner' | 'member';
}

export interface ITrip {
  _id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  owner: IUser;
  members: ITripMember[];
  totalDays: number;
  totalCost?: number;
  createdAt: string;
  updatedAt: string;
}

export interface IItemCost {
  amount: number;
  currency: string;
}

export type TripItemType =
  | 'flight'
  | 'accommodation'
  | 'activity'
  | 'restaurant'
  | 'note';

export interface ITripItem {
  _id: string;
  trip: string;
  type: TripItemType;
  title: string;
  date: string;
  time: string;
  description: string;
  cost: IItemCost;
  details: Record<string, any>;
  createdBy: IUser;
  createdAt: string;
  updatedAt: string;
}

export interface ITimelineDay {
  date: string;
  items: ITripItem[];
  dayCost: number;
}

export interface ITripDetail extends ITrip {
  items: ITripItem[];
  timeline: ITimelineDay[];
  totalCost: number;
}

export interface IAuthResponse {
  user: IUser;
  token: string;
}

export interface ICreateTrip {
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
}

export interface IUpdateTrip {
  title?: string;
  description?: string;
  startDate?: string;
  endDate?: string;
}

export interface ICreateTripItem {
  type: TripItemType;
  title: string;
  date: string;
  time?: string;
  description?: string;
  cost?: IItemCost;
  details?: Record<string, any>;
}

export interface IUpdateTripItem {
  type?: TripItemType;
  title?: string;
  date?: string;
  time?: string;
  description?: string;
  cost?: IItemCost;
  details?: Record<string, any>;
}
