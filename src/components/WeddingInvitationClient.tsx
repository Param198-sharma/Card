"use client";

import React, { useState } from "react";
import { InvitationEnvelope } from "@/components/Envelope/InvitationEnvelope";
import { NavbarAndBackToTop } from "@/components/Navigation/NavbarAndBackToTop";
import { HeroSection } from "@/components/Hero/HeroSection";
import { CountdownSection } from "@/components/Countdown/CountdownSection";
import { OurStorySection } from "@/components/OurStory/OurStorySection";
import { EventsSection } from "@/components/Events/EventsSection";
import { GallerySection } from "@/components/Gallery/GallerySection";
import { VenueSection } from "@/components/Venue/VenueSection";
import { DressCodeSection } from "@/components/DressCode/DressCodeSection";
import { RsvpSection } from "@/components/RSVP/RsvpSection";
import { GuestbookSection } from "@/components/Guestbook/GuestbookSection";
import { ShareAndCalendarSection } from "@/components/Share/ShareAndCalendarSection";
import { ClosingFooter } from "@/components/Footer/ClosingFooter";
import { MusicPlayer } from "@/components/MusicPlayer/MusicPlayer";

interface WeddingInvitationClientProps {
  guestName: string | null;
}

export function WeddingInvitationClient({ guestName }: WeddingInvitationClientProps) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  return (
    <>
      {!envelopeOpen && (
        <InvitationEnvelope
          guestName={guestName}
          onOpen={() => setEnvelopeOpen(true)}
        />
      )}

      <div className={envelopeOpen ? "block" : "h-screen overflow-hidden"}>
        <NavbarAndBackToTop />
        <main>
          <HeroSection guestName={guestName} />
          <CountdownSection />
          <OurStorySection />
          <EventsSection />
          <GallerySection />
          <VenueSection />
          <DressCodeSection />
          <RsvpSection />
          <GuestbookSection />
          <ShareAndCalendarSection />
        </main>
        <ClosingFooter />
        <MusicPlayer autoStart={envelopeOpen} />
      </div>
    </>
  );
}
