
import React from 'react';
import { Droplet, ShieldCheck, Thermometer, Zap, ClipboardCheck, Sparkles } from 'lucide-react';
import { Service, PricingTier, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'clean',
    title: 'Regular Pool Cleaning',
    description: 'Weekly or fortnightly skimming, vacuuming, and brushing to keep your pool crystal clear.',
    icon: <Sparkles className="w-8 h-8 text-sky-500" />
  },
  {
    id: 'chem',
    title: 'Chemical Balancing',
    description: 'Expert water testing and precise chemical adjustments for a safe swimming environment.',
    icon: <Droplet className="w-8 h-8 text-sky-500" />
  },
  {
    id: 'green',
    title: 'Green Pool Recovery',
    description: 'Specialized treatments to bring even the swampiest pools back to life within days.',
    icon: <ShieldCheck className="w-8 h-8 text-sky-500" />
  },
  {
    id: 'equip',
    title: 'Equipment Checks',
    description: 'Routine inspections of pumps, filters, and chlorinators to prevent costly breakdowns.',
    icon: <Zap className="w-8 h-8 text-sky-500" />
  },
  {
    id: 'servicing',
    title: 'One-off Servicing',
    description: 'Perfect for pre-party refreshes or post-storm cleanups whenever you need us.',
    icon: <ClipboardCheck className="w-8 h-8 text-sky-500" />
  },
  {
    id: 'seasonal',
    title: 'Seasonal Prep',
    description: 'Prepare your pool for the summer rush or winterize it to protect your investment.',
    icon: <Thermometer className="w-8 h-8 text-sky-500" />
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic Pool Care',
    price: '???',
    features: [
      'Weekly or fortnightly cleaning',
      'Skimming & debris removal',
      'Basic chemical check',
      'Water level monitoring',
      'Email service report'
    ]
  },
  {
    id: 'standard',
    name: 'Standard Pool Care',
    price: '???',
    isPopular: true,
    features: [
      'Full pool vacuum & brushing',
      'Water testing & balancing',
      'Equipment inspection',
      'Monthly performance report',
      'Chemicals included (up to limit)',
      'Priority scheduling'
    ]
  },
  {
    id: 'premium',
    name: 'Premium Pool Care',
    price: '???',
    features: [
      'Everything in Standard',
      'Green pool prevention guarantee',
      'Seasonal deep clean',
      'Equipment performance optimization',
      'Salt cell cleaning',
      'Emergency support calls'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Verified Customer",
    location: "Google Review",
    text: "Fast and Awesome communication. The best pool clean we have ever had !!!!",
    rating: 5
  },
  {
    id: 2,
    name: "Catrin Timmins",
    location: "Local Guide",
    text: "I'm super happy with the work that Jesse has done for me. Standouts: communication, transparency, reliability, reasonable prices. And an awesome job! He's gone above and beyond to provide amazing customer service. Highly recommended! Thanks Jesse :)",
    rating: 5
  },
  {
    id: 3,
    name: "Gavin Lyall",
    location: "Verified Review",
    text: "Friendly and reliable. Explains what’s happening and what he does to rectify. Great service and a real nice guy",
    rating: 5
  },
  {
    id: 4,
    name: "Katie Mckay",
    location: "Verified Review",
    text: "These guys went above and beyond! Our pool was a mess! The service provided has been one of the best we have had in the last 5 years and so glad we found them! Thank you again for your impeccable service!",
    rating: 5
  },
  {
    id: 5,
    name: "Carla Preston",
    location: "Local Guide",
    text: "We are so grateful we found Jesse. He turns up on time and always does a very thorough job. He has helped us with getting our pool back to scratch and is so knowledgeable and very affordable compared to other companies",
    rating: 5
  }
];
