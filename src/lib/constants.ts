export const brand = {
  name: "Aiel Design & Printing Studio",
  shortName: "Aiel Studio",
  tagline: "Bring Your Ideas to Life",
  phone: "+91 98765 43210",
  whatsapp: "+919876543210",
  email: "hello@aielstudio.com",
  address: "Your City, India",
  hours: {
    weekdays: "Mon – Sat: 9:00 AM – 8:00 PM",
    sunday: "Sunday: 10:00 AM – 4:00 PM",
  },
  social: {
    instagram: "https://instagram.com/aielstudio",
    facebook: "https://facebook.com/aielstudio",
    youtube: "https://youtube.com/@aielstudio",
  },
} as const;

export const stats = [
  { value: "10000+", label: "Products Printed" },
  { value: "500+", label: "Business Clients" },
  { value: "99%", label: "Customer Satisfaction" },
  { value: "48 Hours", label: "Fast Delivery" },
] as const;

export const services = [
  { name: "DTF Printing", icon: "shirt" },
  { name: "Sublimation Printing", icon: "flame" },
  { name: "Vinyl Printing", icon: "layers" },
  { name: "UV Printing", icon: "sun" },
  { name: "Laser Engraving", icon: "zap" },
  { name: "Acrylic Works", icon: "gem" },
  { name: "Corporate Gifts", icon: "gift" },
  { name: "Photo Frames", icon: "frame" },
  { name: "Mugs Printing", icon: "coffee" },
  { name: "T-Shirt Printing", icon: "shirt" },
  { name: "Cap Printing", icon: "hard-hat" },
  { name: "Sticker Printing", icon: "sticker" },
  { name: "Packaging Printing", icon: "package" },
  { name: "Business Cards", icon: "credit-card" },
  { name: "Wedding Printing", icon: "heart" },
  { name: "Invitation Cards", icon: "mail" },
  { name: "ID Cards", icon: "badge" },
  { name: "Lanyards", icon: "link" },
  { name: "Sign Boards", icon: "signpost" },
  { name: "Flex Printing", icon: "scroll" },
  { name: "Canvas Printing", icon: "image" },
] as const;

export const products = [
  { name: "T-Shirts", moq: "1 pc", price: "₹299", image: "👕" },
  { name: "Oversized T-Shirts", moq: "1 pc", price: "₹449", image: "🧥" },
  { name: "Polo Shirts", moq: "5 pcs", price: "₹399", image: "👔" },
  { name: "Hoodies", moq: "5 pcs", price: "₹799", image: "🧥" },
  { name: "Caps", moq: "10 pcs", price: "₹199", image: "🧢" },
  { name: "Mugs", moq: "1 pc", price: "₹249", image: "☕" },
  { name: "Sipper Bottles", moq: "10 pcs", price: "₹349", image: "🥤" },
  { name: "Keychains", moq: "50 pcs", price: "₹49", image: "🔑" },
  { name: "Mouse Pads", moq: "10 pcs", price: "₹149", image: "🖱️" },
  { name: "Phone Cases", moq: "1 pc", price: "₹399", image: "📱" },
  { name: "Tote Bags", moq: "10 pcs", price: "₹199", image: "👜" },
  { name: "Gift Boxes", moq: "25 pcs", price: "₹99", image: "🎁" },
  { name: "Corporate Kits", moq: "25 pcs", price: "₹999", image: "💼" },
  { name: "Certificates", moq: "10 pcs", price: "₹79", image: "📜" },
  { name: "Brochures", moq: "100 pcs", price: "₹15", image: "📖" },
  { name: "Flyers", moq: "100 pcs", price: "₹8", image: "📄" },
  { name: "Visiting Cards", moq: "100 pcs", price: "₹5", image: "💳" },
  { name: "Letter Heads", moq: "100 pcs", price: "₹12", image: "📝" },
  { name: "Envelopes", moq: "100 pcs", price: "₹10", image: "✉️" },
  { name: "Stickers", moq: "100 pcs", price: "₹3", image: "🏷️" },
  { name: "Labels", moq: "500 pcs", price: "₹2", image: "🔖" },
  { name: "Packaging Boxes", moq: "50 pcs", price: "₹45", image: "📦" },
  { name: "Acrylic Products", moq: "5 pcs", price: "₹599", image: "💎" },
] as const;

export const workflowSteps = [
  {
    step: 1,
    title: "Customer Enquiry",
    details: ["Chat", "WhatsApp", "Call", "Website"],
  },
  {
    step: 2,
    title: "Requirement Discussion",
    details: ["Design", "Material", "Quantity", "Deadline"],
  },
  {
    step: 3,
    title: "Quotation",
    details: ["GST Included", "Timeline", "Payment Terms"],
  },
  {
    step: 4,
    title: "Artwork Approval",
    details: ["Customer previews design", "Approve online"],
  },
  {
    step: 5,
    title: "Advance Payment",
    details: ["Online", "UPI", "Cards", "Bank"],
  },
  {
    step: 6,
    title: "Printing Begins",
    details: ["DTF", "Laser", "UV", "Offset", "Sublimation"],
  },
  {
    step: 7,
    title: "Quality Inspection",
    details: ["Color Match", "Alignment", "Finishing"],
  },
  {
    step: 8,
    title: "Packing",
    details: ["Premium Packaging", "Eco Friendly"],
  },
  {
    step: 9,
    title: "Dispatch",
    details: ["Courier", "Pickup", "Bulk Delivery"],
  },
  {
    step: 10,
    title: "After Sales Support",
    details: ["Reorder", "Warranty", "Feedback", "Loyalty Rewards"],
  },
] as const;

