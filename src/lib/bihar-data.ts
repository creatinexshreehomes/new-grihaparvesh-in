import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";
import cityPatna from "@/assets/city-patna.jpg";
import cityGaya from "@/assets/city-gaya.jpg";
import cityMuzaffarpur from "@/assets/city-muzaffarpur.jpg";
import cityBhagalpur from "@/assets/city-bhagalpur.jpg";
import cityDarbhanga from "@/assets/city-darbhanga.jpg";
import cityNalanda from "@/assets/city-nalanda.jpg";
import cityVaishali from "@/assets/city-vaishali.jpg";
import cityHajipur from "@/assets/city-hajipur.jpg";

export const BIHAR_DISTRICTS = [
  "Patna",
  "Gaya",
  "Muzaffarpur",
  "Bhagalpur",
  "Darbhanga",
  "Purnia",
  "Nalanda",
  "Vaishali",
  "Begusarai",
  "Samastipur",
  "Ara",
  "Siwan",
  "Motihari",
  "Sitamarhi",
  "Hajipur",
];

export const PROPERTY_TYPES = [
  "Flat / Apartment",
  "Independent House",
  "Villa",
  "Plot / Land",
  "Commercial Shop",
  "Office Space",
  "PG / Hostel",
  "Agricultural Land",
];

export const BUDGET_RANGES = [
  "Under ₹20 Lakh",
  "₹20L - ₹50L",
  "₹50L - ₹1 Cr",
  "₹1 Cr - ₹2 Cr",
  "Above ₹2 Cr",
];

export const BHK_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5+ BHK", "Villa", "Plot"];

export const POSTED_BY = ["Owner", "Agent", "Builder"];

export const FURNISHING = ["Unfurnished", "Semi-furnished", "Fully Furnished"];

export type Property = {
  id: string;
  title: string;
  titleHi?: string;
  price: number; // in INR
  priceLabel: string;
  type: string;
  bhk: string;
  area: number; // sqft
  locality: string;
  city: string;
  district: string;
  pincode: string;
  image: any;
  gallery: any[];
  postedBy: "Owner" | "Agent" | "Builder";
  verified: boolean;
  featured?: boolean;
  furnishing: string;
  floor?: string;
  facing?: string;
  age?: string;
  parking?: string;
  amenities: string[];
  description: string;
  contactName: string;
  contactPhone: string;
  postedAt: string;
  forRent?: boolean;
};

const allImages = [property1, property2, property3, property4, property5, property6];

