import { Service, Doctor, Testimonial, NavItem, ComparisonImage, GalleryItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, whitening, and aesthetic bonding.',
    icon: 'Sparkles'
  },
  {
    id: '2',
    title: 'Dental Implants',
    description: 'Permanent, natural-looking solutions for missing teeth.',
    icon: 'Anchor'
  },
  {
    id: '3',
    title: 'Orthodontics',
    description: 'Clear aligners and braces for children and adults.',
    icon: 'AlignJustify'
  },
  {
    id: '4',
    title: 'General Hygiene',
    description: 'Routine checkups and cleaning to prevent future issues.',
    icon: 'ShieldCheck'
  },
  {
    id: '5',
    title: 'Pediatric Dentistry',
    description: 'Gentle care specialized for the little ones.',
    icon: 'Smile'
  },
  {
    id: '6',
    title: 'Emergency Care',
    description: 'Same-day appointments for urgent dental needs.',
    icon: 'Zap'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Elena Vasquez',
    role: 'Lead Dentist',
    experience: '15+ Years',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2340&auto=format&fit=crop'
  },
  {
    id: 'd2',
    name: 'Dr. James Chen',
    role: 'Orthodontist',
    experience: '12+ Years',
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2664&auto=format&fit=crop'
  },
  {
    id: 'd3',
    name: 'Dr. Sarah Miller',
    role: 'Pediatric Specialist',
    experience: '18+ Years',
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2340&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "The team at Lumina didn't just fix my teeth; they changed how I feel about dental care entirely.",
    author: "Margaret H.",
    detail: "Veneers Patient"
  },
  {
    id: 't2',
    quote: "Professionalism wrapped in genuine warmth. The clinic feels more like a spa than a medical facility.",
    author: "David K.",
    detail: "Routine Checkup"
  },
  {
    id: 't3',
    quote: "Dr. Vasquez explained every step. I felt completely safe and the results are amazing.",
    author: "Sophia L.",
    detail: "Invisalign"
  },
  {
    id: 't4',
    quote: "I used to be terrified of the dentist. Lumina's sedation options and gentle staff changed everything.",
    author: "Michael R.",
    detail: "Anxiety Care"
  },
  {
    id: 't5',
    quote: "The attention to detail is unmatched. My implants look and feel exactly like my natural teeth.",
    author: "Emma W.",
    detail: "Dental Implants"
  },
  {
    id: 't6',
    quote: "Best pediatric experience for my twins. They actually look forward to their appointments now!",
    author: "Sarah J.",
    detail: "Family Dentistry"
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1762625570087-6d98fca29531?q=80&w=2600&auto=format&fit=crop',
    alt: 'Modern Reception Area',
    className: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1596740926849-2d473dee8d60?q=80&w=2600&auto=format&fit=crop',
    alt: 'Treatment Room',
    className: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1762625570087-6d98fca29531?q=80&w=2600&auto=format&fit=crop',
    alt: 'Waiting Lounge',
    className: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1675526607070-f5cbd71dde92?q=80&w=2600&auto=format&fit=crop',
    alt: 'Consultation Area',
    className: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1684607632599-748b1792a116?q=80&w=2600&auto=format&fit=crop',
    alt: 'Patient Care',
    className: 'md:col-span-1 md:row-span-1'
  }
];

export const COMPARISON_DATA: ComparisonImage = {
  // Using the SAME high-quality image for both to ensure perfect facial alignment.
  // The 'BeforeAfter' component applies a CSS filter to the 'before' image to simulate the difference.
  before: 'https://images.unsplash.com/photo-1758710199830-a679965cdbf4?q=80&w=2600&auto=format&fit=crop',
  after: 'https://images.unsplash.com/photo-1758710199830-a679965cdbf4?q=80&w=2600&auto=format&fit=crop',
  label: 'Smile Makeover'
};

export const CONTACT_INFO = {
  address: "128 Collins Street, Melbourne VIC 3000",
  phone: "+61 3 9000 1234",
  email: "care@luminadental.com",
  timings: "Mon-Fri: 8am — 6pm | Sat: 9am — 1pm"
};