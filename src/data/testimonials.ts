export interface Testimonial {
  id: string;
  name: string;
  role: string;
  project: string;
  propertyType: 'Residential Plots' | 'Commercial Properties';
  rating: number;
  quote: string;
  verifiedDate: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Srinivasulu & Padmavathi G.',
    role: 'Homeowners',
    project: 'MARINA – Premium MUDA Approved Layout',
    propertyType: 'Residential Plots',
    rating: 5,
    quote:
      'From our very first site visit to spot registration, the VK Pinnacle team was completely transparent with every MUDA document. Seeing the roads and compound wall delivered on site gave us complete confidence.',
    verifiedDate: 'November 2026',
  },
  {
    id: 'test-2',
    name: 'Dr. Karthikeya Varma',
    role: 'Medical Specialist & Investor',
    project: 'MARINA – Premium MUDA Approved Layout',
    propertyType: 'Residential Plots',
    rating: 5,
    quote:
      'What stood out for me was the clarity of layout approvals (LP NO: 1101_0009_LP_MTM_2026) and the pace of road and drainage work on the ground. Being 600 metres from the 12-Lane Port Highway makes it a strong long-term investment.',
    verifiedDate: 'November 2026',
  },
  {
    id: 'test-3',
    name: 'Venkateswara Rao P.',
    role: 'Business Owner',
    project: 'MARINA – Commercial Frontage Plots (1–10)',
    propertyType: 'Commercial Properties',
    rating: 5,
    quote:
      'Finding a commercial plot with clean frontage near the Machilipatnam Port Highway approach was a priority for our business. Marina’s commercial plots checked every box.',
    verifiedDate: 'October 2026',
  },
  {
    id: 'test-4',
    name: 'Meenakshi Sundaram',
    role: 'NRI Homebuyer',
    project: 'MARINA – Premium MUDA Approved Layout',
    propertyType: 'Residential Plots',
    rating: 5,
    quote:
      'Even while living abroad, I received regular site progress photos and videos along with clear guidance from the VK Pinnacle team for my family’s site visit.',
    verifiedDate: 'November 2026',
  },
];
