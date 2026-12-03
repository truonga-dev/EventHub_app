import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CURRENT_USER, Event, MOCK_EVENTS } from './MockData';

export interface CheckInLogEntry {
  action: 'check_in' | 'check_out';
  time: string;
  method: 'qr_scan' | 'manual';
}

export interface Ticket {
  eventId: string;
  quantity: number;
  bookedAt: string;
  ticketCode: string;
  checkInStatus: 'not_checked_in' | 'checked_in' | 'checked_out';
  checkedInAt?: string;
  checkedOutAt?: string;
  history: CheckInLogEntry[];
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
  eventId?: string;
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

export interface RegisteredAccount extends UserProfile {
  id: string;
  password: string;
  verified: boolean;
}

export interface PendingVerification {
  accountId: string;
  email: string;
  code: string;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  name: string;
  avatar: string;
  unread: number;
  messages: ChatMessage[];
}

export interface AppSettings {
  pushNotifs: boolean;
  locationServices: boolean;
  emailDigest: boolean;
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

const SEEDED_ACCOUNTS: RegisteredAccount[] = [
  {
    id: 'acc-truong',
    name: 'Truong Dev',
    email: 'truonga01.dev@gmail.com',
    password: 'Truong102005vn',
    avatar: CURRENT_USER.avatar,
    about: CURRENT_USER.about,
    following: CURRENT_USER.following,
    followers: CURRENT_USER.followers,
    interests: ['Games Online', 'Concert', 'Music', 'Art', 'Movie', 'Others'],
    isPro: false,
    verified: true,
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    user: 'David Silbia',
    avatar: 'https://i.pravatar.cc/150?img=11',
    action: "Invite Jo Malone London's Mother's",
    time: 'Just now',
    type: 'invite',
    eventId: '2',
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
    eventId: '1',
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
    eventId: '4',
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

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'm1',
    name: 'Ashfak Sayem',
    avatar: 'https://i.pravatar.cc/150?img=11',
    unread: 2,
    messages: [
      { id: 'c1', sender: 'other', text: 'Hey! Thanks for following our events.', time: '10:15 AM' },
      { id: 'c2', sender: 'other', text: 'See you at the International Band Music Concert!', time: '10:16 AM' },
    ],
  },
  {
    id: 'm2',
    name: 'David Silbia',
    avatar: 'https://i.pravatar.cc/150?img=12',
    unread: 1,
    messages: [
      { id: 'c3', sender: 'other', text: 'Are you joining Jo Malone London event this weekend?', time: '9:40 AM' },
    ],
  },
  {
    id: 'm3',
    name: 'Joan Baker',
    avatar: 'https://i.pravatar.cc/150?img=13',
    unread: 0,
    messages: [
      { id: 'c4', sender: 'me', text: 'Hey Joan, want to go to the Jazz evening?', time: 'Yesterday' },
      { id: 'c5', sender: 'other', text: 'Thanks for the invite! Count me in.', time: 'Yesterday' },
    ],
  },
];

function generateOtpCode(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

interface AuthResult {
  ok: boolean;
  error?: string;
  otpCode?: string;
}

interface EventStoreState {
  // Auth state
  registeredAccounts: RegisteredAccount[];
  currentAccountId: string | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
  pendingVerification: PendingVerification | null;

  signIn: (email: string, password: string, remember: boolean) => AuthResult;
  signInWithProvider: (provider: 'Google' | 'Facebook') => AuthResult;
  signUp: (name: string, email: string, password: string) => AuthResult;
  verifyOtp: (code: string) => AuthResult;
  resendOtp: () => string | null;
  checkEmailExists: (email: string) => boolean;
  resetPassword: (email: string, newPassword: string) => AuthResult;
  signOut: () => void;

  // Events & bookings
  events: Event[];
  addEvent: (event: Event) => void;

  bookmarkedEventIds: string[];
  toggleBookmark: (eventId: string) => void;

  followedOrganizers: string[];
  toggleFollowOrganizer: (organizerName: string) => void;

  tickets: Ticket[];
  bookTicket: (eventId: string, quantity: number) => void;
  processQrCheckInOut: (
    rawCode: string,
    mode: 'auto' | 'check_in' | 'check_out',
    method?: 'qr_scan' | 'manual'
  ) => { ok: boolean; action?: 'check_in' | 'check_out'; eventTitle?: string; message: string };

  filters: EventFilters;
  setFilters: (partial: Partial<EventFilters>) => void;
  resetFilters: () => void;

  selectedLocation: string;
  selectedCoords: { latitude: number; longitude: number } | null;
  setSelectedLocation: (location: string, coords?: { latitude: number; longitude: number } | null) => void;

  // Active user profile
  user: UserProfile;
  updateProfile: (partial: Partial<UserProfile>) => void;
  toggleInterest: (interest: string) => void;
  upgradePro: () => void;

  // Notifications
  notifications: NotificationItem[];
  respondNotification: (id: string, status: 'accepted' | 'rejected') => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  restoreSampleNotifications: () => void;

  // Messages
  conversations: Conversation[];
  sendMessage: (conversationId: string, text: string) => void;
  markConversationRead: (conversationId: string) => void;

  // Settings
  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
}

const DEFAULT_PROFILE: UserProfile = {
  name: SEEDED_ACCOUNTS[0].name,
  email: SEEDED_ACCOUNTS[0].email,
  about: SEEDED_ACCOUNTS[0].about,
  avatar: SEEDED_ACCOUNTS[0].avatar,
  following: SEEDED_ACCOUNTS[0].following,
  followers: SEEDED_ACCOUNTS[0].followers,
  interests: SEEDED_ACCOUNTS[0].interests,
  isPro: SEEDED_ACCOUNTS[0].isPro,
};

export const useEventStore = create<EventStoreState>()(
  persist(
    (set, get) => ({
      // ─── Auth ──────────────────────────────────────────────
      registeredAccounts: SEEDED_ACCOUNTS,
      currentAccountId: null,
      isAuthenticated: false,
      rememberMe: true,
      pendingVerification: null,

      signIn: (email, password, remember) => {
        const normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail || !normalizedEmail.includes('@')) {
          return { ok: false, error: 'Vui lòng nhập địa chỉ email hợp lệ.' };
        }
        if (!password) {
          return { ok: false, error: 'Vui lòng nhập mật khẩu.' };
        }

        const account = get().registeredAccounts.find(
          (acc) => acc.email.toLowerCase() === normalizedEmail
        );
        if (!account) {
          return { ok: false, error: 'Tài khoản không tồn tại. Vui lòng đăng ký trước.' };
        }
        if (account.password !== password) {
          return { ok: false, error: 'Mật khẩu không chính xác. Vui lòng thử lại.' };
        }

        if (remember) {
          AsyncStorage.setItem('userToken', account.id).catch(() => {});
        } else {
          AsyncStorage.removeItem('userToken').catch(() => {});
        }

        set({
          currentAccountId: account.id,
          isAuthenticated: true,
          rememberMe: remember,
          user: {
            name: account.name,
            email: account.email,
            about: account.about,
            avatar: account.avatar,
            following: account.following,
            followers: account.followers,
            interests: account.interests,
            isPro: account.isPro,
          },
        });
        return { ok: true };
      },

      signInWithProvider: (provider) => {
        const account = get().registeredAccounts[0] || SEEDED_ACCOUNTS[0];
        AsyncStorage.setItem('userToken', account.id).catch(() => {});
        set({
          currentAccountId: account.id,
          isAuthenticated: true,
          rememberMe: true,
          user: {
            name: account.name,
            email: account.email,
            about: account.about,
            avatar: account.avatar,
            following: account.following,
            followers: account.followers,
            interests: account.interests,
            isPro: account.isPro,
          },
        });
        return { ok: true, error: `Signed in with ${provider}` };
      },

      signUp: (name, email, password) => {
        const trimmedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (trimmedName.length < 2) {
          return { ok: false, error: 'Vui lòng nhập họ tên (ít nhất 2 ký tự).' };
        }
        if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
          return { ok: false, error: 'Địa chỉ email không hợp lệ.' };
        }
        if (password.length < 6) {
          return { ok: false, error: 'Mật khẩu phải có ít nhất 6 ký tự.' };
        }

        const exists = get().registeredAccounts.some(
          (acc) => acc.email.toLowerCase() === normalizedEmail
        );
        if (exists) {
          return { ok: false, error: 'Email này đã được đăng ký. Vui lòng đăng nhập.' };
        }

        const newAccount: RegisteredAccount = {
          id: `acc-${Date.now()}`,
          name: trimmedName,
          email: normalizedEmail,
          password,
          avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(normalizedEmail)}`,
          about: 'Event enthusiast discovering concerts, workshops, and meetups on EventHub.',
          following: 0,
          followers: 0,
          interests: ['Music', 'Concert', 'Art'],
          isPro: false,
          verified: false,
        };

        const otpCode = generateOtpCode();

        set((state) => ({
          registeredAccounts: [...state.registeredAccounts, newAccount],
          pendingVerification: {
            accountId: newAccount.id,
            email: newAccount.email,
            code: otpCode,
          },
        }));

        return { ok: true, otpCode };
      },

      verifyOtp: (code) => {
        const pending = get().pendingVerification;
        if (!pending) {
          return { ok: false, error: 'Không có phiên xác thực nào đang chờ.' };
        }
        if (code.trim() !== pending.code) {
          return { ok: false, error: `Mã OTP không đúng (mã hiện tại: ${pending.code}).` };
        }

        const account = get().registeredAccounts.find((a) => a.id === pending.accountId);
        if (!account) {
          return { ok: false, error: 'Không tìm thấy tài khoản.' };
        }

        AsyncStorage.setItem('userToken', account.id).catch(() => {});

        set((state) => ({
          registeredAccounts: state.registeredAccounts.map((a) =>
            a.id === account.id ? { ...a, verified: true } : a
          ),
          currentAccountId: account.id,
          isAuthenticated: true,
          pendingVerification: null,
          user: {
            name: account.name,
            email: account.email,
            about: account.about,
            avatar: account.avatar,
            following: account.following,
            followers: account.followers,
            interests: account.interests,
            isPro: account.isPro,
          },
        }));

        return { ok: true };
      },

      resendOtp: () => {
        const pending = get().pendingVerification;
        if (!pending) return null;
        const newCode = generateOtpCode();
        set({
          pendingVerification: { ...pending, code: newCode },
        });
        return newCode;
      },

      checkEmailExists: (email) => {
        const normalizedEmail = email.trim().toLowerCase();
        return get().registeredAccounts.some(
          (acc) => acc.email.toLowerCase() === normalizedEmail
        );
      },

      resetPassword: (email, newPassword) => {
        const normalizedEmail = email.trim().toLowerCase();
        if (newPassword.length < 6) {
          return { ok: false, error: 'Mật khẩu mới phải có ít nhất 6 ký tự.' };
        }
        const exists = get().registeredAccounts.some(
          (acc) => acc.email.toLowerCase() === normalizedEmail
        );
        if (!exists) {
          return { ok: false, error: 'Không tìm thấy tài khoản với email này.' };
        }

        set((state) => ({
          registeredAccounts: state.registeredAccounts.map((acc) =>
            acc.email.toLowerCase() === normalizedEmail
              ? { ...acc, password: newPassword }
              : acc
          ),
        }));
        return { ok: true };
      },

      signOut: () => {
        AsyncStorage.removeItem('userToken').catch(() => {});
        set({
          currentAccountId: null,
          isAuthenticated: false,
          pendingVerification: null,
        });
      },

      // ─── Events & Bookings ─────────────────────────────────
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
        set((state) => {
          const isFollowing = state.followedOrganizers.includes(organizerName);
          const nextFollowing = isFollowing
            ? Math.max(0, state.user.following - 1)
            : state.user.following + 1;
          return {
            followedOrganizers: isFollowing
              ? state.followedOrganizers.filter((n) => n !== organizerName)
              : [...state.followedOrganizers, organizerName],
            user: { ...state.user, following: nextFollowing },
          };
        }),

      tickets: [],
      bookTicket: (eventId, quantity) =>
        set((state) => {
          const existingTicketIndex = state.tickets.findIndex((t) => t.eventId === eventId);
          let nextTickets: Ticket[];
          if (existingTicketIndex >= 0) {
            nextTickets = [...state.tickets];
            nextTickets[existingTicketIndex] = {
              ...nextTickets[existingTicketIndex],
              quantity: nextTickets[existingTicketIndex].quantity + quantity,
            };
          } else {
            const shortCode = Math.random().toString(36).substring(2, 6).toUpperCase();
            nextTickets = [
              ...state.tickets,
              {
                eventId,
                quantity,
                bookedAt: new Date().toLocaleDateString(),
                ticketCode: `EVENTHUB-TKT-${eventId}-${shortCode}`,
                checkInStatus: 'not_checked_in',
                history: [],
              },
            ];
          }

          const nextEvents = state.events.map((ev) =>
            ev.id === eventId ? { ...ev, goingCount: ev.goingCount + quantity } : ev
          );

          return { tickets: nextTickets, events: nextEvents };
        }),

      processQrCheckInOut: (rawCode, mode, method = 'qr_scan') => {
        const cleaned = rawCode.trim();
        if (!cleaned) {
          return { ok: false, message: 'Mã QR không hợp lệ.' };
        }

        const state = get();
        const nowStr = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });

        // Match by exact ticketCode OR by eventId embedded in EVENTHUB-TKT-<eventId>-... / EVENTHUB-EVT-<eventId>
        let ticketIdx = state.tickets.findIndex(
          (t) => t.ticketCode?.toLowerCase() === cleaned.toLowerCase() || t.eventId === cleaned
        );

        let matchedEventId: string | null =
          ticketIdx >= 0 ? state.tickets[ticketIdx].eventId : null;

        if (!matchedEventId) {
          const upper = cleaned.toUpperCase();
          const foundEvent = state.events.find(
            (ev) =>
              ev.id.toUpperCase() === upper ||
              upper.startsWith(`EVENTHUB-TKT-${ev.id.toUpperCase()}`) ||
              upper === `EVENTHUB-EVT-${ev.id.toUpperCase()}`
          );
          if (foundEvent) {
            matchedEventId = foundEvent.id;
            ticketIdx = state.tickets.findIndex((t) => t.eventId === foundEvent.id);
          }
        }

        if (!matchedEventId) {
          return {
            ok: false,
            message: `Không tìm thấy vé hoặc sự kiện khớp với mã "${cleaned}".`,
          };
        }

        const targetEvent = state.events.find((e) => e.id === matchedEventId);
        const eventTitle = targetEvent?.title || 'EventHub Event';

        let nextTickets = [...state.tickets];
        if (ticketIdx < 0) {
          // Auto-issue walk-in QR pass when scanning an event QR code directly
          const newTicket: Ticket = {
            eventId: matchedEventId,
            quantity: 1,
            bookedAt: new Date().toLocaleDateString(),
            ticketCode: cleaned.toUpperCase().startsWith('EVENTHUB-')
              ? cleaned.toUpperCase()
              : `EVENTHUB-TKT-${matchedEventId}-WALK`,
            checkInStatus: 'not_checked_in',
            history: [],
          };
          nextTickets.push(newTicket);
          ticketIdx = nextTickets.length - 1;
        }

        const current = nextTickets[ticketIdx];
        const currentStatus = current.checkInStatus || 'not_checked_in';
        const resolvedAction: 'check_in' | 'check_out' =
          mode === 'auto'
            ? currentStatus === 'checked_in'
              ? 'check_out'
              : 'check_in'
            : mode;

        if (resolvedAction === 'check_in' && currentStatus === 'checked_in') {
          return {
            ok: false,
            eventTitle,
            message: `Bạn đã Check-in sự kiện "${eventTitle}" lúc ${current.checkedInAt || 'trước đó'}. Hãy chuyển sang Check-out khi rời đi.`,
          };
        }

        if (resolvedAction === 'check_out' && currentStatus !== 'checked_in') {
          return {
            ok: false,
            eventTitle,
            message: `Bạn cần Check-in sự kiện "${eventTitle}" trước khi Check-out.`,
          };
        }

        const updatedTicket: Ticket = {
          ...current,
          ticketCode: current.ticketCode || `EVENTHUB-TKT-${current.eventId}-PASS`,
          checkInStatus: resolvedAction === 'check_in' ? 'checked_in' : 'checked_out',
          checkedInAt: resolvedAction === 'check_in' ? nowStr : current.checkedInAt,
          checkedOutAt: resolvedAction === 'check_out' ? nowStr : current.checkedOutAt,
          history: [
            { action: resolvedAction, time: nowStr, method },
            ...(current.history || []),
          ],
        };

        nextTickets[ticketIdx] = updatedTicket;
        set({ tickets: nextTickets });

        return {
          ok: true,
          action: resolvedAction,
          eventTitle,
          message:
            resolvedAction === 'check_in'
              ? `Check-in thành công tại "${eventTitle}" lúc ${nowStr}!`
              : `Check-out thành công khỏi "${eventTitle}" lúc ${nowStr}!`,
        };
      },

      filters: DEFAULT_FILTERS,
      setFilters: (partial) =>
        set((state) => ({
          filters: { ...state.filters, ...partial },
        })),
      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      selectedLocation: 'New York, USA',
      selectedCoords: { latitude: 40.7128, longitude: -74.006 },
      setSelectedLocation: (selectedLocation, coords) =>
        set((state) => ({
          selectedLocation,
          selectedCoords: coords !== undefined ? coords : state.selectedCoords,
          filters: { ...state.filters, location: selectedLocation },
        })),

      // ─── User Profile ──────────────────────────────────────
      user: DEFAULT_PROFILE,
      updateProfile: (partial) =>
        set((state) => {
          const updatedUser = { ...state.user, ...partial };
          const updatedAccounts = state.registeredAccounts.map((acc) =>
            acc.id === state.currentAccountId ? { ...acc, ...partial } : acc
          );
          return { user: updatedUser, registeredAccounts: updatedAccounts };
        }),
      toggleInterest: (interest) =>
        set((state) => {
          const exists = state.user.interests.includes(interest);
          const nextInterests = exists
            ? state.user.interests.filter((i) => i !== interest)
            : [...state.user.interests, interest];
          const updatedUser = { ...state.user, interests: nextInterests };
          const updatedAccounts = state.registeredAccounts.map((acc) =>
            acc.id === state.currentAccountId ? { ...acc, interests: nextInterests } : acc
          );
          return { user: updatedUser, registeredAccounts: updatedAccounts };
        }),
      upgradePro: () =>
        set((state) => {
          const updatedUser = { ...state.user, isPro: true };
          const updatedAccounts = state.registeredAccounts.map((acc) =>
            acc.id === state.currentAccountId ? { ...acc, isPro: true } : acc
          );
          return { user: updatedUser, registeredAccounts: updatedAccounts };
        }),

      // ─── Notifications ─────────────────────────────────────
      notifications: INITIAL_NOTIFICATIONS,
      respondNotification: (id, status) =>
        set((state) => {
          const notif = state.notifications.find((n) => n.id === id);
          let nextBookmarks = state.bookmarkedEventIds;
          if (status === 'accepted' && notif?.eventId && !nextBookmarks.includes(notif.eventId)) {
            nextBookmarks = [...nextBookmarks, notif.eventId];
          }
          return {
            notifications: state.notifications.map((n) =>
              n.id === id ? { ...n, status, read: true } : n
            ),
            bookmarkedEventIds: nextBookmarks,
          };
        }),
      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
      clearNotifications: () => set({ notifications: [] }),
      restoreSampleNotifications: () => set({ notifications: INITIAL_NOTIFICATIONS }),

      // ─── Messages ──────────────────────────────────────────
      conversations: INITIAL_CONVERSATIONS,
      sendMessage: (conversationId, text) =>
        set((state) => {
          const trimmed = text.trim();
          if (!trimmed) return state;
          const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return {
            conversations: state.conversations.map((conv) =>
              conv.id === conversationId
                ? {
                    ...conv,
                    unread: 0,
                    messages: [
                      ...conv.messages,
                      { id: `msg-${Date.now()}`, sender: 'me', text: trimmed, time: now },
                    ],
                  }
                : conv
            ),
          };
        }),
      markConversationRead: (conversationId) =>
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId ? { ...conv, unread: 0 } : conv
          ),
        })),

      // ─── Settings ──────────────────────────────────────────
      settings: {
        pushNotifs: true,
        locationServices: true,
        emailDigest: false,
      },
      updateSettings: (partial) =>
        set((state) => ({
          settings: { ...state.settings, ...partial },
        })),
    }),
    {
      name: 'eventhub-app-storage-v1',
      storage: createJSONStorage(() => AsyncStorage),
      merge: (persistedState, currentState) => {
        const persisted = (persistedState as Partial<EventStoreState>) || {};
        const persistedAccounts = persisted.registeredAccounts || [];
        // Always ensure seeded account truonga01.dev@gmail.com exists
        const hasSeeded = persistedAccounts.some(
          (a) => a.email.toLowerCase() === 'truonga01.dev@gmail.com'
        );
        const mergedAccounts = hasSeeded
          ? persistedAccounts
          : [...SEEDED_ACCOUNTS, ...persistedAccounts];

        const persistedEvents = persisted.events || [];
        const existingEventIds = new Set(persistedEvents.map((e) => e.id));
        const missingMockEvents = MOCK_EVENTS.filter((e) => !existingEventIds.has(e.id));
        const mergedEvents = [
          ...persistedEvents.map((ev) => {
            const fresh = MOCK_EVENTS.find((m) => m.id === ev.id);
            return fresh ? { ...fresh, goingCount: Math.max(ev.goingCount, fresh.goingCount) } : ev;
          }),
          ...missingMockEvents,
        ];

        const migratedTickets = (persisted.tickets || []).map((t) => ({
          ...t,
          ticketCode: t.ticketCode || `EVENTHUB-TKT-${t.eventId}-PASS`,
          checkInStatus: t.checkInStatus || 'not_checked_in',
          history: t.history || [],
        }));

        return {
          ...currentState,
          ...persisted,
          events: mergedEvents.length > 0 ? mergedEvents : MOCK_EVENTS,
          tickets: migratedTickets,
          registeredAccounts: mergedAccounts,
        };
      },
    }
  )
);
