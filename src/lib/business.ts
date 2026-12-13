export const business = {
  name: "Fresh Cleaning Place LLC",
  shortName: "Fresh Cleaning Place",
  tagline:
    "Residential and commercial cleaning across Milwaukee, Kenosha, Racine, and Waukesha Counties",
  phone: "(414) 348-5500",
  phoneHref: "tel:+14143485500",
  email: "freshcleaning75@gmail.com",
  emailHref: "mailto:freshcleaning75@gmail.com",
  address: {
    street: "11421 W Abbott Ave",
    city: "Hales Corners",
    state: "WI",
    zip: "53130",
    country: "US",
    full: "11421 W Abbott Ave, Hales Corners, WI 53130",
  },
  geo: {
    latitude: 42.948457,
    longitude: -88.05593,
  },
  hours: "Mon–Fri: 8:00 AM – 6:00 PM",
  foundedNote:
    "Trusted by neighbors and businesses across Milwaukee, Kenosha, Racine, and Waukesha Counties",
  serviceRegion: "Milwaukee, Kenosha, Racine, and Waukesha Counties",
  serviceRegionShort: "4-county service area",
  promo:
    "Get your home clean and ready for Christmas — 20% OFF your first cleaning",
  /** Toggle Christmas snowflake accents without touching SEO content */
  showSeasonalDecor: true,
  nextdoorUrl:
    "https://nextdoor.com/page/fresh-cleaning-greenfield-wi",
  facebookUrl:
    "https://www.facebook.com/share/1Ccbq2YWB8/?mibextid=wwXIfr",
  instagramUrl: "https://www.instagram.com/fresh_cleaning_place75/",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=11421+W+Abbott+Ave,+Hales+Corners,+WI+53130",
  bookingUrl:
    "https://cal.com/fresh-cleaning-schedule-v9nskv/30min",
  bookingLabel: "Schedule Free In-Home Estimate",
  satisfaction: "100% satisfaction guaranteed on every visit",
  nextdoorStory:
    "Fresh Cleaning Place LLC is a locally owned cleaning company based in Hales Corners, Wisconsin. What started as a commitment to neighbors who needed reliable help at home has grown into a full residential and commercial cleaning service trusted across southeastern Wisconsin.",
  storyParagraphs: [
    "Led by owner Jacky, our team brings the same care to every visit — whether it's a weekly house clean in Greenfield, a deep clean before a move in Muskego, or recurring office and clinic maintenance in Milwaukee County.",
    "We serve homes and businesses throughout Milwaukee, Kenosha, Racine, and Waukesha Counties, with professional crews who arrive on time, communicate clearly, and bring their own supplies to every job.",
    "From kitchens and bathrooms to commercial restrooms, dental offices, and building common areas, we focus on results you can see and service you can trust.",
  ] as const,
  mission:
    "To deliver spotless spaces and peace of mind — with guaranteed satisfaction, dedicated crews, and outstanding communication on every visit.",
  vision:
    "To be the cleaning company families and businesses across southeastern Wisconsin call first — known for quality, reliability, and treating every property with respect.",
  valuesStatement: "Loyalty, responsibility, and trust.",
  nextdoorClosing:
    "We're proud to be a Neighborhood Favorite on Nextdoor, with clients in Hales Corners, Muskego, North Prairie, Burlington, and communities across the region recommending us for thorough, dependable cleaning. Fresh Cleaning Place — the best place for a fresh start.",
} as const;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#why-us", label: "Why Us" },
  { href: "/#gallery", label: "Our Work" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/areas", label: "Areas" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
] as const;

export const stats = [
  { value: "100%", label: "Satisfaction guaranteed" },
  { value: "35", label: "Cities served" },
  { value: "5★", label: "Neighbor reviews" },
  { value: "Local", label: "Hales Corners based" },
] as const;

