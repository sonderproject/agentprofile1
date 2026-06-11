/* =============================================================================
 * AGENT TEMPLATE 1 — CLIENT CONFIGURATION
 * =============================================================================
 *
 * THIS IS THE ONLY FILE YOU NEED TO EDIT TO LAUNCH A NEW CLIENT SITE.
 *
 * Every piece of agent-specific content on the landing page is pulled from the
 * `agent` object below. Edit the values, drop in the client's images, and the
 * whole site updates. You should not need to touch any component or page file.
 *
 * -----------------------------------------------------------------------------
 * HOW TO SET UP A NEW CLIENT
 * -----------------------------------------------------------------------------
 *
 * 1. CONTACT & IDENTITY
 *    - agentName, title, brokerage, phone, email
 *    - `phone` is used for both display AND the click-to-call link, so keep it
 *      in a human-readable format like "(555) 123-4567". The tel: link is
 *      generated automatically by stripping non-digits.
 *
 * 2. BRAND COLOR
 *    - `brandColor` is a single accent color (hex) used for every button,
 *      highlight, badge accent, and link on the page. Everything else stays
 *      neutral (white / gray / near-black). Pick something on-brand with good
 *      contrast against white text — a medium-to-dark tone works best.
 *
 * 3. IMAGES  (all live in /public — see exact dimensions on each placeholder)
 *    - headshot:            agent portrait, recommended 800 x 1000 (portrait)
 *    - featuredListings[].photo: listing photos, recommended 800 x 600
 *    Until you supply real files, a gray placeholder with the exact dimensions
 *    is shown so you know what to hand off to the client. To use a real image,
 *    set the path (e.g. "/headshot.jpg") and place the file in /public.
 *    Leave it pointing at a non-existent file and the placeholder shows instead.
 *
 * 4. CONTENT
 *    - heroHeadline / heroSubheadline: the first thing visitors read.
 *    - serviceAreas: cities / neighborhoods the agent covers.
 *    - bio: 2–4 sentences, first person reads best.
 *    - yearsExperience / homesSold: shown in the trust bar as social proof.
 *    - testimonials: 2–3 is ideal. Each needs quote, name, location.
 *    - featuredListings: 3–6 listings. status must be "Active" | "Pending" | "Sold".
 *    - socialLinks: omit any the client doesn't use (delete the line).
 *
 * 5. COMPLIANCE (footer)
 *    - licenseNumber: the brokerage / agent real estate license number.
 *    - The Equal Housing Opportunity logo and SMS consent language are built in.
 *
 * That's it. Save, run `npm run dev`, and review.
 * ============================================================================= */

export type ListingStatus = "Active" | "Pending" | "Sold";

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

export interface FeaturedListing {
  /** Path under /public, e.g. "/listings/123-main.jpg". Falls back to a sized placeholder. */
  photo: string;
  address: string;
  /** Display string, formatted however you like, e.g. "$1,250,000". */
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  status: ListingStatus;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  zillow?: string;
}

export interface AgentConfig {
  agentName: string;
  title: string;
  brokerage: string;
  phone: string;
  email: string;
  /** Path under /public. Recommended 800 x 1000. Falls back to a sized placeholder. */
  headshot: string;
  heroHeadline: string;
  heroSubheadline: string;
  serviceAreas: string[];
  bio: string;
  yearsExperience: number;
  homesSold: number;
  testimonials: Testimonial[];
  featuredListings: FeaturedListing[];
  socialLinks: SocialLinks;
  /** Single accent hex color used throughout the page. */
  brandColor: string;
  /** Brokerage / agent real estate license number, shown in the footer. */
  licenseNumber: string;
}

export const agent: AgentConfig = {
  agentName: "Jordan Avery",
  title: "Realtor® | Luxury & Residential Specialist",
  brokerage: "Summit & Co. Real Estate",
  phone: "(555) 123-4567",
  email: "jordan@summitco-realty.com",

  // Drop real files in /public and point these at them, e.g. "/headshot.jpg".
  headshot: "/headshot.jpg",

  heroHeadline: "Find Your Place in the City You Love",
  heroSubheadline:
    "Local expertise, honest guidance, and a smooth path from first showing to closing day. Let's find out what your home is worth.",

  serviceAreas: ["Downtown", "Riverside", "Oak Hill", "Westgate", "Maple Grove"],

  bio: "I've spent the last twelve years helping families buy and sell across the metro area, and I treat every transaction like it's my own. My clients get straight answers, sharp negotiation, and someone who actually picks up the phone. Whether you're buying your first place or selling a home you've loved for decades, I'm here to make it feel easy.",

  yearsExperience: 12,
  homesSold: 480,

  testimonials: [
    {
      quote:
        "Jordan sold our house in nine days for over asking. The whole process was calm, clear, and genuinely enjoyable — which I didn't think was possible.",
      name: "Maria & Tom R.",
      location: "Oak Hill",
    },
    {
      quote:
        "As first-time buyers we had a hundred questions, and Jordan answered every single one without ever making us feel rushed. We found our home in three weeks.",
      name: "Devon L.",
      location: "Riverside",
    },
    {
      quote:
        "Knowledgeable, responsive, and a fierce negotiator. I've worked with a lot of agents and Jordan is in a different league.",
      name: "Priya S.",
      location: "Downtown",
    },
  ],

  featuredListings: [
    {
      photo: "/listings/listing-1.jpg",
      address: "412 Maple Grove Ave",
      price: "$1,250,000",
      beds: 4,
      baths: 3,
      sqft: 2840,
      status: "Active",
    },
    {
      photo: "/listings/listing-2.jpg",
      address: "88 Riverside Walk #5",
      price: "$675,000",
      beds: 2,
      baths: 2,
      sqft: 1320,
      status: "Pending",
    },
    {
      photo: "/listings/listing-3.jpg",
      address: "1701 Oak Hill Terrace",
      price: "$2,100,000",
      beds: 5,
      baths: 4,
      sqft: 4100,
      status: "Active",
    },
    {
      photo: "/listings/listing-4.jpg",
      address: "350 Westgate Blvd",
      price: "$540,000",
      beds: 3,
      baths: 2,
      sqft: 1680,
      status: "Sold",
    },
    {
      photo: "/listings/listing-5.jpg",
      address: "22 Downtown Lofts #1204",
      price: "$895,000",
      beds: 2,
      baths: 2,
      sqft: 1500,
      status: "Active",
    },
    {
      photo: "/listings/listing-6.jpg",
      address: "9 Maple Grove Court",
      price: "$1,640,000",
      beds: 4,
      baths: 4,
      sqft: 3260,
      status: "Sold",
    },
  ],

  socialLinks: {
    facebook: "https://facebook.com/",
    instagram: "https://www.instagram.com/klemonade_619/",
    linkedin: "https://linkedin.com/",
    zillow: "https://zillow.com/",
  },

  brandColor: "#1F6F5C",

  licenseNumber: "DRE #01234567",
};
