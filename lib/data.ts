export const ACADEMY = {
  name: 'Young Warriors Cricket Club',
  shortName: 'Young Warriors CC',
  established: 2025,
  tagline: 'Learn • Play • Earn',
  emails: ['youngwarrioirscc@proton.me', 'youngwarrioirs2025@gmail.com'],
  phones: ['7004088043', '7004199776'],
  whatsapp: '7004199776',
  social: {
    instagram: 'https://instagram.com/youngwarrioirscricketclub',
    youtube: 'https://youtube.com/@youngwarrioirscc',
  },
  location: {
    address: 'Nerori, Jharkhand, India',
    lat: 23.3441,
    lng: 85.3096,
  },
}

export const STATS = [
  { label: 'Players Trained', value: 20, suffix: '+' },
  { label: 'Matches Played', value: 47, suffix: '+' },
  { label: 'Expert Coaches', value: 3, suffix: '' },
  { label: 'Training Hours', value: 500, suffix: '+' },
]

export const COACHES = [
  {
    id: 1,
    name: 'Chandrakant Mahto',
    role: 'Head Coach',
    type: 'full-time',
    specialization: 'Batting & Strategy',
    experience: '12 years',
    bio: 'Veteran cricketer with over a decade of coaching experience, specializing in youth batting development and match strategy.',
    image: 'assets/img/chandkantmahto.png',
    achievements: ['District Level Player', 'Youth Development Expert', 'Tournament Coach'],
    contact: '7004088043',
  },
  {
    id: 2,
    name: 'Vishnu Swansi',
    role: 'Fitness Trainer',
    type: 'full-time',
    specialization: 'Physical Conditioning & Agility',
    experience: '8 years',
    bio: 'Certified fitness trainer focused on cricket-specific conditioning, speed work, and injury prevention for young athletes.',
    image: null,
    achievements: ['Sports Science Certified', 'IKL Level I', 'Youth Fitness Specialist'],
    contact: '7004199776',
  },
  {
    id: 3,
    name: 'Buddeshwar Munda',
    role: 'Batting Coach',
    type: 'part-time',
    specialization: 'Batting Techniques & Power Hitting',
    experience: '10 years',
    bio: 'Former district cricketer with exceptional batting credentials, providing specialized batting coaching with focus on technique and power hitting.',
    image: null,
    achievements: ['State Top Scorer', 'Batting Technique Expert', 'Power Hitting Specialist'],
    contact: null,
  },
]

export const PROGRAMS = [
  {
    id: 'u8',
    title: 'Under 8',
    subtitle: 'Junior Foundation',
    ageGroup: 'Up to 8 years',
    locations: ['Kasturba', 'Mura', 'Nerori (2 days/week)'],
    description: 'Foundation program building cricket fundamentals, motor skills, and love for the game through fun-based learning.',
    duration: '3 months',
    fees: { admission: 2500, monthly: 500 },
    skills: ['Basic Batting', 'Catching', 'Running', 'Fielding'],
    level: 'Beginner',
    color: 'green',
    capacity: 20,
    enrolled: 16,
    highlights: ['Fun-based learning', 'Soft ball cricket', 'Team activities', 'Basic fitness'],
  },
  {
    id: 'u15',
    title: 'Under 15',
    subtitle: 'Youth Development',
    ageGroup: '9 – 15 years',
    locations: ['Mura', 'Nerori (2 days/week)'],
    description: 'Structured skill development program covering all aspects of cricket with emphasis on technique and tactical understanding.',
    duration: '6 months',
    fees: { admission: 2500, monthly: 500 },
    skills: ['Batting Technique', 'Bowling Action', 'Fielding', 'Wicket Keeping'],
    level: 'Intermediate',
    color: 'gold',
    capacity: 25,
    enrolled: 20,
    highlights: ['Video analysis', 'Match practice', 'Tournament participation', 'Fitness training'],
  },
  {
    id: 'above15',
    title: 'Above 15',
    subtitle: 'Elite Performance',
    ageGroup: '15+ years',
    locations: ['Nerori'],
    description: 'Advanced coaching program for serious cricketers aiming for district and state level competitions.',
    duration: '12 months',
    fees: { admission: 2500, monthly: 500 },
    skills: ['Advanced Batting', 'Pace/Spin Bowling', 'Leadership', 'Mental Toughness'],
    level: 'Advanced',
    color: 'charcoal',
    capacity: 20,
    enrolled: 18,
    highlights: ['District trial prep', 'State academy pathway', 'Match analytics', 'Nutrition guidance'],
  },
]

