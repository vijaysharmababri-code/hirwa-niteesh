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
      parents: "D/O Mrs. Sonal R Koshik & Dr. Ram Chandra Koshik",
    },
    groom: {
      name: "Nitesh",
      parents: "S/O Dr. Chanda Jain & Mr. Hamendra Kr Jain",
    },
    hashtag: "#HirwaWedsNitesh",
    saveTheDateText: "31 December 2026 & 1 January 2027",
    targetDate: "2026-12-31T09:00:00+05:30",
    invitationSubtitle: "Tap the logo to open your invitation",
    elderBlessing: "‖ Shree Ganeshaya Namah ‖",
  },
  family: {
    title: "WITH LOVE & BLESSINGS",
    heading: "The Koshik & Jain Families",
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
      day: "Thursday",
      date: "31 December 2026",
      time: "9:00 AM onwards",
      icon: "💍",
      bg: "/assets/illustrations/reception.png",
    },
    {
      id: "maayra",
      title: "Maayra",
      day: "Thursday",
      date: "31 December 2026",
      time: "9:30 AM",
      icon: "✦",
      bg: "/assets/illustrations/Ornate Mayra Ceremony Garden Celebration.png",
    },
    {
      id: "haldi",
      title: "Carnival & Haldi",
      day: "Thursday",
      date: "31 December 2026",
      time: "1:30 PM",
      icon: "🌼",
      bg: "/assets/illustrations/haldi.png",
    },
    {
      id: "sangeet",
      title: "Sangeet\u2002&\u2002Garba Night",
      day: "Thursday",
      date: "31 December 2026",
      time: "7:30 PM",
      icon: "🎶",
      bg: "/assets/illustrations/sangeet.png",
    },
    {
      id: "var-nikasi",
      title: "Var Nikasi",
      day: "Friday",
      date: "1 January 2027",
      time: "9:00 AM",
      icon: "✦",
      bg: "/assets/illustrations/baarat.png",
    },
    {
      id: "panigraha-sanskar",
      title: "Panigraha Sanskar",
      day: "Friday",
      date: "1 January 2027",
      time: "11:11 AM",
      icon: "🔥",
      bg: "/assets/illustrations/phera.png",
    },
    {
      id: "reception",
      title: "Wedding Reception",
      day: "Friday",
      date: "1 January 2027",
      time: "5:00 PM onwards",
      icon: "✦",
      bg: "/assets/illustrations/Golden Floral Palace Reception.png",
    },
  ],
  assets: {
    logo: "/assets/decorations/sk-logo.png",
    pigeon: "/assets/decorations/pigeon.png",
    beachBgLong: "/assets/backgrounds/beach-bg-long.png",
    beachBgFooter: "/assets/backgrounds/beach-bg.png",
    heroIllustration: "/assets/illustrations/hero-couple.png",
    musicTrack: "/audio/background.mp3",
    envelopeVideo: "/assets/evalope intro-final.mp4",
  },
};
