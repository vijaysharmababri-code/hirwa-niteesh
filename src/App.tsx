import React, { useState, useEffect } from 'react';
import { OpeningScreen } from '@/sections/OpeningScreen';
import { HeroSection } from '@/sections/HeroSection';
import { LoveStorySection } from '@/sections/LoveStorySection';
import { CountdownSection } from '@/sections/CountdownSection';
import { EventsSection } from '@/sections/EventsSection';
import { FamilyBlessingsSection } from '@/sections/FamilyBlessingsSection';
import { VenueSection } from '@/sections/VenueSection';
import { RsvpSection } from '@/sections/RsvpSection';
import { FooterSection } from '@/sections/FooterSection';
import { PetalsOverlay } from '@/components/animations/PetalsOverlay';
import { MusicPlayer } from '@/components/interactive/MusicPlayer';
import { weddingData } from '@/data/weddingData';

export const App: React.FC = () => {
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const autoOpened = urlParams?.get('opened') === 'true';

  const [opened, setOpened] = useState<boolean>(autoOpened);

  useEffect(() => {
    document.title = `${weddingData.couple.bride.name} & ${weddingData.couple.groom.name} - Wedding Invitation`;
  }, []);

  const scrollToInvitation = () => {
    document.getElementById('invitation')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return (
    <div className="relative min-h-dvh selection:bg-rose-500/20 selection:text-rose-900">
      {/* Floating Flower Petals and Sparkles */}
      <PetalsOverlay count={36} />

      {/* Background Audio with Floating Controls */}
      <MusicPlayer play={opened} src={weddingData.assets.musicTrack} />

      {!autoOpened && (
        <OpeningScreen onFinished={() => setOpened(true)} onContinue={scrollToInvitation} />
      )}

      {opened && (
        <main id="invitation" className="relative animate-fade-in w-full min-h-screen bg-beach-vertical">
          <LoveStorySection />

          {/* Scratch-to-reveal Save the Date & Countdown Timer */}
          <CountdownSection />

          {/* Hero Section */}
          <HeroSection />

          {/* Detailed Events Schedule */}
          <EventsSection />

          {/* Family & Elders Blessings */}
          <FamilyBlessingsSection />

          {/* Destination Venue & Google Map */}
          <VenueSection />

          {/* Interactive RSVP & Wishes */}
          <RsvpSection />

          {/* Footer */}
          <FooterSection />
        </main>
      )}
    </div>
  );
};

export default App;
