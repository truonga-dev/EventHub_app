import { create } from 'zustand';
import { CURRENT_USER, Event, MOCK_EVENTS } from './MockData';

export interface Ticket {
  eventId: string;
  quantity: number;
  bookedAt: string;
}

export interface EventFilters {
  categories: string[];
  time: 'today' | 'tomorrow' | 'this_week' | null;
  customDate: string | null;
  location: string;
  minPrice: number;
  maxPrice: number;
}

export interface NotificationItem {
  id: string;
  user: string;
  avatar: string;
  action: string;
  time: string;
  type: 'invite' | 'follow' | 'like' | 'join';
  status?: 'pending' | 'accepted' | 'rejected';
  read?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  about: string;
  avatar: string;
  following: number;
  followers: number;
  interests: string[];
  isPro: boolean;
}

export const ALL_INTERESTS = [
  { label: 'Games Online', color: '#6B7AED' },
  { label: 'Concert', color: '#EE544A' },
  { label: 'Music', color: '#FF8D5D' },
  { label: 'Art', color: '#7D67EE' },
  { label: 'Movie', color: '#29D697' },
  { label: 'Others', color: '#39D1F2' },
  { label: 'Sports', color: '#F0635A' },
  { label: 'Food', color: '#F59762' },
];

export const DEFAULT_FILTERS: EventFilters = {
  categories: [],
  time: null,
  customDate: null,
  location: 'New York, USA',
  minPrice: 0,
  maxPrice: 200,
};

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    user: 'David Silbia',
    avatar: 'https://i.pravatar.cc/150?img=11',
    action: "Invite Jo Malone London's Mother's",
    time: 'Just now',
    type: 'invite',
    status: 'pending',
    read: false,
  },
  {
    id: '2',
    user: 'Adnan Safi',
    avatar: 'https://i.pravatar.cc/150?img=12',
    action: 'Started following you',
    time: '5 min ago',
    type: 'follow',
    read: false,
  },
  {
    id: '3',
    user: 'Joan Baker',
    avatar: 'https://i.pravatar.cc/150?img=13',
    action: 'Invite A virtual Evening of Smooth Jazz',
    time: '20 min ago',
    type: 'invite',
    status: 'pending',
    read: false,
  },
  {
    id: '4',
    user: 'Ronald C. Kinch',
    avatar: 'https://i.pravatar.cc/150?img=14',
    action: 'Like your events',
    time: '1 hr ago',
    type: 'like',
    read: true,
  },
  {
    id: '5',
    user: 'Clara Tolson',
    avatar: 'https://i.pravatar.cc/150?img=15',
    action: 'Join your Event Gala Music Festival',
    time: '9 hr ago',
    type: 'join',
    read: true,
  },
  {
    id: '6',
    user: 'Jennifer Fritz',
    avatar: 'https://i.pravatar.cc/150?img=16',
    action: 'Invite you International Kids Safe',
    time: 'Tue, 5:10 pm',
    type: 'invite',
    status: 'pending',
    read: true,
  },
  {
    id: '7',
    user: 'Eric G. Prickett',
    avatar: 'https://i.pravatar.cc/150?img=17',
    action: 'Started following you',
    time: 'Wed, 3:30 pm',
    type: 'follow',
    read: true,
  },
];

interface EventStoreState {
  events: Event[];
  addEvent: (event: Event) => void;

  bookmarkedEventIds: string[];
  toggleBookmark: (eventId: string) => void;

  followedOrganizers: string[];
  toggleFollowOrganizer: (organizerName: string) => void;

  tickets: Ticket[];
  bookTicket: (eventId: string, quantity: number) => void;

  filters: EventFilters;
  setFilters: (partial: Partial<EventFilters>) => void;
  resetFilters: () => void;

  selectedLocation: string;
  setSelectedLocation: (location: string) => void;

  user: UserProfile;
  updateProfile: (partial: Partial<UserProfile>) => void;
  toggleInterest: (interest: string) => void;
  upgradePro: () => void;

  notifications: NotificationItem[];
  respondNotification: (id: string, status: 'accepted' | 'rejected') => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  restoreSampleNotifications: () => void;
}

export const useEventStore = create<EventStoreState>((set) => ({
  events: MOCK_EVENTS,
  addEvent: (event) =>
    set((state) => ({
      events: [event, ...state.events],
    })),

  bookmarkedEventIds: ['1', '3'],
  toggleBookmark: (eventId) =>
    set((state) => ({
      bookmarkedEventIds: state.bookmarkedEventIds.includes(eventId)
        ? state.bookmarkedEventIds.filter((id) => id !== eventId)
        : [...state.bookmarkedEventIds, eventId],
    })),

  followedOrganizers: [],
  toggleFollowOrganizer: (organizerName) =>
    set((state) => ({
      followedOrganizers: state.followedOrganizers.includes(organizerName)
        ? state.followedOrganizers.filter((n) => n !== organizerName)
        : [...state.followedOrganizers, organizerName],
    })),

  tickets: [],
  bookTicket: (eventId, quantity) =>
    set((state) => {
      const existingTicketIndex = state.tickets.findIndex((t) => t.eventId === eventId);
      if (existingTicketIndex >= 0) {
        const newTickets = [...state.tickets];
        newTickets[existingTicketIndex] = {
          ...newTickets[existingTicketIndex],
          quantity: newTickets[existingTicketIndex].quantity + quantity,
        };
        return { tickets: newTickets };
      }
      return {
        tickets: [
          ...state.tickets,
          { eventId, quantity, bookedAt: new Date().toLocaleDateString() },
        ],
      };
    }),

  filters: DEFAULT_FILTERS,
  setFilters: (partial) =>
    set((state) => ({
      filters: { ...state.filters, ...partial },
    })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),

  selectedLocation: 'New York, USA',
  setSelectedLocation: (selectedLocation) => set({ selectedLocation }),

  user: {
    name: CURRENT_USER.name,
    email: 'ashfak.sayem@eventhub.app',
    about: CURRENT_USER.about,
    avatar: CURRENT_USER.avatar,
    following: CURRENT_USER.following,
    followers: CURRENT_USER.followers,
    interests: ['Games Online', 'Concert', 'Music', 'Art', 'Movie', 'Others'],
    isPro: false,
  },
  updateProfile: (partial) =>
    set((state) => ({
      user: { ...state.user, ...partial },
    })),
  toggleInterest: (interest) =>
    set((state) => {
      const exists = state.user.interests.includes(interest);
      return {
        user: {
          ...state.user,
          interests: exists
            ? state.user.interests.filter((i) => i !== interest)
            : [...state.user.interests, interest],
        },
      };
    }),
  upgradePro: () =>
    set((state) => ({
      user: { ...state.user, isPro: true },
    })),

  notifications: INITIAL_NOTIFICATIONS,
  respondNotification: (id, status) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, status, read: true } : n
      ),
    })),
  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
  clearNotifications: () => set({ notifications: [] }),
  restoreSampleNotifications: () => set({ notifications: INITIAL_NOTIFICATIONS }),
}));
