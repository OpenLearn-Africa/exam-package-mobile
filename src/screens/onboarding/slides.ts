import OnboardingImage1 from '@/assets/images/onboarding-1.png';
import OnboardingImage2 from '@/assets/images/onboarding-2.png';
import OnboardingImage3 from '@/assets/images/onboarding-3.png';
import OnboardingImage4 from '@/assets/images/onboarding-4.png';

export const onboardingSlides = [
  {
    id: '1',
    title: 'Streamlined Trading',
    description:
      'Easily exchange your cryptocurrency and gift cards with MyEcurrency. Experience hassle-free trading.',
    image: OnboardingImage1,
  },
  {
    id: '2',
    title: 'Recharge / Pay Bills',
    description: 'Buy airtime, data subscription. cableTV subscription, Pay utility bills, ',
    image: OnboardingImage2,
  },
  {
    id: '3',
    title: 'Virtual Card',
    description: 'Create Virtual Naira / Dollar card and easily complete all online payments.',
    image: OnboardingImage3,
  },

  {
    id: '4',
    title: 'Point Rewards',
    description:
      'Get rewarded for performing certain actions (Such as refer and earn, recharge, rating & review, e.t.c) on the platform.',
    image: OnboardingImage4,
  },
];

export type OnboardingSlides = typeof onboardingSlides;
