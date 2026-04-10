export const SITE = {
  name: 'Ironcore Fitness',
  tagline: 'Coached training · Lekki, Lagos',
  phoneDisplay: '0811 207 5017',
  phoneHref: 'tel:+2348112075017',
  whatsappHref: 'https://wa.me/2348112075017',
  email: 'basseyobeys@gmail.com',
  addressLine1: '12 Admiralty Way',
  addressLine2: 'Lekki Phase 1, Lagos',
  mapSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=12+Admiralty+Way+Lekki+Phase+1+Lagos+Nigeria',
  /** Google Maps embed (no API key) — query matches gym address. */
  mapEmbedUrl:
    'https://maps.google.com/maps?q=12+Admiralty+Way+Lekki+Phase+1+Lagos+Nigeria&output=embed',
} as const

export const NAV_LINKS = [
  { href: '#programs', label: 'Programs' },
  { href: '#trainers', label: 'Trainers' },
  { href: '#results', label: 'Results' },
  { href: '#pricing', label: 'Membership' },
  { href: '#location', label: 'Find us' },
] as const

export const SOCIAL_STATS = [
  { value: '500+', label: 'Members coached' },
  { value: '5+', label: 'Years in Lagos' },
  { value: '3', label: 'Coaches on the floor' },
  { value: '91%', label: 'Still training at 6 months' },
] as const

export const TESTIMONIALS = [
  {
    quote:
      'Fifteen kilos down in twelve weeks. The coaches stay on you—in a good way. Miss a session and someone checks in.',
    name: 'Chinedu A.',
    detail: 'Member · commutes from VI',
  },
  {
    quote:
      'I wanted strength, not another “burn” class. Here you get a real program, real weights, and eyes on your form.',
    name: 'Amaka O.',
    detail: 'Fat loss track · 8 months',
  },
  {
    quote:
      'Equipment is maintained, floor is organised, music isn’t deafening. It feels like a serious gym, not a photoshoot.',
    name: 'Tunde M.',
    detail: 'Member · 3 years',
  },
] as const

export const PROGRAMS = [
  {
    code: '01',
    title: 'Strength Training',
    level: 'All levels',
    description:
      'Barbell work that respects progression: squat, bench, deadlift, overhead. Loads move up when form holds—not when the calendar says so.',
  },
  {
    code: '02',
    title: 'Fat Loss',
    level: 'Structured intensity',
    description:
      'Conditioning blocks, carries, and sled work paired with simple nutrition guardrails. We track measurements and attendance, not hype.',
  },
  {
    code: '03',
    title: 'Personal Coaching',
    level: 'By appointment',
    description:
      'One coach, one ledger. Program written for your schedule, your injuries, and your targets—checked every week in person.',
  },
] as const

export const TRAINERS = [
  {
    name: 'Emeka Okafor',
    specialty: 'Strength & powerlifting',
    bio: 'Eight years coaching. Former competitive lifter. Quiet on hype, loud on positions and attempts.',
  },
  {
    name: 'Adaeze Nwosu',
    specialty: 'Fat loss & conditioning',
    bio: 'Combines floor work with portion habits that survive Lagos traffic and late meetings.',
  },
  {
    name: 'Kola Adeyemi',
    specialty: 'Personal training & mobility',
    bio: 'Starts beginners right and keeps experienced athletes moving after tweaks and travel breaks.',
  },
] as const

export const TRANSFORMATIONS = [
  {
    name: 'Ngozi E.',
    stat: '−10 kg',
    window: '12 weeks',
    note: 'Fat loss program, four floor sessions weekly with Coach Adaeze.',
  },
  {
    name: 'Femi B.',
    stat: '200 kg',
    window: 'Deadlift · 6 months',
    note: 'Started at 120 kg. Small weekly jumps, video checks between sessions.',
  },
  {
    name: 'Yemi S.',
    stat: 'First PR',
    window: '90 days',
    note: 'New to barbells. Personal coaching twice a week until habits stuck.',
  },
  {
    name: 'Ola D.',
    stat: '4 sizes',
    window: '12-week block',
    note: 'HIIT plus kitchen structure—no meal-replacement shakes.',
  },
] as const

export const PRICING = [
  {
    name: 'Monthly',
    price: '₦25,000',
    period: 'per month',
    description: 'Full floor access. Cancel with 30 days notice.',
    features: [
      'Access Mon–Sun during posted hours',
      'Racks, plates, conditioning kit',
      'Locker room & showers',
      'Two group sessions weekly',
    ],
    cta: 'Join now',
    highlighted: false,
  },
  {
    name: 'Quarterly',
    price: '₦60,000',
    period: 'every 3 months',
    description: 'Same access, better rate if you commit to the quarter.',
    features: [
      'Everything in Monthly',
      'Unlimited group sessions',
      'One personal session each month',
      'WhatsApp check-in with a coach',
    ],
    cta: 'Join now',
    highlighted: true,
  },
  {
    name: 'Personal coaching',
    price: '₦80,000',
    period: 'per month',
    description: 'For people who want the plan written around their diary.',
    features: [
      'Four 1-on-1 sessions monthly',
      'Program updates as you progress',
      'Nutrition targets you can hit in Lagos',
      'Priority booking for peak hours',
    ],
    cta: 'Join now',
    highlighted: false,
  },
] as const

export const HOURS = [
  { day: 'Monday – Friday', hours: '6:00 AM – 10:00 PM' },
  { day: 'Saturday', hours: '7:00 AM – 6:00 PM' },
  { day: 'Sunday', hours: '8:00 AM – 2:00 PM' },
] as const