export const FEES = {
  admission: 2500,
  monthly: 500,
  transport: {
    under5km: 300,
    above5km: 500,
  },
  dress: {
    white: 1000,
    academy: 1500,
  },
}

export const SCHEDULE = {
  daily: {
    label: 'Weekdays',
    days: 'Monday – Saturday',
    time: '4:00 PM – 6:00 PM',
    type: 'Evening',
    activities: ['Batting Practice', 'Bowling Nets', 'Fielding Drills', 'Fitness'],
  },
  sunday: {
    label: 'Sunday',
    days: 'Sunday',
    time: '6:00 AM – 9:00 AM',
    type: 'Morning',
    activities: ['Match Practice', 'Full Game Simulation', 'Team Strategy', 'Recovery'],
  },
}

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Parent of Arjun Sharma (Under 15)',
    text: 'My son has improved tremendously since joining. The coaches are dedicated and the training structure is excellent. Highly recommend!',
    rating: 5,
    joined: '2025',
  },
  {
    id: 2,
    name: 'Priya Mahto',
    role: 'Parent of Vikram Mahto (Under 8)',
    text: 'The academy provides a safe, fun environment for kids to learn cricket. Chandrakant sir is patient and encouraging with the young ones.',
    rating: 5,
    joined: '2025',
  },
  {
    id: 3,
    name: 'Suresh Kumar',
    role: 'Player (Above 15 Program)',
    text: 'The fitness training here is world-class. Vishnu sir pushed me to new limits. I made it to the district trials thanks to this academy.',
    rating: 5,
    joined: '2025',
  },
  {
    id: 4,
    name: 'Anjali Devi',
    role: 'Parent of Rohan Kumar (Under 15)',
    text: 'Affordable fees, professional coaches, and great facilities. Young Warriors is the best cricket academy in the region.',
    rating: 5,
    joined: '2025',
  },
  {
    id: 5,
    name: 'Manoj Munda',
    role: 'Player (Above 15 Program)',
    text: 'Buddeshwar sir transformed my batting technique completely. The part-time sessions are very focused and high quality.',
    rating: 5,
    joined: '2025',
  },
]

export const FACILITIES = [
  { icon: 'bat', title: 'Batting Nets', desc: 'Professional batting cages with varied pitch conditions' },
  { icon: 'ground', title: 'Practice Ground', desc: 'Well-maintained turf and outfield for match practice' },
  { icon: 'fitness', title: 'Fitness Zone', desc: 'Cricket-specific conditioning equipment and open gym area' },
  { icon: 'video', title: 'Video Analysis', desc: 'Performance recording and playback for technique improvement' },
  { icon: 'kit', title: 'Equipment Store', desc: 'Quality cricket gear available for purchase or loan' },
  { icon: 'medical', title: 'First Aid', desc: 'Trained first aid support during all training sessions' },
]

export const MOCK_PLAYERS = [
  { id: 1, name: 'Dipesh Kumar', age: 14, role: 'Batsman', group: 'Under 15', location: 'Nerori', rank: 1 },
  { id: 2, name: 'Roshan Bagti', age: 14, role: 'All-Rounder', group: 'Under 15', location: 'Nerori', rank: 2 },
  { id: 3, name: 'Ashish Kumar Mahto', age: 14, role: 'Wicket Kepper', group: 'Above 15', location: 'Nerori', rank: 3 },
  { id: 4, name: 'Pawan Mahto', age: 11, role: 'Batsman', group: 'Under 15', location: 'Kasturba', rank: 4 },
  { id: 5, name: 'Roshan Gorai', age: 12, role: 'bowler', group: 'Under 15', location: 'Nerori', rank: 5 },
  { id: 6, name: 'Aanand Mandal', age: 15, role: 'All-Rounder', group: 'under 15', location: 'Nerori', rank: 6 },
  { id: 7, name: 'Shankar', age: 15, role: 'All-Rounder', group: 'Under 15', location: 'Nerori', rank: 7 },
  { id: 8, name: 'Aryan Raj', age: 14, role: 'Batsman', group: 'Under 15', location: 'MuNerorira', rank: 8 },
  { id: 9, name: 'MD anas', age: 8, role: 'Batsmen', group: 'under 15', location: 'Nerori', rank: 9 },
  { id: 10, name: 'Arjun', age: 8, role: 'Batsman', group: 'Under 15', location: 'Nerori', rank: 10 },
  { id: 11, name: 'Kunal', age: 15, role: 'Bowler', group: 'Abunderove 15', location: 'Nerori', rank: 11 },
  { id: 12, name: 'Ashish', age: 14, role: 'Batsmen', group: 'Under 8', location: 'Kasturba', rank: 12 },
]

