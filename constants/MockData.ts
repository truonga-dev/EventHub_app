/**
 * EventHub — Event Categories & Location-Based Mock Data
 * Includes Events, Restaurants, Food Spots, Sports & Art across Vietnam & Global cities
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
  city: string;
  placeType?: 'event' | 'restaurant' | 'venue';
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
  // ─── New York, USA ──────────────────────────────────────────────
  {
    id: '1',
    title: 'International Band Music Concert',
    date: 'Jun 10',
    time: '9:00 PM',
    fullDate: '10 June, 2026',
    fullTime: 'Tuesday, 4:00PM - 9:00PM',
    locationName: 'Gala Convention Center',
    location: '36 Guild Street, New York, USA',
    city: 'New York, USA',
    placeType: 'event',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800',
    category: 'music',
    price: 120,
    isFree: false,
    goingCount: 20,
    organizer: 'Ashfak Sayem',
    organizerAvatar: 'https://i.pravatar.cc/150?img=11',
    latitude: 40.7128,
    longitude: -74.006,
    description:
      'Enjoy your favorite dishes and a lovely evening with your friends and family. Live performances from international bands and local food trucks available throughout the night.',
    attendees: [
      'https://i.pravatar.cc/100?img=1',
      'https://i.pravatar.cc/100?img=2',
      'https://i.pravatar.cc/100?img=3',
    ],
  },
  {
    id: '2',
    title: "Jo Malone London's Mother's Day Brunch",
    date: 'Jun 12',
    time: '5:30 PM',
    fullDate: '12 June, 2026',
    fullTime: 'Thursday, 5:30PM - 8:30PM',
    locationName: 'Radius Gallery Bistro',
    location: '120 Mercer St, New York, USA',
    city: 'New York, USA',
    placeType: 'restaurant',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
    category: 'food',
    price: 45,
    isFree: false,
    goingCount: 34,
    organizer: 'David Silbia',
    organizerAvatar: 'https://i.pravatar.cc/150?img=12',
    latitude: 40.7233,
    longitude: -74.0012,
    description:
      'A curated tasting brunch experience with artisanal pastries, signature floral cocktails, and acoustic lounge music in SoHo.',
    attendees: [
      'https://i.pravatar.cc/100?img=4',
      'https://i.pravatar.cc/100?img=5',
      'https://i.pravatar.cc/100?img=6',
    ],
  },
  {
    id: '3',
    title: "Women's Leadership Conference",
    date: 'Jun 15',
    time: '2:00 PM',
    fullDate: '15 June, 2026',
    fullTime: 'Monday, 2:00PM - 6:00PM',
    locationName: 'New York Convention Hall',
    location: '655 W 34th St, New York, USA',
    city: 'New York, USA',
    placeType: 'event',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    category: 'art',
    price: 0,
    isFree: true,
    goingCount: 58,
    organizer: 'Clara Tolson',
    organizerAvatar: 'https://i.pravatar.cc/150?img=15',
    latitude: 40.7575,
    longitude: -74.0021,
    description:
      'Empowering workshops, fireside chats, and networking sessions bringing together founders, designers, and engineers.',
    attendees: [
      'https://i.pravatar.cc/100?img=7',
      'https://i.pravatar.cc/100?img=8',
      'https://i.pravatar.cc/100?img=9',
    ],
  },
  {
    id: '4',
    title: 'Manhattan Street Basketball Open',
    date: 'Jun 18',
    time: '4:00 PM',
    fullDate: '18 June, 2026',
    fullTime: 'Thursday, 4:00PM - 8:00PM',
    locationName: 'West 4th Street Courts',
    location: '6th Ave & W 4th St, New York, USA',
    city: 'New York, USA',
    placeType: 'event',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800',
    category: 'sports',
    price: 25,
    isFree: false,
    goingCount: 82,
    organizer: 'Eric G. Prickett',
    organizerAvatar: 'https://i.pravatar.cc/150?img=17',
    latitude: 40.7316,
    longitude: -74.0005,
    description:
      'High-energy 3v3 streetball tournament featuring local teams, live DJ sets, and courtside food stalls.',
    attendees: [
      'https://i.pravatar.cc/100?img=10',
      'https://i.pravatar.cc/100?img=11',
      'https://i.pravatar.cc/100?img=12',
    ],
  },

  // ─── Ho Chi Minh City, Vietnam ──────────────────────────────────
  {
    id: 'vn-hcm-1',
    title: 'Saigon Indie Music Night',
    date: 'Jun 20',
    time: '7:30 PM',
    fullDate: '20 June, 2026',
    fullTime: 'Saturday, 7:30PM - 11:00PM',
    locationName: 'Nhà Văn Hóa Thanh Niên',
    location: '4 Phạm Ngọc Thạch, Q.1, Ho Chi Minh City, Vietnam',
    city: 'Ho Chi Minh City, Vietnam',
    placeType: 'event',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
    category: 'music',
    price: 18,
    isFree: false,
    goingCount: 145,
    organizer: 'Saigon Sound Collective',
    organizerAvatar: 'https://i.pravatar.cc/150?img=21',
    latitude: 10.7826,
    longitude: 106.6958,
    description:
      'Đêm nhạc Indie ngoài trời quy tụ các ban nhạc trẻ Sài Gòn, không gian chill, quầy đồ uống thủ công và check-in QR siêu nhanh.',
    attendees: [
      'https://i.pravatar.cc/100?img=21',
      'https://i.pravatar.cc/100?img=22',
      'https://i.pravatar.cc/100?img=23',
    ],
  },
  {
    id: 'vn-hcm-2',
    title: 'Bếp Mẹ Ỉn — Saigon Culinary & Street Food',
    date: 'Jun 21',
    time: '6:00 PM',
    fullDate: '21 June, 2026',
    fullTime: 'Sunday, 6:00PM - 10:00PM',
    locationName: 'Bếp Mẹ Ỉn Restaurant',
    location: '136/9 Lê Thánh Tôn, Q.1, Ho Chi Minh City, Vietnam',
    city: 'Ho Chi Minh City, Vietnam',
    placeType: 'restaurant',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800',
    category: 'food',
    price: 15,
    isFree: false,
    goingCount: 92,
    organizer: 'Saigon Foodies Club',
    organizerAvatar: 'https://i.pravatar.cc/150?img=24',
    latitude: 10.7725,
    longitude: 106.698,
    description:
      'Trải nghiệm ẩm thực Việt Nam chuẩn vị Michelin Bib Gourmand ngay cạnh chợ Bến Thành với bánh xèo, cơm chiên dừa và trà trái cây.',
    attendees: [
      'https://i.pravatar.cc/100?img=24',
      'https://i.pravatar.cc/100?img=25',
      'https://i.pravatar.cc/100?img=26',
    ],
  },
  {
    id: 'vn-hcm-3',
    title: 'Saigon Night Run & Fitness Meetup',
    date: 'Jun 24',
    time: '6:30 PM',
    fullDate: '24 June, 2026',
    fullTime: 'Wednesday, 6:30PM - 9:00PM',
    locationName: 'Công Viên Bờ Sông Sài Gòn',
    location: 'Thủ Thiêm, TP. Thủ Đức, Ho Chi Minh City, Vietnam',
    city: 'Ho Chi Minh City, Vietnam',
    placeType: 'event',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800',
    category: 'sports',
    price: 0,
    isFree: true,
    goingCount: 210,
    organizer: 'HCMC Runners',
    organizerAvatar: 'https://i.pravatar.cc/150?img=27',
    latitude: 10.7745,
    longitude: 106.7118,
    description:
      'Giải chạy cộng đồng 5KM - 10KM ngắm hoàng hôn bờ sông Sài Gòn. Miễn phí tham gia, có trạm nước và check-in/check-out QR nhận huy chương.',
    attendees: [
      'https://i.pravatar.cc/100?img=27',
      'https://i.pravatar.cc/100?img=28',
      'https://i.pravatar.cc/100?img=29',
    ],
  },
  {
    id: 'vn-hcm-4',
    title: 'The Factory Contemporary Art Exhibition',
    date: 'Jun 26',
    time: '10:00 AM',
    fullDate: '26 June, 2026',
    fullTime: 'Friday, 10:00AM - 6:00PM',
    locationName: 'The Factory Arts Centre',
    location: '15 Nguyễn Ư Dĩ, Thảo Điền, Ho Chi Minh City, Vietnam',
    city: 'Ho Chi Minh City, Vietnam',
    placeType: 'venue',
    image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800',
    category: 'art',
    price: 10,
    isFree: false,
    goingCount: 64,
    organizer: 'Thảo Điền Art Space',
    organizerAvatar: 'https://i.pravatar.cc/150?img=30',
    latitude: 10.8049,
    longitude: 106.7333,
    description:
      'Triển lãm nghệ thuật đương đại kết hợp workshop vẽ tranh và café sân vườn tại trung tâm sáng tạo Thảo Điền.',
    attendees: [
      'https://i.pravatar.cc/100?img=30',
      'https://i.pravatar.cc/100?img=31',
      'https://i.pravatar.cc/100?img=32',
    ],
  },

  // ─── Ha Noi, Vietnam ────────────────────────────────────────────
  {
    id: 'vn-hn-1',
    title: 'Phở Thìn & Old Quarter Food Walk',
    date: 'Jun 22',
    time: '5:30 PM',
    fullDate: '22 June, 2026',
    fullTime: 'Monday, 5:30PM - 9:00PM',
    locationName: 'Phố Cổ Hoàn Kiếm',
    location: '13 Lò Đúc & Phố Cổ, Ha Noi, Vietnam',
    city: 'Ha Noi, Vietnam',
    placeType: 'restaurant',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800',
    category: 'food',
    price: 12,
    isFree: false,
    goingCount: 78,
    organizer: 'Hanoi Culinary Guild',
    organizerAvatar: 'https://i.pravatar.cc/150?img=33',
    latitude: 21.0285,
    longitude: 105.8542,
    description:
      'Food tour khám phá các quán ăn trứ danh Hà Nội: Phở Thìn, Bún Chả Hàng Mành, Cà phê trứng Giảng quanh hồ Hoàn Kiếm.',
    attendees: [
      'https://i.pravatar.cc/100?img=33',
      'https://i.pravatar.cc/100?img=34',
      'https://i.pravatar.cc/100?img=35',
    ],
  },
  {
    id: 'vn-hn-2',
    title: 'Hanoi Symphony Live Concert',
    date: 'Jun 27',
    time: '8:00 PM',
    fullDate: '27 June, 2026',
    fullTime: 'Saturday, 8:00PM - 10:30PM',
    locationName: 'Nhà Hát Lớn Hà Nội',
    location: '1 Tràng Tiền, Hoàn Kiếm, Ha Noi, Vietnam',
    city: 'Ha Noi, Vietnam',
    placeType: 'event',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
    category: 'music',
    price: 35,
    isFree: false,
    goingCount: 112,
    organizer: 'Hanoi Philharmonic',
    organizerAvatar: 'https://i.pravatar.cc/150?img=36',
    latitude: 21.0243,
    longitude: 105.8576,
    description:
      'Hòa nhạc giao hưởng mùa hè tại Nhà Hát Lớn Hà Nội với những bản nhạc kinh điển và nhạc phim bất hủ.',
    attendees: [
      'https://i.pravatar.cc/100?img=36',
      'https://i.pravatar.cc/100?img=37',
      'https://i.pravatar.cc/100?img=38',
    ],
  },

  // ─── Da Nang, Vietnam ───────────────────────────────────────────
  {
    id: 'vn-dn-1',
    title: 'Hải Sản Bé Mặn & Beach Sunset Dinner',
    date: 'Jun 25',
    time: '6:00 PM',
    fullDate: '25 June, 2026',
    fullTime: 'Thursday, 6:00PM - 10:00PM',
    locationName: 'Hải Sản Bé Mặn — Mỹ Khê',
    location: 'Lô 8 Võ Nguyên Giáp, Sơn Trà, Da Nang, Vietnam',
    city: 'Da Nang, Vietnam',
    placeType: 'restaurant',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800',
    category: 'food',
    price: 22,
    isFree: false,
    goingCount: 95,
    organizer: 'Da Nang Beach Club',
    organizerAvatar: 'https://i.pravatar.cc/150?img=39',
    latitude: 16.0678,
    longitude: 108.2452,
    description:
      'Thưởng thức hải sản tươi sống bên bãi biển Mỹ Khê, kết hợp nhạc acoustic buổi tối và ưu đãi đặt bàn qua EventHub.',
    attendees: [
      'https://i.pravatar.cc/100?img=39',
      'https://i.pravatar.cc/100?img=40',
      'https://i.pravatar.cc/100?img=41',
    ],
  },

  // ─── London, UK ─────────────────────────────────────────────────
  {
    id: 'uk-lon-1',
    title: 'Borough Market Gourmet Tasting',
    date: 'Jun 28',
    time: '12:00 PM',
    fullDate: '28 June, 2026',
    fullTime: 'Sunday, 12:00PM - 5:00PM',
    locationName: 'Borough Market',
    location: '8 Southwark St, London, UK',
    city: 'London, UK',
    placeType: 'restaurant',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    category: 'food',
    price: 30,
    isFree: false,
    goingCount: 118,
    organizer: 'London Taste Collective',
    organizerAvatar: 'https://i.pravatar.cc/150?img=42',
    latitude: 51.5055,
    longitude: -0.091,
    description:
      'Sample artisan street food, specialty coffee, and gourmet cheeses from London’s oldest and most iconic food market.',
    attendees: [
      'https://i.pravatar.cc/100?img=42',
      'https://i.pravatar.cc/100?img=43',
      'https://i.pravatar.cc/100?img=44',
    ],
  },
];

export const CURRENT_USER = {
  id: 'user_1',
  name: 'Truong Dev',
  avatar: 'https://i.pravatar.cc/300?img=68',
  following: 350,
  followers: 346,
  about:
    'Enjoy your favorite dishes and a lovely time with your friends and family. Food from local food trucks will be available for purchase.',
};
