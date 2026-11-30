export interface EventItem {
  id: string;
  title: string;
  description?: string;
  day: string;
  date: string;
  time: string;
  dressCode?: string;
  icon: string;
  bg: string;
  dark?: boolean;
}

export interface WeddingData {
  couple: {
    bride: {
      name: string;
      parents: string;
    };
    groom: {
      name: string;
      parents: string;
    };
    hashtag: string;
    saveTheDateText: string;
    targetDate: string; // ISO string
    invitationSubtitle: string;
    elderBlessing: string;
  };
  family: {
    title: string;
    heading: string;
    subtitle: string;
    complimentsTitle: string;
    compliments: string;
  };
  venue: {
    tag: string;
    heading: string;
    name: string;
    googleMapsUrl: string;
  };
  events: EventItem[];
  rsvpSheetUrl?: string;
  assets: {
    logo: string;
    pigeon: string;
    beachBgLong: string;
    beachBgFooter: string;
    heroIllustration: string;
    musicTrack: string;
    envelopeVideo: string;
  };
}

export const weddingData: WeddingData = {
  couple: {
    bride: {
      name: "Hirwa",
      parents: "D/O Mrs. Sonal R Kaushik & Dr. Ramchandra H Kaushik",
    },
    groom: {
      name: "Niteesh",
      parents: "S/O Dr. Chanda Jain & Mr. Hamendra Kr. Jain",
    },
    hashtag: "#NitzyReeva",
    saveTheDateText: "1st January 2027",
    targetDate: "2027-01-01T00:00:00+05:30",
    invitationSubtitle: "Tap the logo to open your invitation",
    elderBlessing: "‖ Shree Ganeshaya Namah ‖",
  },
  family: {
    title: "WITH LOVE & BLESSINGS",
    heading: "The Kaushik & Jain Families",
    subtitle: "Eagerly awaiting your gracious presence to celebrate our joy!",
    complimentsTitle: "WITH BEST COMPLIMENTS FROM",
    compliments: "All Relatives & Friends",
  },
  venue: {
    tag: "DESTINATION VENUE",
    heading: "Where We Celebrate",
    name: "Divine Hill Resort",
    googleMapsUrl: "https://maps.app.goo.gl/Q1X7L9hFHqfGNE6f9",
  },
  events: [
    {
      id: "ring-ceremony",
      title: "Ring Ceremony",
      description: "A circle of love, a promise of forever.",
      day: "Thursday",
      date: "31 December 2026",
      time: "8:30 AM onwards",
      icon: "💍",
      bg: "/assets/illustrations/reception.png",
    },
    {
      id: "maayra",
      title: "Mameru",
      description: "Wrapped in warmth, blessings, and cherished family bonds.",
      day: "Thursday",
      date: "31 December 2026",
      time: "9:30 AM",
      icon: "✦",
      bg: "/assets/illustrations/Ornate Mayra Ceremony Garden Celebration.png",
    },
    {
      id: "haldi",
      title: "Carnival & Haldi",
      description: "Splashes of sunshine, vibrant laughter, and golden hues.",
      day: "Thursday",
      date: "31 December 2026",
      time: "1:30 PM",
      icon: "🌼",
      bg: "/assets/illustrations/haldi-carnival.jpg",
    },
    {
      id: "sangeet",
      title: "Sangeet & Garba Night",
      description: "Dancing under the stars to the rhythm of love and joy.",
      day: "Thursday",
      date: "31 December 2026",
      time: "7:30 PM",
      icon: "🎶",
      bg: "/assets/illustrations/sangeet-garba.jpg",
    },
    {
      id: "baraat-swagat",
      title: "Baraat Swagat",
      description: "Welcoming the royal procession with warmth, joy, and celebration.",
      day: "Friday",
      date: "1 January 2027",
      time: "10:30 AM",
      icon: "✦",
      bg: "/assets/illustrations/var-nikasi.jpg",
    },
    {
      id: "saptapadi",
      title: "Saptapadi / Marriage Ceremony",
      description: "Two souls, seven sacred vows, and an eternal bond.",
      day: "Friday",
      date: "1 January 2027",
      time: "11:11 AM onwards",
      icon: "🔥",
      bg: "/assets/illustrations/panigraha-sanskar.jpg",
    },
    {
      id: "vidaai",
      title: "Vidaai",
      description: "With teary smiles and heartfelt blessings, a new journey begins.",
      day: "Friday",
      date: "1 January 2027",
      time: "2:30 PM",
      icon: "✦",
      bg: "/assets/illustrations/vadaai.jpg",
    },
    {
      id: "reception",
      title: "Wedding Reception",
      description: "A grand evening of celebration, love, and new beginnings.",
      day: "Friday",
      date: "1 January 2027",
      time: "5:00 PM onwards",
      icon: "✦",
      bg: "/assets/illustrations/Golden Floral Palace Reception.png",
    },
  ],
  rsvpSheetUrl: "https://script.google.com/macros/s/AKfycbzhcGuAQpQwNZYwzvGIwUTnQMBWc9ltus9TqfuAxMIP9vDc_1AiLfTf6GnzZX1737pW/exec",
  assets: {
    logo: "/assets/decorations/nh-logo.png",
    pigeon: "/assets/decorations/pigeon.png",
    beachBgLong: "/assets/backgrounds/beach-bg-long.png",
    beachBgFooter: "/assets/backgrounds/beach-bg.png",
    heroIllustration: "/assets/illustrations/hero-couple.png",
    musicTrack: "/audio/mangal-rang.mp3",
    envelopeVideo: "/assets/envelope-intro.mp4",
  },
};