export const RANKINGS = {
  batting: [
    { rank: 1, name: 'Dipesh Kumar', group: 'U15', score: 94.7, matches: 12, avg: 47.3, badge: 'gold' },
    { rank: 2, name: 'Roshan Bagti', group: 'U15', score: 91.2, matches: 18, avg: 43.8, badge: 'silver' },
    { rank: 3, name: 'Shankar', group: 'U15', score: 87.4, matches: 10, avg: 38.2, badge: 'bronze' },
    { rank: 4, name: 'Arjun', group: 'U8', score: 82.1, matches: 8, avg: 31.0, badge: null },
    { rank: 5, name: 'Ashish Kumar Mahto', group: 'U15', score: 79.8, matches: 15, avg: 28.4, badge: null },
  ],
  bowling: [
    { rank: 1, name: 'Roshan Bagti', group: 'A15', score: 96.1, matches: 18, wickets: 34, avg: 14.2, badge: 'gold' },
    { rank: 2, name: 'Roshan Gorai', group: 'U15', score: 89.3, matches: 12, wickets: 21, avg: 18.7, badge: 'silver' },
    { rank: 3, name: 'Dipesh kumar', group: 'A15', score: 85.7, matches: 15, wickets: 19, avg: 21.3, badge: 'bronze' },
    { rank: 4, name: 'Ashish kumar Mahto', group: 'U15', score: 78.4, matches: 10, wickets: 14, avg: 24.1, badge: null },
    { rank: 5, name: 'Pawan Mahto', group: 'U8', score: 71.2, matches: 8, wickets: 11, avg: 28.9, badge: null },
  ],
  fielding: [
    { rank: 1, name: 'Dipesh Kumar', group: 'U15', score: 92.4, matches: 10, catches: 12, badge: 'gold' },
    { rank: 2, name: 'Pawan Mahto', group: 'AU5', score: 88.6, matches: 18, catches: 18, badge: 'silver' },
    { rank: 3, name: 'Ashish Kumar Mahto', group: 'U15', score: 84.1, matches: 10, catches: 8, badge: 'bronze' },
    { rank: 4, name: 'Aryan Raj', group: 'U15', score: 79.3, matches: 12, catches: 9, badge: null },
    { rank: 5, name: 'Kunal', group: 'U15', score: 75.8, matches: 16, catches: 11, badge: null },
  ],
  discipline: [
    { rank: 1, name: 'Dipesh Kumar', group: 'U15', score: 98.4, attendance: '100%', badge: 'gold' },
    { rank: 2, name: 'Ashish Kuamr Mahto', group: 'U15', score: 96.2, attendance: '98%', badge: 'silver' },
    { rank: 3, name: 'Ashish', group: 'A15', score: 94.7, attendance: '96%', badge: 'bronze' },
    { rank: 4, name: 'Shankar', group: 'U15', score: 91.3, attendance: '94%', badge: null },
    { rank: 5, name: 'TBC', group: 'TBC', score: null, attendance: null, badge: null },
  ],
}

export const FAQS = [
  {
    q: 'What age groups do you accept?',
    a: 'We accept players from age 5 onwards. Programs are structured for Under 8, Under 15, and Above 15 age groups.',
  },
  {
    q: 'What are the training timings?',
    a: 'Weekday sessions run from 4:00 PM to 6:00 PM, and Sunday sessions are from 6:00 AM to 9:00 AM.',
  },
  {
    q: 'Is transport available?',
    a: 'Yes, transport is available at ₹300/month for distances under 5km and ₹500/month for longer distances.',
  },
  {
    q: 'What equipment do I need?',
    a: 'Basic cricket gear (bat, L guard, gloves, helmet) is required. We also offer academy dress (₹1500) and white dress (₹1000) for purchase.',
  },
  {
    q: 'Are there any trial sessions available?',
    a: 'Yes, we offer one free trial session before registration. Contact us on WhatsApp to schedule yours.',
  },
  {
    q: 'Do you participate in tournaments?',
    a: 'Absolutely. Players from all age groups participate in local, district, and state-level tournaments throughout the year.',
  },
  {
    q: 'What is the registration fee?',
    a: 'The one-time admission fee is ₹2,500 and monthly fee is ₹500. There are no hidden charges.',
  },
  {
    q: 'Can girls join the academy?',
    a: 'Yes! We welcome players of all genders. We have a growing female cricket program as well.',
  },
]

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/coaches', label: 'Coaches' },
  { href: '/schedule', label: 'Schedule' },
  { href: '/fees', label: 'Fees' },
  { href: '/players', label: 'Players' },
  { href: '/rankings', label: 'Rankings' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]
