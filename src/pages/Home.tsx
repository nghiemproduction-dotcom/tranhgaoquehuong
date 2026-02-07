import { useEffect } from 'react';

// Sections
import HeroSection from '@/sections/HeroSection';
import MissionSection from '@/sections/MissionSection';
import ExperienceSection from '@/sections/ExperienceSection';
import GallerySection from '@/sections/GallerySection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import SocialFeedSection from '@/sections/SocialFeedSection';
import OrderSection from '@/sections/OrderSection';

export default function Home() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <>
      <HeroSection />
      <MissionSection />
      <ExperienceSection />
      <GallerySection />
      <TestimonialsSection />
      <SocialFeedSection />
      <OrderSection />
    </>
  );
}
