import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Pet Trails",
  tagline: "Dog walking, drop-ins, daycare and boarding in South Etobicoke. Insured.",
  category: "Dog walking and pet care",
  schemaType: "LocalBusiness",
  area: "South Etobicoke, Toronto, ON",
  siteUrl: "https://pet-trails-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    colors: { accent: "#e8a8b4" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Dog walking in South Etobicoke",
    headline: "Solo and group walks, drop-ins, daycare and boarding",
    subhead: "Pet Trails offers solo and group dog walks, drop-in visits, daycare and boarding in South Etobicoke, and is insured. Send an Instagram message or email pettrails.co@gmail.com to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/pettrails.co" },
    images: [
      { src: "/images/post-1.jpg", alt: "A group of dogs on a walk with Pet Trails in a sunny park", width: 1080, height: 1124 },
      { src: "/images/post-5.jpg", alt: "Ellie, a dog walked by Pet Trails, sitting on a path", width: 1080, height: 1440 },
      { src: "/images/post-9.jpg", alt: "A group of dogs in winter coats, from a Pet Trails Christmas card photo", width: 1080, height: 1080 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Solo and group dog walks",
    "Drop-ins, daycare and boarding",
    "Insured",
    "South Etobicoke",
  ],

  about: {
    title: "Welcome to Pet Trails",
    body: [
      "Pet Trails is a South Etobicoke dog walking and pet care service offering solo walks, group walks, drop-in visits, daycare and boarding. The service is insured.",
      "Send an Instagram message or email pettrails.co@gmail.com to book.",
    ],
    image: { src: "/images/post-1.jpg", alt: "A group of dogs on a walk with Pet Trails in a sunny park", width: 1080, height: 1124 },
  },

  menu: {
    label: "Services",
    title: "Walks and pet care",
    variant: "list",
    showPrices: false,
    priceNote: "Message or email for availability and pricing. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Walks and visits",
        items: [
          { name: "Solo dog walks" },
          { name: "Group dog walks" },
          { name: "Drop-in visits" },
        ],
      },
      {
        title: "Daycare and boarding",
        items: [
          { name: "Daycare" },
          { name: "Boarding" },
        ],
      },
    ],
    footnote: "Insured. Serving South Etobicoke. Message or email to book.",
  },

  gallery: {
    title: "Time on the trails",
    items: [
      { src: "/images/post-1.jpg", width: 1080, height: 1124, alt: "A group of dogs on a walk with Pet Trails in a sunny park", caption: "Dogs on a group walk", href: "https://www.instagram.com/p/DgdUHOpOFho/" },
      { src: "/images/post-5.jpg", width: 1080, height: 1440, alt: "Ellie, a dog walked by Pet Trails, sitting on a path", caption: "Ellie on a walk", href: "https://www.instagram.com/p/DgYRiN9CRwl/" },
      { src: "/images/post-4.jpg", width: 944, height: 944, alt: "A small group of dogs with Pet Trails", caption: "A little gang on a visit", href: "https://www.instagram.com/p/DgYXWztORsn/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1080, alt: "A group of dogs in winter coats, from a Pet Trails Christmas card photo", caption: "A Pet Trails Christmas card", href: "https://www.instagram.com/p/DgJJ-Lex0xn/" },
      { src: "/images/post-6.jpg", width: 480, height: 852, alt: "A French bulldog on a walk with Pet Trails", caption: "A walk in the park", href: "https://www.instagram.com/reel/DgYJWG2uCjZ/" },
      { src: "/images/post-8.jpg", width: 480, height: 852, alt: "A small dog held up during a visit with Pet Trails", caption: "Ollie before playtime", href: "https://www.instagram.com/reel/DgOlKPARUVU/" },
      { src: "/images/post-3.jpg", width: 480, height: 852, alt: "A dog sitting by a window, from Pet Trails", caption: "A dog on a visit", href: "https://www.instagram.com/reel/Dga3PQFO3sY/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "pettrails.co",
    embeds: ["https://www.instagram.com/p/DgdUHOpOFho/", "https://www.instagram.com/p/DgYRiN9CRwl/", "https://www.instagram.com/p/DgJJ-Lex0xn/"],
  },

  order: {
    label: "How to book",
    title: "Book a walk",
    intro: "Send an Instagram message or email pettrails.co@gmail.com to book walks, drop-ins, daycare or boarding in South Etobicoke.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Pet Trails! I would like to book pet care.\nPreferred days and times:\nDog's name and notes:\nService (solo walk, group walk, drop-in, daycare or boarding):",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/pettrails.co" },
      { label: "Email Pet Trails", href: "mailto:pettrails.co@gmail.com" },
    ],
    note: "South Etobicoke. Insured. Email: pettrails.co@gmail.com.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Send an Instagram message or email pettrails.co@gmail.com." },
    { q: "What services do you offer?", a: "Solo and group dog walks, drop-in visits, daycare and boarding." },
    { q: "Are you insured?", a: "Yes. Pet Trails is insured." },
    { q: "Where do you work?", a: "South Etobicoke, Toronto." },
  ],

  contact: {
    title: "Contact",
    area: "South Etobicoke, Toronto, ON",
    email: "pettrails.co@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/pettrails.co/" },
    ],
  },

  seo: {
    title: "Pet Trails | Dog walker in South Etobicoke",
    description: "South Etobicoke dog walking with solo and group walks, drop-ins, daycare and boarding. Insured. Book by Instagram message or email pettrails.co@gmail.com.",
    keywords: ["Pet Trails", "South Etobicoke dog walker", "Etobicoke dog daycare", "Etobicoke pet boarding"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