export const whyChooseUs = [
  { title: "Premium Machines", description: "Latest DTF, UV & laser equipment for crisp output." },
  { title: "Eco Friendly Inks", description: "Safe, vibrant inks that last wash after wash." },
  { title: "Fast Delivery", description: "48-hour turnaround on most standard orders." },
  { title: "Affordable Pricing", description: "Competitive rates without compromising quality." },
  { title: "Corporate Bulk Orders", description: "Dedicated support for large-scale branding projects." },
  { title: "Professional Designers", description: "In-house team to polish your artwork for print." },
  { title: "Custom Branding", description: "Full brand identity solutions from logo to packaging." },
  { title: "Low MOQ", description: "Order from a single piece — perfect for startups." },
] as const;

export const portfolioItems = [
  { category: "Apparel", title: "Corporate T-Shirts", before: "👕", after: "✨" },
  { category: "Packaging", title: "Custom Gift Boxes", before: "📦", after: "🎁" },
  { category: "Stationery", title: "Business Cards", before: "💳", after: "💎" },
  { category: "Events", title: "Wedding Invitations", before: "💌", after: "💍" },
  { category: "Signage", title: "Flex Banners", before: "🪧", after: "🌟" },
  { category: "Gifts", title: "Corporate Kits", before: "💼", after: "🏆" },
  { category: "Apparel", title: "Custom Hoodies", before: "🧥", after: "🔥" },
  { category: "Products", title: "Branded Mugs", before: "☕", after: "☕" },
] as const;

export const reviews = [
  {
    name: "Rajesh Kumar",
    company: "TechStart Solutions",
    rating: 5,
    text: "Outstanding quality on our 500 corporate t-shirts. Fast delivery and excellent color matching!",
    source: "Google",
  },
  {
    name: "Priya Sharma",
    company: "Event Planners Co.",
    rating: 5,
    text: "Beautiful wedding invitations and thank-you cards. The team understood our vision perfectly.",
    source: "WhatsApp",
  },
  {
    name: "Amit Patel",
    company: "Retail Brand",
    rating: 5,
    text: "Best DTF printing in town. Vibrant colors, soft feel, and great pricing for bulk orders.",
    source: "Google",
  },
  {
    name: "Sneha Reddy",
    company: "Startup Founder",
    rating: 5,
    text: "Ordered just 10 custom mugs for our launch — they treated us like a big corporate client!",
    source: "Photo Review",
  },
] as const;

export const faqs = [
  {
    question: "What is your minimum order quantity?",
    answer: "We offer low MOQ — many products start from just 1 piece. Bulk discounts apply for larger quantities.",
  },
  {
    question: "How long does printing take?",
    answer: "Standard orders are completed within 48 hours. Complex or bulk orders may take 3–7 business days.",
  },
  {
    question: "Do you provide design services?",
    answer: "Yes! Our professional designers can create or refine your artwork at affordable rates.",
  },
  {
    question: "What file formats do you accept?",
    answer: "We accept AI, PSD, PDF, PNG, JPG, and SVG. For best results, provide vector files at 300 DPI.",
  },
  {
    question: "Is GST included in your quotes?",
    answer: "Yes, all quotations include GST. You'll receive a proper tax invoice with every order.",
  },
  {
    question: "Do you ship across India?",
    answer: "Yes, we ship pan-India via trusted courier partners. Local pickup is also available.",
  },
] as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Workflow", href: "#workflow" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerLinks = {
  services: services.slice(0, 8).map((s) => s.name),
  products: products.slice(0, 8).map((p) => p.name),
  company: ["About Us", "Our Workflow", "Portfolio", "Blog", "Careers"],
  legal: ["Terms & Conditions", "Privacy Policy", "Refund Policy", "Shipping Policy"],
} as const;

export const floatingProducts = [
  { emoji: "👕", label: "T-Shirt", x: "50%", y: "35%", delay: 0, scale: 1.2 },
  { emoji: "☕", label: "Mug", x: "25%", y: "55%", delay: 0.5, scale: 0.9 },
  { emoji: "🧢", label: "Cap", x: "75%", y: "50%", delay: 1, scale: 0.85 },
  { emoji: "👜", label: "Tote", x: "65%", y: "70%", delay: 1.5, scale: 0.95 },
  { emoji: "🔑", label: "Keychain", x: "30%", y: "75%", delay: 2, scale: 0.7 },
  { emoji: "📱", label: "Phone Case", x: "80%", y: "30%", delay: 0.8, scale: 0.8 },
  { emoji: "🥤", label: "Bottle", x: "15%", y: "35%", delay: 1.2, scale: 0.85 },
  { emoji: "🏷️", label: "Stickers", x: "55%", y: "80%", delay: 1.8, scale: 0.75 },
  { emoji: "💳", label: "Cards", x: "40%", y: "25%", delay: 0.3, scale: 0.8 },
  { emoji: "📄", label: "Flyers", x: "70%", y: "85%", delay: 2.2, scale: 0.7 },
  { emoji: "📦", label: "Packaging", x: "20%", y: "65%", delay: 1.6, scale: 0.9 },
  { emoji: "🎁", label: "Gift Box", x: "85%", y: "60%", delay: 2.5, scale: 0.85 },
] as const;
