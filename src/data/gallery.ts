export type GalleryCategory =
  | 'Project Photos'
  | 'Site Progress'
  | 'Launch Events'
  | 'News & Announcements';

export interface GalleryItem {
  id: string;
  title: string;
  project: string;
  category: GalleryCategory;
  date: string;
  image: string;
  caption: string;
}

export interface VideoItem {
  id: string;
  title: string;
  project: string;
  tag: string;
  src: string;
  poster: string;
  description: string;
}

export const SITE_VIDEOS: VideoItem[] = [
  {
    id: 'vid-site-layout',
    title: 'Marina Site Layout, Boundary Wall & Road Walkthrough',
    project: 'MARINA – LP NO: 1101_0009_LP_MTM_2026',
    tag: 'Live Project Progress',
    src: './videos/site-tour-2.mp4',
    poster: './images/video-2-poster.jpg',
    description:
      'Actual on-ground footage showing boundary wall construction, internal road development, and site work in progress at Marina by VK Pinnacle.',
  },
  {
    id: 'vid-port-corridor',
    title: 'Machilipatnam Port & 12-Lane Highway Growth Corridor',
    project: '600m from Marina to Port Connecting Road',
    tag: 'Aerial Port View',
    src: './videos/site-tour-1.mp4',
    poster: './images/video-1-poster.jpg',
    description:
      'Aerial view of the Machilipatnam Port development just 2 km (3 mins) from Marina, powering rapid coastal infrastructure growth.',
  },
  {
    id: 'vid-site-avenues',
    title: 'Marina Road Formation, Plots & Compound Wall Tour',
    project: 'R.S No. 120/2 • Mekavanipalem',
    tag: 'Latest Site Video',
    src: './videos/site-tour-3.mp4',
    poster: './images/video-3-poster.jpg',
    description:
      'Latest on-ground tour showing internal road compaction, plot demarcation stones, greenery, and perimeter brick compound wall.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'MARINA 3D Master Plan & 12-Lane Highway',
    project: 'MARINA – VK Pinnacle',
    category: 'Project Photos',
    date: 'November 2026',
    image: './images/marina-3d-aerial.jpg',
    caption:
      '3D aerial master plan showing the 12-Lane Port Highway frontage, entrance arch, 57 plots, and landscaped park area.',
  },
  {
    id: 'gal-2',
    title: 'Official 57-Plot Layout Plan (R.S No. 120/2)',
    project: 'MARINA – LP NO: 1101_0009_LP_MTM_2026',
    category: 'Project Photos',
    date: 'November 2026',
    image: './images/marina-layout-plan.jpg',
    caption:
      'MUDA-approved layout showing Plots 1–10 Commercial, Plots 11–57 Residential, 40 ft & 30 ft BT roads, and Open Space Park (Ac. 0.39.5 Cts).',
  },
  {
    id: 'gal-3',
    title: 'Graded Internal Road & Plot Demarcation',
    project: 'MARINA – VK Pinnacle',
    category: 'Site Progress',
    date: 'November 2026',
    image: './images/site-real-4.jpg',
    caption:
      'On-site internal road formation, compound wall perimeter, and demarcated green plots in Chilakalapudi Village.',
  },
  {
    id: 'gal-4',
    title: 'Underground Drainage & Road Formation',
    project: 'MARINA – VK Pinnacle',
    category: 'Site Progress',
    date: 'November 2026',
    image: './images/site-real-3.jpg',
    caption:
      'Active drainage channel construction, aggregate spreading, and secured brick boundary wall on site.',
  },
  {
    id: 'gal-5',
    title: 'Wide Internal Avenue & Compound Wall',
    project: 'MARINA – VK Pinnacle',
    category: 'Site Progress',
    date: 'November 2026',
    image: './images/site-real-5.jpg',
    caption:
      'Completed perimeter compound wall and wide graded avenue road inside the layout.',
  },
  {
    id: 'gal-6',
    title: 'Site Road Compaction & Curb Works',
    project: 'MARINA – VK Pinnacle',
    category: 'Site Progress',
    date: 'November 2026',
    image: './images/site-real-2.jpg',
    caption:
      'On-ground civil works and road compaction photographed on site at Marina.',
  },
];

export const ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    date: '25 Nov 2026',
    tag: 'MUDA Approved',
    title: 'Marina Layout Approved – LP NO: 1101_0009_LP_MTM_2026',
    summary:
      'Spot registration and bank loans from all leading banks are now open for Residential Plots (11–57) and Commercial Plots (1–10).',
  },
  {
    id: 'ann-2',
    date: '15 Nov 2026',
    tag: 'Live Progress',
    title: 'Boundary Wall, Drainage & Internal Road Works Progressing Rapidly',
    summary:
      'On-ground compound wall construction, drainage channels, and 40 ft / 30 ft internal road formation are actively underway at R.S No. 120/2.',
  },
  {
    id: 'ann-3',
    date: '01 Nov 2026',
    tag: 'Port Connectivity',
    title: 'Just 600 Metres from the 12-Lane Port Highway',
    summary:
      'Marina sits 2 km (3 mins) from Machilipatnam Port, 1 km from Engineering College, and 3 km from Medical College.',
  },
];
