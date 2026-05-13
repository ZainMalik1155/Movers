// Shared site data — real Unsplash imagery (real photographs, not AI), services, reviews, blogs.

export const PHONE = "(800) 274-5276";
export const PHONE_HREF = "tel:8002745276";
export const EMAIL = "hello@murraysmoving.com";

// Real stock video of professional movers (Pexels CDN)
export const HERO_VIDEO =
  "https://videos.pexels.com/video-files/4488732/4488732-uhd_2560_1440_25fps.mp4";
export const HERO_VIDEO_FALLBACK =
  "https://videos.pexels.com/video-files/4569079/4569079-uhd_2560_1440_24fps.mp4";
export const HERO_POSTER =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80";

// Real Unsplash photos
export const IMG = {
  livingRoom: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  movers: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1600&q=80",
  boxes: "https://images.unsplash.com/photo-1530712272395-cdb5c84a39e0?auto=format&fit=crop&w=1600&q=80",
  truck: "https://images.unsplash.com/photo-1601158935942-52255782d322?auto=format&fit=crop&w=1600&q=80",
  warehouse: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80",
  packing: "https://images.unsplash.com/photo-1607349913338-fca6f7fc42d0?auto=format&fit=crop&w=1600&q=80",
  family: "https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&w=1600&q=80",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
  piano: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=1600&q=80",
  apartment: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
  storage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80",
  loading: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80",
};

export const SERVICES = [
  {
    slug: "local-moving",
    title: "Local Moving",
    blurb: "Same-day, same-care relocations across town with our white-glove crews.",
    image: IMG.movers,
    bullets: ["Free on-site estimate", "Insured crews", "Furniture wrapping included"],
  },
  {
    slug: "long-distance",
    title: "Long Distance",
    blurb: "Cross-state relocations with GPS-tracked trucks and dedicated coordinators.",
    image: IMG.truck,
    bullets: ["Door-to-door delivery", "Real-time tracking", "Guaranteed pickup window"],
  },
  {
    slug: "commercial",
    title: "Commercial & Office",
    blurb: "After-hours office moves engineered for zero downtime on Monday morning.",
    image: IMG.office,
    bullets: ["IT disconnect/reconnect", "Modular furniture", "Weekend execution"],
  },
  {
    slug: "packing",
    title: "Packing & Unpacking",
    blurb: "Museum-grade materials, methodical labelling, and a settled-in home day one.",
    image: IMG.packing,
    bullets: ["Full or partial pack", "Custom crates", "Unpack & debris removal"],
  },
  {
    slug: "storage",
    title: "Climate Storage",
    blurb: "Short or long-term storage in our monitored, climate-controlled warehouse.",
    image: IMG.warehouse,
    bullets: ["24/7 surveillance", "Vault inventory", "Flexible terms"],
  },
  {
    slug: "specialty",
    title: "Specialty Items",
    blurb: "Pianos, antiques, art, and safes handled by our certified specialty team.",
    image: IMG.piano,
    bullets: ["Custom rigging", "Climate transit", "Fine-art crating"],
  },
];

export const REVIEWS = [
  {
    name: "Bobby R.",
    role: "Verified Customer",
    text: "Murray's crew showed up early, wrapped everything like it was theirs, and finished an hour ahead of schedule. Easily the most professional moving day I've ever had.",
    rating: 5,
    avatar: "https://i.pravatar.cc/120?img=12",
    date: "2 weeks ago",
  },
  {
    name: "Priya S.",
    role: "Brooklyn → Boston",
    text: "Long-distance move done flawlessly. Real-time tracking, zero scratches, and the foreman called me twice with updates. Worth every dollar.",
    rating: 5,
    avatar: "https://i.pravatar.cc/120?img=47",
    date: "1 month ago",
  },
  {
    name: "Marcus J.",
    role: "Office relocation",
    text: "We moved 38 desks, server racks, and a kitchen overnight. Monday at 9 AM the team was working like nothing happened. Phenomenal coordination.",
    rating: 5,
    avatar: "https://i.pravatar.cc/120?img=33",
    date: "3 weeks ago",
  },
  {
    name: "Elena G.",
    role: "Studio apartment",
    text: "Even my grandmother's piano made it in one piece. The crew was kind, careful, and genuinely seemed to enjoy what they do.",
    rating: 5,
    avatar: "https://i.pravatar.cc/120?img=45",
    date: "2 months ago",
  },
  {
    name: "David K.",
    role: "5-bedroom home",
    text: "Got three quotes — Murray's wasn't the cheapest but they were the most transparent. No surprises, no fluff. Will use again.",
    rating: 5,
    avatar: "https://i.pravatar.cc/120?img=15",
    date: "5 weeks ago",
  },
  {
    name: "Hannah L.",
    role: "Storage + move",
    text: "Stored our things for 4 months while we renovated. Everything came out in the same condition it went in. Spotless warehouse.",
    rating: 5,
    avatar: "https://i.pravatar.cc/120?img=23",
    date: "6 weeks ago",
  },
];

