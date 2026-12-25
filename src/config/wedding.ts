import { WeddingConfig } from "@/types/wedding";

/**
 * Central wedding configuration.
 * Edit this single file to customize names, dates, events, venue, story, and media.
 */
export const weddingConfig: WeddingConfig = {
  bride: {
    firstName: "Ananya",
    fullName: "Ananya Sharma",
    parents: "Daughter of Mrs. Meera & Mr. Rajesh Sharma",
    bio: "A dreamer with a love for classical music, timeless art, and warm family gatherings.",
    photo: "/images/bride/bride-1.jpg",
  },
  groom: {
    firstName: "Vikram",
    fullName: "Vikramaditya Kapoor",
    parents: "Son of Mrs. Sunita & Mr. Arvind Kapoor",
    bio: "An architect at heart who finds joy in quiet mornings, mountain trails, and shared laughter.",
    photo: "/images/groom/groom-1.jpg",
  },
  monogram: "A & V",
  weddingDateISO: "2027-02-14T18:30:00+05:30",
  displayDate: "February 14, 2027",
  displayTime: "6:30 PM Onwards",
  heroPhoto: "/images/couple/couple-1.jpg",
  closingPhoto: "/images/couple/couple-1.jpg",
  venue: {
    name: "The Taj Lakefront Palace & Gardens",
    address: "14, Royal Botanical Avenue, Heritage Enclave, Udaipur, Rajasthan 313001",
    city: "Udaipur, Rajasthan",
    parkingInfo:
      "Complimentary valet parking is available at the Main Heritage Gate for all wedding guests.",
    travelInstructions:
      "25 minutes from Maharana Pratap Airport (UDR). Dedicated shuttle transfers will operate from partner hotels.",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Udaipur,Rajasthan,India&output=embed",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan+India",
  },
  story: [
    {
      id: "first-meeting",
      date: "Autumn 2023",
      title: "First Meeting",
      description:
        "A chance introduction at a friend's gallery evening turned into hours of effortless conversation over filter coffee.",
      image: "/images/bride/bride-2.jpg",
    },
    {
      id: "first-trip",
      date: "Spring 2024",
      title: "Special Memories",
      description:
        "From misty morning walks in the hills to celebrating festivals with both families, every season brought us closer.",
      image: "/images/groom/groom-2.jpg",
    },
    {
      id: "proposal",
      date: "Winter 2025",
      title: "The Proposal",
      description:
        "Under a canopy of fairy lights and winter stars, a simple question was met with the happiest yes.",
      image: "/images/couple/couple-1.jpg",
    },
  ],
  events: [
    {
      id: "haldi",
      title: "Haldi",
      subtitle: "Auspicious Morning Blessings",
      date: "February 12, 2027",
      time: "10:30 AM – 1:30 PM",
      venue: "Marigold Courtyard",
      address: "The Taj Lakefront Palace & Gardens, Udaipur",
      description:
        "An intimate morning of turmeric, marigold petals, folk melodies, and joyful blessings.",
      dressCode: "Sunshine Yellow & Ivory",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan+India",
      floralAccent: "haldi",
    },
    {
      id: "mehendi",
      title: "Mehendi",
      subtitle: "Henna & Garden Soirée",
      date: "February 12, 2027",
      time: "4:00 PM – 7:30 PM",
      venue: "The Sage Pavilion",
      address: "The Taj Lakefront Palace & Gardens, Udaipur",
      description:
        "Artisanal henna, botanical cocktails, acoustic sitar, and sunlit conversations in the gardens.",
      dressCode: "Sage Green & Floral Pastels",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan+India",
      floralAccent: "mehendi",
    },
    {
      id: "sangeet",
      title: "Sangeet",
      subtitle: "An Evening of Music & Dance",
      date: "February 13, 2027",
      time: "7:30 PM Onwards",
      venue: "The Crystal Ballroom",
      address: "The Taj Lakefront Palace & Gardens, Udaipur",
      description:
        "A glamorous night of family performances, choreographed dances, and celebration under the chandeliers.",
      dressCode: "Champagne Gold & Emerald",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan+India",
      floralAccent: "sangeet",
    },
    {
      id: "ceremony",
      title: "Wedding Ceremony",
      subtitle: "Baraat, Jaimala & Pheras",
      date: "February 14, 2027",
      time: "6:30 PM – 10:00 PM",
      venue: "The Lakefront Mandap",
      address: "The Taj Lakefront Palace & Gardens, Udaipur",
      description:
        "Sacred Vedic chants by the water as two families unite in love, tradition, and timeless vows.",
      dressCode: "Traditional Indian Formal",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan+India",
      floralAccent: "ceremony",
    },
    {
      id: "reception",
      title: "Reception",
      subtitle: "Grand Dinner & Toast",
      date: "February 15, 2027",
      time: "7:30 PM Onwards",
      venue: "The Royal Durbar Lawn",
      address: "The Taj Lakefront Palace & Gardens, Udaipur",
      description:
        "An elegant candlelit dinner, heartfelt toasts, and warm wishes as the newlyweds begin their forever.",
      dressCode: "Black Tie / Indo-Western",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan+India",
      floralAccent: "reception",
    },
  ],
  gallery: [
    {
      id: "g-1",
      src: "/images/couple/couple-1.jpg",
      alt: "Couple portrait together",
      category: "couple",
      featured: true,
    },
    {
      id: "g-2",
      src: "/images/bride/bride-1.jpg",
      alt: "Bride portrait in white",
      category: "bride",
    },
    {
      id: "g-3",
      src: "/images/groom/groom-1.jpg",
      alt: "Groom portrait outdoors",
      category: "groom",
    },
    {
      id: "g-4",
      src: "/images/bride/bride-2.jpg",
      alt: "Bride smiling portrait",
      category: "bride",
    },
    {
      id: "g-5",
      src: "/images/groom/groom-2.jpg",
      alt: "Groom heritage portrait",
      category: "groom",
    },
  ],
  dressCode: {
    title: "Attire & Colour Palette",
    subtitle:
      "We warmly invite our guests to embrace our botanical palette of sage, ivory, and champagne gold.",
    ladiesNote: "Sarees, lehengas, anarkalis, or flowing evening gowns in soft pastels and jewel accents.",
    gentlemenNote: "Bandhgalas, sherwanis, or tailored linen and formal suits.",
    palette: [
      {
        name: "Primary Sage",
        hex: "#71816A",
        description: "Botanical & serene",
      },
      {
        name: "Deep Forest",
        hex: "#344333",
        description: "Rich heritage tone",
      },
      {
        name: "Warm Ivory",
        hex: "#F5F0E6",
        description: "Timeless & classic",
      },
      {
        name: "Champagne Gold",
        hex: "#D9C6A5",
        description: "Festive elegance",
      },
      {
        name: "Blush Beige",
        hex: "#E7D8CB",
        description: "Soft romantic hue",
      },
    ],
  },
  music: {
    enabled: true,
    tracks: [
      { title: "Mangal Rang", src: "/music/mangal-rang.mp3", startTime: 33 },
      { title: "Kesariya", src: "/music/kesariya.mp3", startTime: 49 },
      { title: "Raataan Lambiyan", src: "/music/raataan-lambiyan.mp3", startTime: 47 },
    ],
  },
  contact: {
    whatsappNumber: "919876543210",
    email: "celebrate@ananyaandvikram.com",
  },
};
