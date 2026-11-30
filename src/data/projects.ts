export type ProjectStatus = 'Ongoing' | 'Completed' | 'New Launch';
export type ProjectCategory = 'Residential Plots' | 'Commercial Properties';

export interface Project {
  id: string;
  slug: string;
  name: string;
  lpNumber?: string;
  location: string;
  corridor: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  heroImage: string;
  gallery: string[];
  videoUrl?: string;
  videoPoster?: string;
  shortDescription: string;
  overview: string;
  suitableFor: string;
  totalArea: string;
  unitOptions: string;
  facingOptions: string;
  approvalStatus: string;
  priceIndicator: string;
  amenities: string[];
  locationAdvantages: { landmark: string; distance: string }[];
  mapUrl: string;
  embedMapUrl: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'marina-by-vk-pinnacle',
    slug: 'marina-by-vk-pinnacle',
    name: 'MARINA – Premium MUDA Approved Layout',
    lpNumber: 'LP NO: 1101_0009_LP_MTM_2026',
    location:
      'R.S No. 120/2, Mekavanipalem Panchayat, Chilakalapudi Village, Machilipatnam North Mandal (600m from 12-Lane Port Highway)',
    corridor: 'Machilipatnam Port Growth Corridor',
    category: 'Residential Plots',
    status: 'Ongoing',
    featured: true,
    heroImage: './images/marina-3d-aerial.jpg',
    gallery: [
      './images/marina-3d-aerial.jpg',
      './images/marina-layout-plan.jpg',
      './images/site-real-4.jpg',
      './images/site-real-5.jpg',
      './images/site-real-1.jpg',
      './images/site-real-3.jpg',
    ],
    videoUrl: './videos/site-tour-2.mp4',
    videoPoster: './images/video-2-poster.jpg',
    shortDescription:
      'Premium MUDA Approved Residential & Commercial Layout (57 Plots, 135–331 Sq. Yards) just 600 metres from the 12-Lane Port Highway to Machilipatnam Port.',
    overview:
      'Proposed in R.S No. 120/2 in Mekavanipalem Panchayat, Chilakalapudi Village of Machilipatnam North Mandal, Krishna District, Marina by VK Pinnacle combines premium planning, seamless connectivity, and exceptional investment potential. Marina offers 47 residential plots (Plots 11–57) and 10 commercial plots (Plots 1–10), Ac. 0.39.5 Cts of dedicated Open Space Park Area, 40 ft & 30 ft BT roads, and walking track on both sides of every road.',
    suitableFor: 'Homebuilders, Port Corridor Investors & NRI Buyers',
    totalArea: '57 Plots • Open Space Park: Ac. 0.39.5 Cts',
    unitOptions: '135.03 to 331.37 Sq. Yards (Plots 11–57 Residential)',
    facingOptions: 'East, West, North & Corner Plots (Vaastu Planned)',
    approvalStatus: 'MUDA Approved • LP NO: 1101_0009_LP_MTM_2026',
    priceIndicator: 'Spot Registration & Bank Loans Available from Leading Banks',
    amenities: [
      'Grand Entrance Arch & 24x7 CCTV Surveillance',
      '40 ft (12.00 M) Main BT Road + Walking Track on Both Sides (52 ft ROW)',
      '30 ft (9.00 M) Internal BT Roads + Walking Track on Both Sides (42 ft ROW)',
      'Underground Drainage System',
      'Solar LED Street Lights Across All Roads',
      'Secured Compound Wall All Around the Layout',
      'Beautifully Landscaped Parks (Ac. 0.39.5 Cts) & Open Green Spaces',
      'Outdoor Gym, Fitness Zone & Kids Play Area',
    ],
    locationAdvantages: [
      { landmark: '12-Lane Port Highway', distance: '600 Metres' },
      { landmark: 'Engineering College', distance: '1 KM | 2 Min' },
      { landmark: 'Machilipatnam Port', distance: '2 KM | 3 Min' },
      { landmark: 'Medical College', distance: '3 KM | 5 Min' },
      { landmark: 'Machilipatnam Town', distance: '18 KM' },
      { landmark: 'Gudivada', distance: '40 KM | 45 Min' },
      { landmark: 'Gannavaram Airport', distance: '65 KM | 60 Min' },
      { landmark: 'Vijayawada', distance: '70 KM | 65 Min' },
    ],
    mapUrl: 'https://maps.google.com/?q=16.203896,81.179123',
    embedMapUrl:
      'https://www.google.com/maps?q=16.203896,81.179123&z=15&output=embed',
  },
  {
    id: 'marina-commercial-frontage',
    slug: 'marina-commercial-frontage',
    name: 'MARINA – Commercial Frontage Plots (1–10)',
    lpNumber: 'LP NO: 1101_0009_LP_MTM_2026',
    location: '12-Lane Port Highway Approach, Mekavanipalem, Machilipatnam',
    corridor: 'NH-216 & Port Highway Frontage',
    category: 'Commercial Properties',
    status: 'Ongoing',
    featured: true,
    heroImage: './images/project-commercial.jpg',
    gallery: [
      './images/project-commercial.jpg',
      './images/marina-layout-plan.jpg',
      './images/marina-3d-aerial.jpg',
    ],
    videoUrl: './videos/site-tour-1.mp4',
    videoPoster: './images/video-1-poster.jpg',
    shortDescription:
      'Prime commercial plots (Plots 1 to 10, 135.03–199.12 Sq. Yards) facing the 12-Lane Port Highway approach for retail showrooms, logistics offices, and banks.',
    overview:
      'Part of the MUDA-approved Marina master plan (LP NO: 1101_0009_LP_MTM_2026), Plots 1 through 10 are designated commercial plots positioned along the front belt with 30 ft & 40 ft BT road access, walking track on both sides, and direct proximity to Machilipatnam Port.',
    suitableFor: 'Retail Brands, Logistics Firms, Clinics & Commercial Investors',
    totalArea: '10 Commercial Plots (Plots 1–10)',
    unitOptions: '135.03 to 199.12 Sq. Yards (Highway-Facing & Corner)',
    facingOptions: 'Main Approach & Corner Frontage',
    approvalStatus: 'MUDA Approved • LP NO: 1101_0009_LP_MTM_2026',
    priceIndicator: 'Spot Registration & Bank Finance Available',
    amenities: [
      'Direct 40 ft & 30 ft BT Road Access + Walking Track on Both Sides',
      '600 Metres from 12-Lane Port Highway',
      'Underground Drainage System',
      'Solar Street Lights & 24x7 CCTV Surveillance',
      'Secured Compound Wall Perimeter',
    ],
    locationAdvantages: [
      { landmark: '12-Lane Port Highway', distance: '600 Metres' },
      { landmark: 'Machilipatnam Port', distance: '2 KM | 3 Min' },
      { landmark: 'Engineering College', distance: '1 KM | 2 Min' },
      { landmark: 'Medical College', distance: '3 KM | 5 Min' },
    ],
    mapUrl: 'https://maps.google.com/?q=16.203896,81.179123',
    embedMapUrl:
      'https://www.google.com/maps?q=16.203896,81.179123&z=15&output=embed',
  },
];
