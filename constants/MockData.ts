/**
 * EventHub — Event Categories & Mock Data
 */

export type Category = {
  id: string;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
};

export const CATEGORIES: Category[] = [
  {
    id: 'sports',
    label: 'Sports',
    icon: 'basketball',
    color: '#F0635A',
    bgColor: 'rgba(240, 99, 90, 0.15)',
  },
  {
    id: 'music',
    label: 'Music',
    icon: 'musical-notes',
    color: '#F59762',
    bgColor: 'rgba(245, 151, 98, 0.15)',
  },
  {
    id: 'food',
    label: 'Food',
    icon: 'restaurant',
    color: '#29D697',
    bgColor: 'rgba(41, 214, 151, 0.15)',
  },
  {
    id: 'art',
    label: 'Art',
    icon: 'color-palette',
    color: '#46CDFB',
    bgColor: 'rgba(70, 205, 251, 0.15)',
  },
  {
    id: 'film',
    label: 'Film',
    icon: 'film',
    color: '#FFCF50',
    bgColor: 'rgba(255, 207, 80, 0.15)',
  },
];

export type Event = {
  id: string;
  title: string;
  date: string;
  time: string;
  fullDate: string;
  fullTime: string;
  location: string;
  locationName: string;
  image: string;
  category: string;
  price: number;
  isFree: boolean;
  goingCount: number;
  organizer: string;
  organizerAvatar: string;
  latitude: number;
  longitude: number;
  description: string;
  attendees: string[];
};

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'International Jazz Day',
    date: 'Jun 10',
    time: '9:00 PM',
    fullDate: '10 June, 2023',
    fullTime: 'Tuesday, 9:00PM - 11:00PM',
    locationName: 'Gala Convention Center',
    location: '36 Guild Street, London, UK',
    image: 'https://picsum.photos/seed/jazz/400/250',
    category: 'music',
    price: 32,
    isFree: false,
    goingCount: 220,
    organizer: 'MusicHub',
    organizerAvatar: 'https://picsum.photos/seed/org1/50/50',
    latitude: 51.5074,
    longitude: -0.1278,
    description: 'Enjoy your favorite jazz music with a lovely atmosphere. Invite your friends and family for a memorable night filled with soothing tunes and great company.',
    attendees: [
      'https://picsum.photos/seed/a1/50/50',
      'https://picsum.photos/seed/a2/50/50',
      'https://picsum.photos/seed/a3/50/50'
    ]
  },
  {
    id: '2',
    title: 'Gala Music Festival',
    date: 'Jun 11',
    time: '8:00 PM',
    fullDate: '11 June, 2023',
    fullTime: 'Wednesday, 8:00PM - 12:00AM',
    locationName: 'Grand Arena',
    location: '36 Guild Street, London, UK',
    image: 'https://picsum.photos/seed/festival/400/250',
    category: 'music',
    price: 50,
    isFree: false,
    goingCount: 485,
    organizer: 'GalaEvents',
    organizerAvatar: 'https://picsum.photos/seed/org2/50/50',
    latitude: 51.51,
    longitude: -0.12,
    description: 'Join us for the biggest music festival of the year. Featuring top artists from around the world.',
    attendees: [
      'https://picsum.photos/seed/a4/50/50',
      'https://picsum.photos/seed/a5/50/50',
      'https://picsum.photos/seed/a6/50/50'
    ]
  },
  {
    id: '3',
    title: 'Women\'s Leadership Forum',
    date: 'Jun 15',
    time: '10:00 AM',
    fullDate: '15 June, 2023',
    fullTime: 'Sunday, 10:00AM - 4:00PM',
    locationName: 'NYC Convention Center',
    location: 'Convention Center, NYC',
    image: 'https://picsum.photos/seed/leadership/400/250',
    category: 'art',
    price: 0,
    isFree: true,
    goingCount: 315,
    organizer: 'WomenLead',
    organizerAvatar: 'https://picsum.photos/seed/org3/50/50',
    latitude: 40.7128,
    longitude: -74.006,
    description: 'A gathering of inspiring women leaders sharing their journeys and insights on leadership and success.',
    attendees: [
      'https://picsum.photos/seed/a7/50/50',
      'https://picsum.photos/seed/a8/50/50',
      'https://picsum.photos/seed/a9/50/50'
    ]
  },
  {
    id: '4',
    title: 'Football Watch Party',
    date: 'Jun 20',
    time: '7:00 PM',
    fullDate: '20 June, 2023',
    fullTime: 'Friday, 7:00PM - 10:00PM',
    locationName: 'Stadium Bar',
    location: 'Stadium Bar, Bellevue',
    image: 'https://picsum.photos/seed/football/400/250',
    category: 'sports',
    price: 15,
    isFree: false,
    goingCount: 672,
    organizer: 'SportsFans',
    organizerAvatar: 'https://picsum.photos/seed/org4/50/50',
    latitude: 47.6101,
    longitude: -122.2015,
    description: 'Cheer for your favorite team with fellow fans! Big screens, drinks, and snacks available.',
    attendees: [
      'https://picsum.photos/seed/a10/50/50',
      'https://picsum.photos/seed/a11/50/50',
      'https://picsum.photos/seed/a12/50/50'
    ]
  },
  {
    id: '5',
    title: 'Art Show & Gallery Night',
    date: 'Jun 25',
    time: '6:00 PM',
    fullDate: '25 June, 2023',
    fullTime: 'Wednesday, 6:00PM - 9:00PM',
    locationName: 'Downtown Gallery',
    location: 'Downtown Gallery, LA',
    image: 'https://picsum.photos/seed/artshow/400/250',
    category: 'art',
    price: 25,
    isFree: false,
    goingCount: 145,
    organizer: 'ArtCollective',
    organizerAvatar: 'https://picsum.photos/seed/org5/50/50',
    latitude: 34.0522,
    longitude: -118.2437,
    description: 'Explore the latest contemporary art pieces from local artists. Wine and cheese will be served.',
    attendees: [
      'https://picsum.photos/seed/a13/50/50',
      'https://picsum.photos/seed/a14/50/50',
      'https://picsum.photos/seed/a15/50/50'
    ]
  },
];

export const CURRENT_USER = {
  id: 'u1',
  name: 'Ashfak Sayem',
  avatar: 'https://picsum.photos/seed/user/100/100',
  following: 346,
  followers: 120,
  about: 'Enjoy your favorite dish and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.',
};
