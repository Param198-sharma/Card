export interface StoryMilestone {
  id: string;
  date: string;
  title: string;
  description: string;
  image?: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  description: string;
  dressCode: string;
  mapUrl: string;
  floralAccent: "haldi" | "mehendi" | "sangeet" | "ceremony" | "reception";
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: "couple" | "bride" | "groom";
  featured?: boolean;
}

export interface DressCodePalette {
  name: string;
  hex: string;
  description: string;
}

export interface WeddingConfig {
  bride: {
    firstName: string;
    fullName: string;
    parents: string;
    bio: string;
    photo: string;
  };
  groom: {
    firstName: string;
    fullName: string;
    parents: string;
    bio: string;
    photo: string;
  };
  monogram: string;
  weddingDateISO: string; // e.g. "2027-02-14T18:30:00+05:30"
  displayDate: string;
  displayTime: string;
  heroPhoto: string;
  closingPhoto: string;
  venue: {
    name: string;
    address: string;
    city: string;
    parkingInfo: string;
    travelInstructions: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  story: StoryMilestone[];
  events: WeddingEvent[];
  gallery: GalleryPhoto[];
  dressCode: {
    title: string;
    subtitle: string;
    ladiesNote: string;
    gentlemenNote: string;
    palette: DressCodePalette[];
  };
  music: {
    enabled: boolean;
    tracks: Array<{
      title: string;
      src: string;
      startTime?: number; // seconds to jump to the popular chorus line
    }>;
  };
  contact: {
    whatsappNumber: string; // digits only with country code
    email: string;
  };
}

export interface RsvpSubmission {
  id: string;
  guest_name: string;
  phone: string | null;
  email: string | null;
  attendance_status: "attending" | "not_attending";
  guest_count: number;
  events_attending: string[];
  dietary_preferences: string | null;
  message: string | null;
  created_at: string;
}

export interface GuestbookEntry {
  id: string;
  guest_name: string;
  wishes: string;
  message: string;
  approved: boolean;
  created_at: string;
}
