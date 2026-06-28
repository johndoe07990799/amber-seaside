export const hotel = {
  name: "Amber Seaside",
  tagline: "An oceanfront stay, genuinely comfortable",
  address: "Lot 11050, Kaani Magu, Malé 23000, Kaafu Atoll, Maldives",
  phone: "+960 778 9499",
  phoneHref: "+9607789499",
  email: "sales@hotelamberseaside.com",
  bookingUrl: "https://live.ipms247.com/booking/book-rooms-amberseaside",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/accommodation", label: "Accommodation" },
  { href: "/dining", label: "Dining" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const rooms = [
  {
    slug: "modern-double",
    name: "Modern Double Room",
    description:
      "A bright, considered room for two — clean modern lines, a plush double bed, and everything you need for an easy city or island stay.",
    image: "/images/room-king.webp",
    features: ["Double bed", "Free WiFi", "Private bathroom", "Daily housekeeping"],
  },
  {
    slug: "twin-king-transfer",
    name: "Twin or King with Transfer",
    description:
      "Choose twin or king-bed comfort, arranged with airport transfer included so your journey from runway to room is effortless.",
    image: "/images/room-twin.webp",
    features: ["Twin or King bed", "Airport transfer included", "Free WiFi", "Towel service"],
  },
  {
    slug: "premium-balcony-seaview",
    name: "Premium Balcony Room — Sea View",
    description:
      "Wake to the Indian Ocean. A private balcony frames open water and sky, paired with warm timber tones and a king bed dressed in crisp linen.",
    image: "/images/room-king-seaview.webp",
    features: ["Sea-view balcony", "King bed", "Free WiFi", "Room service"],
  },
  {
    slug: "premium-family-suite",
    name: "Premium Family Suite",
    description:
      "Extra room to breathe — a generous suite layout suited to families travelling together, without giving up an inch of comfort.",
    image: "/images/room-twin.webp",
    features: ["Suite layout", "Sleeps families", "Free WiFi", "Daily housekeeping"],
  },
];

export const amenities = [
  { name: "Free WiFi", description: "Fast, complimentary WiFi throughout the property." },
  { name: "Room Service", description: "In-room dining at hours that suit your trip." },
  { name: "Daily Housekeeping", description: "Rooms refreshed every day, quietly and thoroughly." },
  { name: "Free Parking", description: "Secure on-site parking at no extra cost." },
  { name: "Private Bathrooms", description: "Every room comes with its own private bathroom." },
  { name: "Towel Service", description: "Fresh towels for the room and the beach." },
  { name: "Beach Access", description: "Steps from the sand and the warm Indian Ocean." },
  { name: "Restaurant On-Site", description: "All-day dining without leaving the property." },
  { name: "Tour Assistance", description: "Help arranging island excursions and transfers." },
];