export const PROPERTIES: Property[] = [
  {
    id: "p1",
    title: "Luxury 3 BHK Apartment in Patliputra Heights",
    titleHi: "पाटलिपुत्र हाइट्स में 3 BHK फ्लैट",
    price: 12500000,
    priceLabel: "₹1.25 Cr",
    type: "Flat / Apartment",
    bhk: "3 BHK",
    area: 1850,
    locality: "Boring Road",
    city: "Patna",
    district: "Patna",
    pincode: "800001",
    image: property1,
    gallery: [property1, property4, property2],
    postedBy: "Owner",
    verified: true,
    featured: true,
    furnishing: "Semi-furnished",
    floor: "5th of 9",
    facing: "East",
    age: "2 years",
    parking: "2 Covered",
    amenities: ["Lift", "Power Backup", "24x7 Security", "Gym", "Water Supply", "Park"],
    description:
      "Premium 3 BHK apartment in heart of Patna. Walking distance from market. Vastu compliant.",
    contactName: "Rajeev Kumar",
    contactPhone: "+919876543210",
    postedAt: "2 days ago",
  },
  {
    id: "p2",
    title: "Modern Villa in Mahabodhi Residency",
    titleHi: "महाबोधि रेजीडेंसी में आधुनिक विला",
    price: 8500000,
    priceLabel: "₹85 Lakh",
    type: "Villa",
    bhk: "Villa",
    area: 2200,
    locality: "Civil Lines",
    city: "Gaya",
    district: "Gaya",
    pincode: "823001",
    image: property2,
    gallery: [property2, property5, property4],
    postedBy: "Builder",
    verified: true,
    featured: true,
    furnishing: "Fully Furnished",
    floor: "Ground + 1",
    facing: "North-East",
    age: "New Construction",
    parking: "2 Covered",
    amenities: ["Garden", "Servant Room", "24x7 Security", "Power Backup", "Bore Water"],
    description: "Brand new villa with private garden. Premium fittings throughout. Ready to move.",
    contactName: "Bihar Builders",
    contactPhone: "+919876543211",
    postedAt: "5 days ago",
  },
  {
    id: "p3",
    title: "Commercial Office Space - Litchi Plaza",
    titleHi: "लीची प्लाजा कार्यालय स्थल",
    price: 45000,
    priceLabel: "₹45,000/mo",
    type: "Office Space",
    bhk: "Plot",
    area: 850,
    locality: "Mithanpura",
    city: "Muzaffarpur",
    district: "Muzaffarpur",
    pincode: "842002",
    image: property3,
    gallery: [property3, property1],
    postedBy: "Agent",
    verified: true,
    featured: true,
    furnishing: "Fully Furnished",
    floor: "4th of 6",
    facing: "South",
    age: "5 years",
    parking: "Available",
    amenities: ["Lift", "Power Backup", "AC", "Conference Room", "Reception"],
    description: "Prime office space in business district. Ideal for IT/consulting firms.",
    contactName: "Estate Pro Agents",
    contactPhone: "+919876543212",
    postedAt: "1 week ago",
    forRent: true,
  },
  {
    id: "p4",
    title: "Cozy 2 BHK Flat near Patna University",
    titleHi: "पटना विश्वविद्यालय के पास 2 BHK",
    price: 4500000,
    priceLabel: "₹45 Lakh",
    type: "Flat / Apartment",
    bhk: "2 BHK",
    area: 1100,
    locality: "Kankarbagh",
    city: "Patna",
    district: "Patna",
    pincode: "800020",
    image: property4,
    gallery: [property4, property1],
    postedBy: "Owner",
    verified: true,
    furnishing: "Semi-furnished",
    floor: "3rd of 5",
    facing: "East",
    age: "8 years",
    parking: "1 Open",
    amenities: ["Lift", "Water Supply", "Park", "Security"],
    description: "Well-maintained 2 BHK in family-friendly society. Close to schools and hospital.",
    contactName: "Anita Sharma",
    contactPhone: "+919876543213",
    postedAt: "3 days ago",
  },
  {
    id: "p5",
    title: "Independent House in Mithanpura",
    titleHi: "मीठनपुरा में स्वतंत्र घर",
    price: 6800000,
    priceLabel: "₹68 Lakh",
    type: "Independent House",
    bhk: "3 BHK",
    area: 1600,
    locality: "Mithanpura",
    city: "Muzaffarpur",
    district: "Muzaffarpur",
    pincode: "842002",
    image: property5,
    gallery: [property5, property2],
    postedBy: "Owner",
    verified: false,
    furnishing: "Unfurnished",
    floor: "Ground + 1",
    facing: "North",
    age: "10 years",
    parking: "2 Open",
    amenities: ["Bore Water", "Garden", "Power Backup"],
    description: "Spacious independent house in quiet neighborhood. Perfect for joint families.",
    contactName: "Suresh Singh",
    contactPhone: "+919876543214",
    postedAt: "1 day ago",
  },
  {
    id: "p6",
    title: "Residential Plot in Bhagalpur",
    titleHi: "भागलपुर में आवासीय प्लॉट",
    price: 2500000,
    priceLabel: "₹25 Lakh",
    type: "Plot / Land",
    bhk: "Plot",
    area: 1800,
    locality: "Zero Mile",
    city: "Bhagalpur",
    district: "Bhagalpur",
    pincode: "812001",
    image: property6,
    gallery: [property6],
    postedBy: "Agent",
    verified: true,
    furnishing: "Unfurnished",
    facing: "East",
    age: "N/A",
    amenities: ["Boundary Wall", "Road Access", "Electricity"],
    description: "Premium plot ready for construction. Clear title and approved layout.",
    contactName: "Bhagalpur Realty",
    contactPhone: "+919876543215",
    postedAt: "1 week ago",
  },
  {
    id: "p7",
    title: "PG for Boys near Patna Medical College",
    titleHi: "PMCH के पास लड़कों के लिए PG",
    price: 8500,
    priceLabel: "₹8,500/mo",
    type: "PG / Hostel",
    bhk: "1 BHK",
    area: 200,
    locality: "Ashok Rajpath",
    city: "Patna",
    district: "Patna",
    pincode: "800004",
    image: property4,
    gallery: [property4],
    postedBy: "Owner",
    verified: true,
    furnishing: "Fully Furnished",
    floor: "2nd",
    age: "5 years",
    amenities: ["WiFi", "Meals", "Laundry", "Power Backup", "Hot Water"],
    description: "Single occupancy PG with all meals. Ideal for medical students.",
    contactName: "Ramesh PG",
    contactPhone: "+919876543216",
    postedAt: "Today",
    forRent: true,
  },
  {
    id: "p8",
    title: "4 BHK Duplex in Darbhanga Civil Lines",
    titleHi: "दरभंगा सिविल लाइन्स में 4 BHK",
    price: 9500000,
    priceLabel: "₹95 Lakh",
    type: "Independent House",
    bhk: "4 BHK",
    area: 2400,
    locality: "Laheriasarai",
    city: "Darbhanga",
    district: "Darbhanga",
    pincode: "846001",
    image: property5,
    gallery: [property5, property2, property4],
    postedBy: "Builder",
    verified: true,
    furnishing: "Semi-furnished",
    floor: "Ground + 1",
    facing: "East",
    age: "1 year",
    parking: "3 Covered",
    amenities: ["Garden", "Servant Room", "Power Backup", "Bore Water", "Modular Kitchen"],
    description: "Luxury duplex in prestigious area. Premium fittings and spacious rooms.",
    contactName: "Mithila Constructions",
    contactPhone: "+919876543217",
    postedAt: "4 days ago",
  },
];

export const POPULAR_CITIES = [
  { name: "Patna", nameHi: "पटना", count: 12400, image: cityPatna },
  { name: "Gaya", nameHi: "गया", count: 4200, image: cityGaya },
  { name: "Muzaffarpur", nameHi: "मुज़फ्फ़रपुर", count: 3100, image: cityMuzaffarpur },
  { name: "Bhagalpur", nameHi: "भागलपुर", count: 2800, image: cityBhagalpur },
  { name: "Darbhanga", nameHi: "दरभंगा", count: 1900, image: cityDarbhanga },
  { name: "Nalanda", nameHi: "नालंदा", count: 1500, image: cityNalanda },
  { name: "Vaishali", nameHi: "वैशाली", count: 1200, image: cityVaishali },
  { name: "Hajipur", nameHi: "हाजीपुर", count: 1100, image: cityHajipur },
];

export const formatINR = (amount: number) => {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return `₹${amount.toLocaleString("en-IN")}`;
};
