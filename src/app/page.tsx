import React, { Suspense } from "react";
import { WeddingInvitationClient } from "@/components/WeddingInvitationClient";
import { sanitizeGuestNameParam } from "@/lib/validations";

interface HomePageProps {
  searchParams: Promise<{ guest?: string | string[] }>;
}

async function WeddingInvitationLoader({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const guestName = sanitizeGuestNameParam(params.guest);
  return <WeddingInvitationClient guestName={guestName} />;
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F0E6]" />}>
      <WeddingInvitationLoader searchParams={searchParams} />
    </Suspense>
  );
}