export const trustPoints = [
  {
    title: "Locally Owned",
    description: "Your Hales Corners neighbors — not a national franchise",
    icon: "map" as const,
  },
  {
    title: "Satisfaction Guaranteed",
    description: business.satisfaction,
    icon: "shield" as const,
  },
  {
    title: "Fully Equipped",
    description: "Professional tools & supplies brought to every visit",
    icon: "sparkles" as const,
  },
  {
    title: "Flexible Plans",
    description: "Residential & commercial — weekly, biweekly, or one-time",
    icon: "calendar" as const,
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Free Estimate",
    description:
      "Call or email us about your home or business. We'll recommend the right cleaning plan for your space and schedule.",
  },
  {
    step: "02",
    title: "We Confirm Details",
    description:
      "Clear pricing, arrival window, and what to expect — outstanding communication from start to finish.",
  },
  {
    step: "03",
    title: "Expert Clean",
    description:
      "Our crew arrives on time with supplies, cleaning every room with meticulous care.",
  },
  {
    step: "04",
    title: "Enjoy the Results",
    description:
      "Walk into a spotless, fresh-smelling space. Recurring clients get the same trusted team every visit.",
  },
] as const;

export const serviceCounties = [
  {
    name: "Milwaukee County",
    cities: [
      "Milwaukee",
      "Hales Corners",
      "Greenfield",
      "Greendale",
      "South Milwaukee",
      "Cudahy",
      "Franklin",
      "Oak Creek",
      "Glendale",
      "St. Francis",
      "Fox Point",
      "Bayside",
      "Shorewood",
      "Whitefish Bay",
      "West Allis",
      "Wauwatosa",
      "Mequon",
      "Cedarburg",
    ],
  },
  {
    name: "Kenosha County",
    cities: ["Kenosha", "Pleasant Prairie"],
  },
  {
    name: "Racine County",
    cities: ["Racine", "Burlington", "Waterford", "Franksville", "Caledonia"],
  },
  {
    name: "Waukesha County",
    cities: [
      "Waukesha",
      "Brookfield",
      "New Berlin",
      "Muskego",
      "Pewaukee",
      "Oconomowoc",
      "Menomonee Falls",
      "Elm Grove",
      "Hartland",
      "North Prairie",
    ],
  },
] as const;

export const serviceAreas = serviceCounties.flatMap(
  (county) => county.cities,
);

export const serviceAreaSummary =
  "35 cities across Milwaukee, Kenosha, Racine, and Waukesha Counties — including Milwaukee, Hales Corners, Greenfield, Kenosha, Racine, Waukesha, Brookfield, Muskego, North Prairie, Caledonia, and more.";

/** SEO-friendly hero geography — primary city + broader region */
export const heroServiceArea =
  "Hales Corners, Milwaukee County & Southeastern Wisconsin";

export const heroServiceCities =
  "Milwaukee, Greenfield, West Allis, Kenosha, Racine, Waukesha, Brookfield & surrounding communities";

export const residentialServices = [
  {
    title: "Regular House Cleaning",
    description:
      "Weekly, biweekly, or monthly maintenance for kitchens, bathrooms, bedrooms, and living areas — tailored to your home.",
    keywords: "house cleaning, maid service, home cleaning Hales Corners",
    featured: true,
  },
  {
    title: "Deep Cleaning",
    description:
      "Top-to-bottom deep cleans for move-ins, move-outs, spring cleaning, or homes needing extra attention.",
    keywords: "deep cleaning, spring cleaning, move out cleaning",
    featured: true,
  },
  {
    title: "Kitchen & Appliance Detail",
    description:
      "Stovetops, sinks, fridges, and appliances restored to a sparkling, sanitary finish.",
    keywords: "kitchen cleaning, appliance cleaning",
    featured: false,
  },
  {
    title: "Bathroom Deep Clean",
    description:
      "Tubs, showers, tile, and fixtures — including tough hard-water and soap scum buildup.",
    keywords: "bathroom cleaning, shower cleaning",
    featured: false,
  },
  {
    title: "Basement & Specialty",
    description:
      "Deep basement cleans and specialty rooms. We bring our own professional-grade supplies.",
    keywords: "basement cleaning",
    featured: false,
  },
  {
    title: "Window Cleaning",
    description:
      "Crystal-clear windows that brighten every room. Free estimates available.",
    keywords: "window cleaning Hales Corners",
    featured: false,
  },
  {
    title: "Home Organizing",
    description:
      "Declutter and organize closets, kitchens, and living spaces — calm, functional rooms you'll love.",
    keywords: "home organizing, decluttering",
    featured: true,
  },
] as const;