export const BLOGS = [
  {
    slug: "10-things-to-pack-first",
    title: "10 Things to Pack First (and Why It Saves You a Day)",
    excerpt: "A field-tested checklist from our foremen — the order you pack in matters more than what you pack in.",
    image: IMG.boxes,
    date: "May 2, 2026",
    read: "6 min",
    category: "Packing",
  },
  {
    slug: "long-distance-checklist",
    title: "The Long-Distance Move Checklist We Give Every Client",
    excerpt: "Eight weeks out to move-in day — the exact timeline our coordinators run for every cross-state job.",
    image: IMG.truck,
    date: "Apr 18, 2026",
    read: "8 min",
    category: "Long Distance",
  },
  {
    slug: "what-not-to-store",
    title: "What You Should Never Put Into Storage",
    excerpt: "From batteries to perfume — the surprising list of items that can ruin everything around them.",
    image: IMG.warehouse,
    date: "Mar 30, 2026",
    read: "4 min",
    category: "Storage",
  },
  {
    slug: "office-move-zero-downtime",
    title: "How We Move a 50-Person Office Without Losing a Monday",
    excerpt: "A behind-the-scenes look at the choreography that keeps your team productive through a relocation.",
    image: IMG.office,
    date: "Mar 12, 2026",
    read: "7 min",
    category: "Commercial",
  },
];

export const FAQS = [
  {
    q: "How far in advance should I book my move?",
    a: "For local moves we recommend 2–3 weeks notice. For long-distance and peak-season (May–September) bookings, 4–6 weeks ensures the crew and date you want.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Murray's is fully licensed for interstate moves (USDOT) and carries comprehensive cargo and liability insurance. Certificates available on request.",
  },
  {
    q: "Do you provide free estimates?",
    a: "Absolutely — free virtual or in-home estimates with no obligation. Most quotes come back within 24 hours.",
  },
  {
    q: "What happens if something gets damaged?",
    a: "All shipments include basic released-value protection. We also offer full-value protection so anything damaged is repaired, replaced, or reimbursed at full value.",
  },
  {
    q: "Do you handle pianos, safes, and fine art?",
    a: "Yes. Our specialty team is trained in rigging and crating for high-value items. Climate-controlled transit available.",
  },
  {
    q: "Is there a cancellation fee?",
    a: "No fee if you cancel 72+ hours before your scheduled move. Within 72 hours a small rescheduling fee may apply.",
  },
  {
    q: "Do your crews wear uniforms and arrive in marked trucks?",
    a: "Always. Every crew member is uniformed, background-checked, and arrives in a Murray's-branded truck.",
  },
  {
    q: "Can I store my items before delivery?",
    a: "Yes — we offer flexible short and long-term storage in our climate-controlled, 24/7-monitored warehouse.",
  },
];

export const STATS = [
  { value: "47", suffix: "+", label: "Years in business" },
  { value: "12,400", suffix: "+", label: "Happy moves" },
  { value: "4.9", suffix: "/5", label: "Google rating" },
  { value: "98", suffix: "%", label: "On-time arrivals" },
];
