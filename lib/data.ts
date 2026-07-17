import {
  Globe,
  Code2,
  Search,
  Smartphone,
  ShoppingCart,
  LayoutTemplate,
  Wrench,
  Gauge,
  TrendingUp,
  Building2,
  Zap,
  Palette,
  ShieldCheck,
  Infinity as InfinityIcon,
  Rocket,
  DollarSign,
} from 'lucide-react';
import type { Service, Feature, PortfolioItem, PricingPlan, Testimonial, FaqItem, StatItem, BlogPost } from '@/types';

export const siteConfig = {
  name: 'Weblix Digital World',
  shortName: 'Weblix',
  tagline: 'Professional Web Design & SEO Services',
  description:
    'Weblix Digital World creates premium websites, eCommerce stores, SEO strategies, digital marketing campaigns, and responsive business websites for companies across Sri Lanka.',
  url: 'https://weblixdigitalworld.com',
  phone: '+94 72 960 3963',
  phoneHref: '+94729603963',
  email: 'weblixdigitalworld@gmail.com',
  location: 'Batticaloa, Sri Lanka',
  whatsapp: 'https://wa.me/94729603963',
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const services: Service[] = [
  {
    slug: 'website-design',
    icon: Palette,
    title: 'Website Design',
    description:
      'Stunning, on-brand designs crafted to make a striking first impression and build instant trust with your visitors.',
    features: ['Custom UI/UX', 'Brand-matched visuals', 'Conversion-focused layout'],
  },
  {
    slug: 'website-development',
    icon: Code2,
    title: 'Website Development',
    description:
      'Fast, secure, and scalable websites built with modern frameworks so your business grows without limits.',
    features: ['Modern tech stack', 'Clean architecture', 'Scalable codebase'],
  },
  {
    slug: 'seo-optimization',
    icon: Search,
    title: 'SEO Optimization',
    description:
      'Rank higher on Google with technical SEO, on-page optimization, and content strategies that drive organic traffic.',
    features: ['Keyword strategy', 'Technical SEO audit', 'Local SEO'],
  },
  {
    slug: 'responsive-design',
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Pixel-perfect experiences on every screen size, from large desktops to the smallest mobile devices.',
    features: ['Mobile-first build', 'Cross-device testing', 'Fluid layouts'],
  },
  {
    slug: 'ecommerce-websites',
    icon: ShoppingCart,
    title: 'E-commerce Websites',
    description: 'Beautiful, high-converting online stores with secure payments and seamless checkout experiences.',
    features: ['Secure payments', 'Inventory management', 'Optimized checkout'],
  },
  {
    slug: 'landing-pages',
    icon: LayoutTemplate,
    title: 'Landing Pages',
    description: 'High-converting landing pages engineered to turn visitors into leads and customers, fast.',
    features: ['A/B tested layouts', 'Fast load speed', 'Lead capture forms'],
  },
  {
    slug: 'website-maintenance',
    icon: Wrench,
    title: 'Website Maintenance',
    description: 'Ongoing updates, backups, and monitoring so your website stays fast, secure, and always online.',
    features: ['Regular updates', 'Uptime monitoring', 'Priority support'],
  },
  {
    slug: 'speed-optimization',
    icon: Gauge,
    title: 'Speed Optimization',
    description:
      'We fine-tune every layer of your site so pages load instantly, keeping visitors engaged and Google happy.',
    features: ['Image optimization', 'Code splitting', 'Caching strategy'],
  },
  {
    slug: 'google-ranking',
    icon: TrendingUp,
    title: 'Google Ranking',
    description: 'Data-driven strategies to push your business to the top of search results and stay there.',
    features: ['Competitor analysis', 'Content optimization', 'Backlink strategy'],
  },
  {
    slug: 'business-websites',
    icon: Building2,
    title: 'Business Websites',
    description:
      'Professional, trustworthy websites tailored for corporates, clinics, law firms, and service businesses.',
    features: ['Professional branding', 'Trust-building layout', 'Clear CTAs'],
  },
];

export const whyChooseUs: Feature[] = [
  { icon: Rocket, title: 'Fast Delivery', description: 'Launch-ready websites delivered on time, every time.' },
  { icon: Palette, title: 'Premium Design', description: "Modern, elegant visuals that reflect your brand's quality." },
  {
    icon: Search,
    title: 'SEO Optimized',
    description: 'Every page built with search visibility in mind from day one.',
  },
  {
    icon: Smartphone,
    title: '100% Responsive',
    description: 'Flawless experience across desktop, tablet, and mobile.',
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Premium quality websites that fit small business budgets.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Websites',
    description: 'Built with security best practices to protect your business.',
  },
  { icon: InfinityIcon, title: 'Lifetime Support', description: "We're here long after launch, whenever you need us." },
  {
    icon: Zap,
    title: 'Latest Technologies',
    description: 'Next.js, React, and modern tooling for a future-proof site.',
  },
];

export const portfolioCategories = [
  'All',
  'Restaurant',
  'Travel',
  'Corporate',
  'Portfolio',
  'E-commerce',
  'Real Estate',
  'Hotel',
  'Medical',
];

export const portfolio: PortfolioItem[] = [
  {
    id: 'PearlGo',
    title: 'PearlGo',
    category: 'Travel',
    description:
      'A dynamic travel booking platform for exploring Sri Lanka, featuring curated tours and seamless reservations.',
    image: 'PearlGo.jpg',
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    href: 'https://pearlgo.vercel.app/',
  },
  {
    id: 'ceylon-travels',
    title: 'Ceylon Travels',
    category: 'Travel',
    description: 'An immersive travel booking platform showcasing curated tour packages across Sri Lanka.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop',
    tech: ['Next.js', 'TypeScript', 'Stripe'],
    href: '#',
  },
  {
    id: 'Sneha-portfolio',
    title: 'Sneha Portfolio',
    category: 'Portfolio',
    description:
      'A sleek, modern portfolio website for a creative professional, highlighting projects and skills with a clean design.',
    image: '/images/sneha.png',
    tech: ['Next.js', 'React Hook Form', 'Zod'],
    href: 'https://sneha-portfolio-n2e7x88uw-snehas-projects-09e56dfb.vercel.app/',
  },
  {
    id: 'aria-portfolio',
    title: 'Aria Studio',
    category: 'Portfolio',
    description: 'A minimal, image-forward portfolio for a design studio built to showcase creative work.',
    image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=1200&auto=format&fit=crop',
    tech: ['Next.js', 'Framer Motion'],
    href: '#',
  },
  {
    id: 'luxecart',
    title: 'LuxeCart',
    category: 'E-commerce',
    description: 'A premium fashion storefront with a seamless cart, checkout, and product discovery flow.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
    tech: ['Next.js', 'Stripe', 'Tailwind CSS'],
    href: '#',
  },
  {
    id: 'urban-estates',
    title: 'Urban Estates',
    category: 'Real Estate',
    description: 'A property listing platform with advanced search, filters, and immersive galleries.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop',
    tech: ['Next.js', 'TypeScript', 'Google Maps'],
    href: '#',
  },
  {
    id: 'azure-resort',
    title: 'Azure Resort & Spa',
    category: 'Hotel',
    description: 'A luxurious hotel website with room booking, gallery, and dynamic availability.',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1200&auto=format&fit=crop',
    tech: ['Next.js', 'Framer Motion', 'React Hook Form'],
    href: '#',
  },
  {
    id: 'carewell-clinic',
    title: 'CareWell Clinic',
    category: 'Medical',
    description: 'A trustworthy clinic website with doctor profiles, appointment booking, and service pages.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop',
    tech: ['Next.js', 'Zod', 'Tailwind CSS'],
    href: '#',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '30,000 + LKR',
    period: 'one-time',
    description: 'Perfect for small businesses that need a professional online presence fast.',
    delivery: '5-7 Days',
    support: '30 Days Support',
    features: [
      'Up to 5 Pages',
      'Responsive Design',
      'Basic SEO Setup',
      'Contact Form',
      '1 Round of Revisions',
      'Free Domain Guidance',
    ],
  },
  {
    name: 'Professional',
    price: '60,000 + LKR',
    period: 'one-time',
    description: 'Our most popular package for growing businesses that need more power and polish.',
    delivery: '10-14 Days',
    support: '90 Days Support',
    highlighted: true,
    features: [
      'Up to 12 Pages',
      'Custom UI/UX Design',
      'Advanced SEO Optimization',
      'Blog / CMS Integration',
      '3 Rounds of Revisions',
      'Speed Optimization',
      'Google Analytics Setup',
      'Social Media Integration',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'quote',
    description: 'A fully tailored solution for large businesses, e-commerce stores, and complex platforms.',
    delivery: '3-6 Weeks',
    support: '1 Year Support',
    features: [
      'Unlimited Pages',
      'E-commerce Functionality',
      'Custom Web Application',
      'Advanced SEO & Marketing',
      'Unlimited Revisions',
      'Priority Support',
      'Dedicated Project Manager',
      'Third-Party Integrations',
    ],
  },
];

export const stats: StatItem[] = [
  { label: 'Projects Completed', value: 25, suffix: '+' },
  { label: 'Happy Clients', value: 20, suffix: '+' },
  { label: 'Years Experience', value: 3, suffix: '+' },
  { label: 'Client Satisfaction', value: 98, suffix: '%' },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Nadeesha Perera',
    business: 'Owner, Saffron Kitchen',
    review:
      "Weblix transformed our restaurant's online presence completely. Reservations doubled within the first month of launch.",
    avatarSeed: 'Nadeesha',
  },
  {
    name: 'Ahmed Rizwan',
    business: 'Founder, Ceylon Travels',
    review:
      'The booking platform they built is fast, beautiful, and easy for our customers to use. Truly professional work.',
    avatarSeed: 'Ahmed',
  },
  {
    name: 'Sarah Fernando',
    business: 'CEO, Nexora Corporate',
    review:
      'Our new corporate website finally reflects the quality of our services. The team was responsive and detail-oriented.',
    avatarSeed: 'Sarah',
  },
  {
    name: 'Dinesh Kumar',
    business: 'Director, Urban Estates',
    review:
      'Lead generation improved dramatically after launch. The SEO work they did put us on the first page of Google.',
    avatarSeed: 'Dinesh',
  },
  {
    name: 'Priya Jayasuriya',
    business: 'Owner, Azure Resort & Spa',
    review: 'Stunning design and flawless performance. Our booking rate increased significantly since the redesign.',
    avatarSeed: 'Priya',
  },
  {
    name: 'Mohamed Farhan',
    business: 'Manager, CareWell Clinic',
    review:
      'Patients now book appointments online with ease. The site is fast, professional, and exactly what we needed.',
    avatarSeed: 'Farhan',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'How long does a website take?',
    answer:
      "Most business websites take 5 to 14 days depending on complexity. E-commerce stores and custom platforms can take 3 to 6 weeks. We'll give you a clear timeline before the project starts.",
  },
  {
    question: 'Do you provide hosting?',
    answer:
      'Yes, we can set up fast, secure hosting for your website, or help you connect your own hosting provider. We also handle deployment on platforms like Vercel for optimal performance.',
  },
  {
    question: 'Can you redesign my website?',
    answer:
      'Absolutely. We specialize in redesigning outdated websites into modern, high-converting experiences while preserving your existing content and SEO rankings.',
  },
  {
    question: 'Do you provide SEO?',
    answer:
      'Yes, every website we build includes on-page SEO fundamentals, and we offer advanced SEO packages including keyword research, content strategy, and ongoing optimization.',
  },
  {
    question: 'Can I update the website later?',
    answer:
      "Yes. We build sites that are easy to manage, and can include a simple content management system so you can update text and images yourself. We also offer maintenance plans if you'd prefer we handle it.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-your-business-needs-a-professional-website',
    title: 'Why Your Business Needs a Professional Website in 2026',
    excerpt:
      "In a digital-first world, your website is often the first impression customers have of your business. Here's why it matters more than ever.",
    content: [
      'Your website is frequently the very first interaction a potential customer has with your brand. Before they call, visit, or buy, they look you up online. A dated, slow, or confusing website can quietly cost you customers every single day, while a polished one builds trust in seconds.',
      'Beyond first impressions, a professional website works as a 24/7 sales representative. It answers questions, showcases your work, and guides visitors toward booking a call or making a purchase, without you lifting a finger.',
      'Search engines also reward well-built websites with better visibility. Clean code, fast load times, and mobile-friendly layouts all contribute to how easily new customers can find you on Google.',
      "Investing in a professional website isn't an expense, it's infrastructure for growth. The businesses that treat their website as a core asset consistently outperform those that treat it as an afterthought.",
    ],
    category: 'Strategy',
    date: '2026-06-02',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    slug: 'seo-basics-every-business-owner-should-know',
    title: 'SEO Basics Every Business Owner Should Know',
    excerpt:
      'Search Engine Optimization can feel overwhelming, but a few fundamentals go a long way toward getting found online.',
    content: [
      "Search Engine Optimization is the practice of improving your website so it appears higher in search results for terms your customers are already searching for. It's one of the highest-return investments a small business can make.",
      'Start with the fundamentals: fast page load times, mobile-friendly design, clear page titles, and descriptive meta descriptions. These signal to search engines that your site deserves to be shown to searchers.',
      'Content matters too. Regularly publishing helpful, relevant content around your services builds authority over time and gives search engines more reasons to rank you for related searches.',
      'Finally, local SEO, claiming your Google Business Profile, gathering reviews, and using location-specific keywords, is essential for businesses that serve a specific city or region.',
    ],
    category: 'SEO',
    date: '2026-05-18',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1571677246347-5040036b95cc?q=80&w=1200&auto=format&fit=crop',
  },
  {
    slug: 'signs-its-time-to-redesign-your-website',
    title: "5 Signs It's Time to Redesign Your Website",
    excerpt: "Not sure if your website needs a refresh? These five warning signs mean it's time for a change.",
    content: [
      "If your website hasn't been updated in more than three years, it likely doesn't reflect current design standards, and visitors notice. Design trends and user expectations evolve quickly.",
      "Slow load times are another red flag. If your pages take more than a few seconds to load, you're losing visitors before they even see your content.",
      "A website that isn't fully responsive on mobile devices is actively costing you business, since the majority of web traffic today comes from phones and tablets.",
      "If your site isn't generating leads, isn't ranking on Google, or simply doesn't reflect the quality of your business anymore, it's time for a redesign that works as hard as you do.",
    ],
    category: 'Design',
    date: '2026-04-27',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
  },
];

export const budgetOptions = ['Under 30,000 LKR', '30,000 - 60,000 LKR', '60,000+ LKR', 'Not sure yet'];