export const commercialServices = [
  {
    title: "Office Cleaning",
    description:
      "Regular maintenance for offices, workspaces, and common areas — professional results on your schedule.",
    keywords: "office cleaning, commercial cleaning Hales Corners",
    featured: true,
  },
  {
    title: "Commercial Restroom Cleaning",
    description:
      "Deep sanitization of restrooms, urinals, stalls, and fixtures for offices, retail, and facilities.",
    keywords: "commercial restroom cleaning, bathroom sanitization",
    featured: true,
  },
  {
    title: "Retail & Small Business",
    description:
      "Keep your storefront, break room, and customer areas spotless — flexible before-hours or after-hours visits.",
    keywords: "retail cleaning, small business cleaning",
    featured: false,
  },
  {
    title: "Commercial Deep Cleaning",
    description:
      "One-time or periodic deep cleans for move-ins, post-construction, or facilities needing extra attention.",
    keywords: "commercial deep cleaning",
    featured: false,
  },
  {
    title: "Building Maintenance",
    description:
      "Ongoing cleaning for office buildings, lobbies, hallways, and shared spaces — reliable crews on your schedule.",
    keywords: "building maintenance cleaning, facility cleaning",
    featured: false,
  },
  {
    title: "Clinic Cleaning",
    description:
      "Sanitized waiting rooms, exam rooms, and common areas for medical clinics and healthcare offices.",
    keywords: "medical clinic cleaning, healthcare cleaning",
    featured: false,
  },
  {
    title: "Dental Clinic Cleaning",
    description:
      "Thorough cleaning for dental offices — operatories, reception, and restrooms with attention to hygiene.",
    keywords: "dental office cleaning, dental clinic cleaning",
    featured: false,
  },
  {
    title: "Veterinary Clinic Cleaning",
    description:
      "Professional cleaning for vet clinics — exam rooms, kennels, waiting areas, and treatment spaces.",
    keywords: "veterinary clinic cleaning, vet office cleaning",
    featured: false,
  },
] as const;

/** All services — residential first, then commercial */
export const services = [...residentialServices, ...commercialServices] as const;

export const testimonials = [
  {
    quote:
      "I highly recommend Fresh Cleaning Place LLC. I have been using them for years for a monthly cleaning. The crew is amazing — very high work ethics and outstanding communication.",
    author: "J. B.",
    location: "Muskego, WI",
  },
  {
    quote:
      "Professional, timely, and friendly. The deep cleaning left our home spotless and smelling fresh. Affordable, reliable, and great communication from start to finish.",
    author: "Verified Nextdoor neighbor",
    location: "Hales Corners area",
  },
  {
    quote:
      "Quick to respond, flexible with scheduling, and incredibly thorough. They took a lot of stress off our plate — our home looks sparkling clean every visit.",
    author: "G. O.",
    location: "North Prairie, WI",
  },
  {
    quote:
      "The cleaning crews do a fantastic job! Very reliable too. We look forward to their regular visits.",
    author: "L. B.",
    location: "Burlington, WI",
  },
] as const;

export const values = [
  {
    title: "Quality You Can See",
    description:
      "Meticulous attention to every room — homes, offices, and commercial spaces",
  },
  {
    title: "Reliability",
    description: "On-time arrivals, consistent crews, and clear communication",
  },
  {
    title: "Trust & Respect",
    description:
      "Your property treated with care — loyalty and responsibility every visit",
  },
] as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freshcleaningplacellc.com";
