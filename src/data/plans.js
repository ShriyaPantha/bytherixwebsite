import { Rocket, Crown, Users } from 'lucide-react';

export const PLANS = [
  {
    id: 'basic',
    icon: Rocket,
    name: 'Basic Plan',
    accent: 'bg-[#f4ede0] text-[#b5772e]',
    description:
      'We want what works for you. With Bytherix, you get to decide the inclusion and details of your service plan. Just envision it, and we\u2019ll deliver it.',
  },
  {
    id: 'premium',
    icon: Crown,
    name: 'Premium Plan',
    accent: 'bg-[#e3edf9] text-brand-navy-700',
    description:
      'We want what works for you. With Bytherix, you get to decide the inclusion and details of your service plan. Just envision it, and we\u2019ll deliver it.',
  },
  {
    id: 'group',
    icon: Users,
    name: 'Group Plan',
    accent: 'bg-[#fbe6e7] text-brand-red-500',
    description:
      'We want what works for you. With Bytherix, you get to decide the inclusion and details of your service plan. Just envision it, and we\u2019ll deliver it.',
  },
];
