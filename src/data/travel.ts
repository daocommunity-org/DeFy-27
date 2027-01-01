// Everything on /shortlisted. Checked 1 Jan 2027.
// Timings: DeFy'27 Run of Show (9 Dec 2026). Hotels: VIT Chennai's own list
// (chennai.vit.ac.in, Jan 2026), except where noted. Buses: MTC route pages (Sep 2026).
// Distances are by road to the VIT Chennai main gate. "Allow" is our planning
// estimate with waiting and traffic, not a timetable.

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
const route = (from: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent('VIT Chennai, Vandalur - Kelambakkam Road, Chennai 600127')}`

export const VIT = {
  address: 'VIT Chennai, Vandalur–Kelambakkam Road, Chennai 600127',
  map: maps('VIT Chennai, Vandalur - Kelambakkam Road, Chennai 600127'),
}

export const TIMINGS: { day: string; rows: { t: string; what: string; note?: string; hl?: boolean }[] }[] = [
  {
    day: 'Saturday 9 January',
    rows: [
      { t: '7:30 AM', what: 'Check-in opens', note: 'Be at the venue before 9:30 AM. There is no entry after that.' },
      { t: '9:30 AM', what: 'Inauguration' },
      { t: '11:00 AM', what: 'Hacking starts', hl: true },
      { t: '1:00 PM', what: 'Lunch' },
      { t: '8:30 PM', what: 'Dinner' },
      { t: 'Overnight', what: 'Hacking continues', note: 'The hall stays open all night.' },
    ],
  },
  {
    day: 'Sunday 10 January',
    rows: [
      { t: '7:30 AM', what: 'Breakfast' },
      { t: '11:00 AM', what: 'Hacking ends, submissions close', hl: true },
      { t: '12:15 PM', what: 'Top 10 announced, then lunch' },
      { t: '1:15 PM', what: 'Final pitches' },
      { t: '3:00 PM', what: 'Closing ceremony and prizes' },
      { t: '3:45 PM', what: 'Event ends', note: 'Book your train, bus or flight home for the evening.' },
    ],
  },
]

export const NEARBY = [
  { k: 'Mambakkam', v: '2 km' },
  { k: 'Kelambakkam, on OMR', v: '11 km' },
  { k: 'Vandalur station and zoo', v: '11 km' },
  { k: 'Kilambakkam bus terminus', v: '12 km' },
  { k: 'Tambaram station', v: '15 km' },
  { k: 'Chennai Airport', v: '21 km' },
]

export type From = { id: string; name: string; km: string; steps: string[]; transit: string; cab: string; map: string }

export const ROUTES: From[] = [
  {
    id: 'airport',
    name: 'Chennai Airport',
    km: '21 km',
    steps: [
      'Cross GST Road to Tirusulam railway station, opposite the airport.',
      'Take a suburban train towards Tambaram or Chengalpattu. Get down at Tambaram.',
      'Walk to the Tambaram West bus stand and take bus 515 to VIT.',
    ],
    transit: 'Allow 2 hours',
    cab: 'With luggage, take a cab straight to campus. Allow 1 hour.',
    map: route('Chennai International Airport'),
  },
  {
    id: 'egmore',
    name: 'Chennai Egmore',
    km: '44 km',
    steps: [
      'Inside Egmore station, go to the suburban platforms.',
      'Take a suburban train towards Tambaram or Chengalpattu. Get down at Tambaram.',
      'Walk to the Tambaram West bus stand and take bus 515 to VIT.',
    ],
    transit: 'Allow 2.5 hours',
    cab: 'By cab the whole way, allow 1.5 to 2 hours.',
    map: route('Chennai Egmore Railway Station'),
  },
  {
    id: 'central',
    name: 'Chennai Central',
    km: '45 km',
    steps: [
      'Use the subway to cross the road to Chennai Park station. Suburban trains to Tambaram leave from Park, not from Central.',
      'Take a train towards Tambaram or Chengalpattu. Get down at Tambaram.',
      'Walk to the Tambaram West bus stand and take bus 515 to VIT.',
    ],
    transit: 'Allow 2.5 hours',
    cab: 'By cab the whole way, allow 1.5 to 2 hours.',
    map: route('Chennai Central Railway Station'),
  },
  {
    id: 'tambaram',
    name: 'Tambaram station',
    km: '15 km',
    steps: ['If your long-distance train stops at Tambaram, get down here instead of Egmore.', 'Walk to the Tambaram West bus stand and take bus 515 to VIT.'],
    transit: 'Allow 1 hour 15 min',
    cab: 'By cab or auto, allow 45 minutes.',
    map: route('Tambaram Railway Station'),
  },
  {
    id: 'kilambakkam',
    name: 'Kilambakkam bus terminus',
    km: '12 km',
    steps: [
      'Government buses from Madurai, Trichy, Coimbatore, Salem and the south arrive here.',
      'Take an auto or a city bus to Vandalur Zoo, the next big stop north on GST Road.',
      'From the Vandalur Zoo stop, take bus 515 to VIT.',
    ],
    transit: 'Allow 1 hour 15 min',
    cab: 'The easier option: a cab or auto straight to campus. Allow 40 minutes.',
    map: route('Kilambakkam Bus Terminus, Chennai'),
  },
  {
    id: 'koyambedu',
    name: 'Koyambedu bus stand',
    km: '38 km',
    steps: [
      'Buses from Bengaluru arrive here. Take the metro to St. Thomas Mount.',
      'Change to a suburban train towards Tambaram or Chengalpattu. Get down at Tambaram.',
      'Walk to the Tambaram West bus stand and take bus 515 to VIT.',
    ],
    transit: 'Allow 2.5 hours',
    cab: 'By cab the whole way, allow 1.5 hours.',
    map: route('Koyambedu Bus Terminus, Chennai'),
  },
]

export const BUSES = [
  { n: '515', from: 'Tambaram West', to: 'Mamallapuram', board: 'Tambaram West, Perungalathur, Vandalur Zoo, Kelambakkam', hl: true },
  { n: '515CT', from: 'Tambaram West', to: 'Kelambakkam', board: 'Tambaram West, Perungalathur, Vandalur Zoo, Kelambakkam' },
  { n: '555G', from: 'Sholinganallur', to: 'Guduvanchery', board: 'Sholinganallur, Navalur, Vandalur Zoo, Guduvanchery' },
  { n: '566', from: 'Kundrathur', to: 'Thiruporur', board: 'Pallavaram, Chromepet, Tambaram, Kelambakkam' },
]

export const HOTELS = [
  // Not on VIT's list: address from hotel directories.
  { name: 'Waves Residency', where: 'Keelakottaiyur, opposite VIT Chennai', km: 'Opposite campus', note: 'Small, about 17 rooms. Not on VIT’s own list, so check before you pay.', map: maps('Waves Residency, Keelakottaiyur, Chennai 600127') },
  { name: 'Hotel Southern Residency', where: 'Kovalam Road, Kelambakkam', km: '9.5 km', tel: '044 4741 5000', map: maps('Hotel Southern Residency, Kovalam Road, Kelambakkam') },
  { name: 'Kalyan Hometel', where: 'GST Road, Vandalur', km: '10 km', tel: '+91 78120 09999', map: maps('Kalyan Hometel, GST Road, Vandalur, Chennai') },
  { name: 'Hotel SRR Grand', where: 'GST Road, Vandalur, opposite the zoo', km: 'About 11 km', tel: '044 2275 0095', map: maps('Hotel SRR Grand, GST Road, Vandalur, Chennai') },
  { name: 'Regenta Central RS', where: 'OMR, near the Navalur toll gate', km: 'About 11 km', map: maps('Regenta Central RS, OMR, Navalur, Chennai') },
]
export const HOTELS_MORE = maps('hotels near VIT Chennai')
