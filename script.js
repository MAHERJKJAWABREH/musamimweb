/* ==========================================
   PixelCraft Studio — Main Script
   ========================================== */

(function () {
    'use strict';

    /* ------------------------------------------
       Data
       ------------------------------------------ */

    const INDUSTRIES = [
        { icon: '🍽️', name: 'Restaurants & Cafés', desc: 'Menus, reservations, and mouth-watering visuals.', filter: 'restaurant' },
        { icon: '🛋️', name: 'Furniture Stores', desc: 'Showrooms that convert browsers into buyers.', filter: 'furniture' },
        { icon: '🛒', name: 'Supermarkets', desc: 'Fast, searchable, and built for heavy traffic.', filter: 'supermarket' },
        { icon: '👗', name: 'Fashion Brands', desc: 'Editorial layouts with effortless checkout.', filter: 'fashion' },
        { icon: '🏥', name: 'Healthcare', desc: 'Trustworthy design with clear patient journeys.', filter: 'healthcare' },
        { icon: '🏠', name: 'Real Estate', desc: 'Listings that sell the lifestyle, not just the walls.', filter: 'real-estate' },
        { icon: '💻', name: 'Technology', desc: 'SaaS landing pages built to convert sign-ups.', filter: 'technology' },
        { icon: '💳', name: 'Finance', desc: 'Secure, credible, and clear financial experiences.', filter: 'finance' }
    ];

    const GRADIENTS = [
        'linear-gradient(135deg, #ff3d68 0%, #7c5cff 100%)',
        'linear-gradient(135deg, #7c5cff 0%, #00e6b8 100%)',
        'linear-gradient(135deg, #ffb547 0%, #ff3d68 100%)',
        'linear-gradient(135deg, #00e6b8 0%, #1e8bff 100%)',
        'linear-gradient(135deg, #ff6b35 0%, #f7b733 100%)',
        'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)',
        'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)',
        'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)',
        'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
        'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        'linear-gradient(135deg, #c31432 0%, #240b36 100%)'
    ];

    const PROJECTS = [
        {
            id: 1, title: 'Saffron & Smoke', category: 'restaurant', icon: '🍽️',
            desc: 'A cinematic dining experience with online reservations and a dynamic seasonal menu.',
            client: 'Saffron & Smoke Group', year: '2025', service: 'Website + Branding',
            stats: [{ v: '+240%', l: 'Reservations' }, { v: '1.2s', l: 'Load Time' }, { v: '4.9★', l: 'Reviews' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'Figma']
        },
        {
            id: 2, title: 'Nordhaus Living', category: 'furniture', icon: '🛋️',
            desc: 'A minimal Scandinavian showroom with AR preview and smart room filters.',
            client: 'Nordhaus Living', year: '2025', service: 'E-Commerce',
            stats: [{ v: '+185%', l: 'Online Sales' }, { v: '3.4x', l: 'Avg. Order' }, { v: '58%', l: 'Return Rate' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'AR Viewer']
        },
        {
            id: 3, title: 'FreshCart Market', category: 'supermarket', icon: '🛒',
            desc: 'A lightning-fast grocery platform with live inventory and one-tap reordering.',
            client: 'FreshCart Inc.', year: '2024', service: 'Web App',
            stats: [{ v: '+310%', l: 'Online Orders' }, { v: '0.9s', l: 'Load Time' }, { v: '92%', l: 'Retention' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'PWA']
        },
        {
            id: 4, title: 'Atelier Muse', category: 'fashion', icon: '👗',
            desc: 'An editorial fashion boutique with lookbooks, drop alerts, and frictionless checkout.',
            client: 'Atelier Muse', year: '2025', service: 'E-Commerce',
            stats: [{ v: '+275%', l: 'Conversions' }, { v: '+140%', l: 'Time on Site' }, { v: '21k', l: 'Subscribers' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'Stripe']
        },
        {
            id: 5, title: 'Vitalis Care', category: 'healthcare', icon: '🏥',
            desc: 'A calm, accessible patient portal with appointment booking and doctor profiles.',
            client: 'Vitalis Health', year: '2024', service: 'Portal + UX',
            stats: [{ v: 'AA', l: 'Accessibility' }, { v: '-45%', l: 'No-Shows' }, { v: '24/7', l: 'Booking' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'WCAG 2.1']
        },
        {
            id: 6, title: 'Skyline Estates', category: 'real-estate', icon: '🏠',
            desc: 'An immersive property marketplace with 3D tours and intelligent search filters.',
            client: 'Skyline Group', year: '2025', service: 'Marketplace',
            stats: [{ v: '+420%', l: 'Leads' }, { v: '1.4s', l: 'Load Time' }, { v: '640+', l: 'Listings' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'Map API']
        },
        {
            id: 7, title: 'Orbit Analytics', category: 'technology', icon: '💻',
            desc: 'A high-converting SaaS landing page with interactive product demos.',
            client: 'Orbit Labs', year: '2025', service: 'Landing Page',
            stats: [{ v: '+190%', l: 'Sign-ups' }, { v: '68%', l: 'Demo Views' }, { v: 'A+', l: 'Lighthouse' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'Canvas']
        },
        {
            id: 8, title: 'Meridian Capital', category: 'finance', icon: '💳',
            desc: 'A secure investment dashboard with real-time charts and clear reporting.',
            client: 'Meridian Capital', year: '2024', service: 'Web App',
            stats: [{ v: '+160%', l: 'Active Users' }, { v: '99.9%', l: 'Uptime' }, { v: 'ISO', l: 'Certified' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'SVG Charts']
        },
        {
            id: 9, title: 'Bloom & Bean', category: 'restaurant', icon: '☕',
            desc: 'A cozy coffee shop site with loyalty program and online pre-orders.',
            client: 'Bloom & Bean', year: '2024', service: 'Website',
            stats: [{ v: '+130%', l: 'Pre-Orders' }, { v: '2.1k', l: 'Members' }, { v: '4.8★', l: 'Rating' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage']
        },
        {
            id: 10, title: 'Timber & Tone', category: 'furniture', icon: '🪑',
            desc: 'A boutique handcrafted furniture story with artisan profiles and gallery.',
            client: 'Timber & Tone', year: '2024', service: 'Brand + Website',
            stats: [{ v: '+95%', l: 'Inquiries' }, { v: '+60%', l: 'Avg. Value' }, { v: '100', l: 'Lighthouse' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'GSAP']
        },
        {
            id: 11, title: 'Daily Basket', category: 'supermarket', icon: '🥦',
            desc: 'A neighborhood grocery store site with same-day delivery zones.',
            client: 'Daily Basket', year: '2025', service: 'E-Commerce',
            stats: [{ v: '+205%', l: 'Deliveries' }, { v: '18min', l: 'Avg. Build' }, { v: '4.7★', l: 'Rating' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'PWA']
        },
        {
            id: 12, title: 'Velo Sportswear', category: 'fashion', icon: '👟',
            desc: 'A bold performance-wear brand with drop culture and athlete stories.',
            client: 'Velo Athletics', year: '2025', service: 'E-Commerce',
            stats: [{ v: '+320%', l: 'Drop Sales' }, { v: '8.4k', l: 'Waitlist' }, { v: 'A+', l: 'Lighthouse' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'Web Animations']
        },
        {
            id: 13, title: 'SmileWorks Dental', category: 'healthcare', icon: '🦷',
            desc: 'A friendly dental clinic site with virtual consultations and clear pricing.',
            client: 'SmileWorks', year: '2024', service: 'Website',
            stats: [{ v: '+175%', l: 'Bookings' }, { v: '-38%', l: 'Phone Calls' }, { v: 'AA', l: 'Accessibility' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'Booking API']
        },
        {
            id: 14, title: 'Urban Nest Realty', category: 'real-estate', icon: '🏙️',
            desc: 'A modern city-living guide with neighborhood insights and saved searches.',
            client: 'Urban Nest', year: '2024', service: 'Website',
            stats: [{ v: '+260%', l: 'Inquiries' }, { v: '2.2s', l: 'Load Time' }, { v: '310+', l: 'Listings' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'Map API']
        },
        {
            id: 15, title: 'Nimbus Cloud', category: 'technology', icon: '☁️',
            desc: 'A developer-first cloud platform with docs, pricing, and live demos.',
            client: 'Nimbus Systems', year: '2025', service: 'Landing + Docs',
            stats: [{ v: '+230%', l: 'Trials' }, { v: '0.7s', l: 'Load Time' }, { v: '100', l: 'Lighthouse' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'MDX Docs']
        },
        {
            id: 16, title: 'Northstar Wealth', category: 'finance', icon: '📈',
            desc: 'A premium wealth-management site with calculators and advisor booking.',
            client: 'Northstar Wealth', year: '2024', service: 'Website',
            stats: [{ v: '+145%', l: 'Qualified Leads' }, { v: '3.2min', l: 'Time on Site' }, { v: 'AAA', l: 'Security' }],
            tech: ['HTML', 'CSS', 'JavaScript', 'Calculators']
        }
    ];

    /* Live, fully designed websites — one complete demo site per industry */
    const DEMOS = [
        {
            brand: 'Saffron & Smoke', category: 'restaurant', label: 'Restaurant',
            desc: 'Menu, story, gallery and a working reservation flow.',
            path: 'demos/restaurant.html', icon: '🍽️',
            grad: 'linear-gradient(145deg,#14251f 0%,#2f4c3f 60%,#b98d3e 100%)',
            font: 'Fine dining · Levantine'
        },
        {
            brand: 'Nordhaus Living', category: 'furniture', label: 'Furniture',
            desc: 'Editorial showroom, collections, and a live shopping bag.',
            path: 'demos/furniture.html', icon: '🛋️',
            grad: 'linear-gradient(145deg,#f4efe7 0%,#d8c8b2 55%,#a9552f 100%)',
            font: 'Scandinavian · Warm'
        },
        {
            brand: 'FreshCart Market', category: 'supermarket', label: 'Supermarket',
            desc: 'Departments, daily deals, and add-to-cart interactions.',
            path: 'demos/supermarket.html', icon: '🛒',
            grad: 'linear-gradient(145deg,#12653f 0%,#1f8a55 55%,#c8f169 100%)',
            font: 'Retail · Conversion-led'
        },
        {
            brand: 'Atelier Muse', category: 'fashion', label: 'Fashion',
            desc: 'Bodoni headlines, lookbook, and a bag that counts.',
            path: 'demos/fashion.html', icon: '👗',
            grad: 'linear-gradient(145deg,#111110 0%,#3a3833 55%,#b08d57 100%)',
            font: 'Editorial · Monochrome'
        },
        {
            brand: 'Vitalis Care', category: 'healthcare', label: 'Healthcare',
            desc: 'Accessible clinic site with appointment requests and doctors.',
            path: 'demos/healthcare.html', icon: '🏥',
            grad: 'linear-gradient(145deg,#1d5f8a 0%,#3f9b86 55%,#d4ece4 100%)',
            font: 'Clinical · Trust-first'
        },
        {
            brand: 'Skyline Estates', category: 'real-estate', label: 'Real Estate',
            desc: 'Property search, featured listings, and neighbourhood guides.',
            path: 'demos/real-estate.html', icon: '🏠',
            grad: 'linear-gradient(145deg,#0f2238 0%,#1c3d5c 55%,#c8a35a 100%)',
            font: 'Premium · Property'
        },
        {
            brand: 'Orbit Analytics', category: 'technology', label: 'Technology',
            desc: 'SaaS landing page with dashboard, pricing, and FAQ.',
            path: 'demos/technology.html', icon: '💻',
            grad: 'linear-gradient(145deg,#0b0c12 0%,#3a2f8f 55%,#22d3ee 100%)',
            font: 'SaaS · Product-led'
        },
        {
            brand: 'Meridian Capital', category: 'finance', label: 'Finance',
            desc: 'Fee-only advisory site with performance and disclosure layers.',
            path: 'demos/finance.html', icon: '💳',
            grad: 'linear-gradient(145deg,#0e2a22 0%,#1f4a3c 55%,#b8924a 100%)',
            font: 'Institutional · Quiet'
        }
    ];

    const DEMO_BY_CATEGORY = DEMOS.reduce((acc, d) => {
        acc[d.category] = d.path;
        return acc;
    }, {});

    const demoFor = (project) => DEMO_BY_CATEGORY[project.category] || 'portfolio.html';
    const demoBrandFor = (project) => {
        const demo = DEMOS.find((d) => d.category === project.category);
        return demo ? demo.brand : '';
    };

    const SERVICES = [
        {
            icon: '🎨', name: 'Web Design', filter: null,
            desc: 'Bold, responsive designs that capture your brand essence and guide visitors toward action.',
            features: ['Custom Layouts', 'Responsive', 'Design Systems']
        },
        {
            icon: '🛍️', name: 'E-Commerce', filter: 'supermarket',
            desc: 'Powerful online stores with seamless checkout, inventory management, and conversion optimization.',
            features: ['Checkout Flow', 'Product Filters', 'Payments']
        },
        {
            icon: '✨', name: 'Brand Identity', filter: 'fashion',
            desc: 'Complete visual identities — from logos and color systems to typography and brand guidelines.',
            features: ['Logo Design', 'Guidelines', 'Voice & Tone']
        },
        {
            icon: '🧠', name: 'UI/UX Design', filter: 'technology',
            desc: 'Research-driven interfaces that delight users and remove friction from every interaction.',
            features: ['User Research', 'Prototypes', 'Usability Testing']
        },
        {
            icon: '⚙️', name: 'Development', filter: 'finance',
            desc: 'Clean, performant, and scalable code. Built with modern standards and battle-tested practices.',
            features: ['Clean Code', 'Performance', 'SEO Ready']
        },
        {
            icon: '🚀', name: 'SEO & Marketing', filter: 'restaurant',
            desc: 'Get found, get clicks, get customers. Data-backed strategies that compound over time.',
            features: ['Technical SEO', 'Content Strategy', 'Analytics']
        }
    ];

    const PROCESS_STEPS = [
        { title: 'Discover', desc: 'We dig into your business, audience, and competitors to uncover the real opportunity.' },
        { title: 'Strategize', desc: 'We map the user journey, define success metrics, and craft a clear roadmap.' },
        { title: 'Design', desc: 'We translate strategy into bold visuals and intuitive interfaces, iterating with you.' },
        { title: 'Develop', desc: 'We build fast, accessible, and scalable code with obsessive attention to detail.' },
        { title: 'Launch & Grow', desc: 'We ship, measure, and refine — because great websites are never finished.' }
    ];

    const TESTIMONIALS = [
        {
            text: '"PixelCraft completely rebuilt our restaurant site and our reservations more than doubled in the first quarter. They understood our brand better than we did."',
            name: 'Amira Haddad', role: 'Owner, Saffron & Smoke', initials: 'AH'
        },
        {
            text: '"The e-commerce experience they built is stunning and blazing fast. Our online furniture sales jumped 185% and customers keep telling us how easy it is to buy."',
            name: 'Jonas Weber', role: 'CEO, Nordhaus Living', initials: 'JW'
        },
        {
            text: '"Our grocery platform handles thousands of orders daily without a hitch. The team delivered on time, on budget, and exceeded every expectation."',
            name: 'Priya Raman', role: 'COO, FreshCart', initials: 'PR'
        },
        {
            text: '"They took our vague ideas and turned them into a fashion site that actually feels like our brand. The drop alerts feature alone drove 8,000 new subscribers."',
            name: 'Leila Moreau', role: 'Founder, Atelier Muse', initials: 'LM'
        },
        {
            text: '"Accessibility was non-negotiable for our clinic. PixelCraft delivered a WCAG-compliant portal that our older patients genuinely love using."',
            name: 'Dr. Marcus Lee', role: 'Director, Vitalis Care', initials: 'ML'
        },
        {
            text: '"Our real estate leads grew 420% after launch. The search experience is so good that clients spend minutes exploring instead of bouncing."',
            name: 'Sofia Rossi', role: 'CMO, Skyline Estates', initials: 'SR'
        }
    ];

    const TEAM = [
        { name: 'Sami Khalil', role: 'Founder & Creative Director', initials: 'SK', bio: 'Designs with intent and leads every project with strategy first.', color: 'linear-gradient(135deg,#ff3d68,#7c5cff)' },
        { name: 'Elena Novak', role: 'Lead UX Designer', initials: 'EN', bio: 'Turns messy user problems into elegant, obvious solutions.', color: 'linear-gradient(135deg,#7c5cff,#00e6b8)' },
        { name: 'Daniyal Aziz', role: 'Head of Engineering', initials: 'DA', bio: 'Obsessed with performance budgets and pixel-perfect builds.', color: 'linear-gradient(135deg,#ffb547,#ff3d68)' },
        { name: 'Maya Torres', role: 'Brand Strategist', initials: 'MT', bio: 'Finds the human truth that makes brands unforgettable.', color: 'linear-gradient(135deg,#00e6b8,#1e8bff)' }
    ];

    const VALUES = [
        { icon: '🎯', name: 'Clarity Over Chaos', desc: 'Simple is harder than complex. We fight for clarity in every decision.' },
        { icon: '🔥', name: 'Bold by Default', desc: 'Safe design is forgettable. We push for work that has a point of view.' },
        { icon: '📊', name: 'Evidence-Led', desc: 'Opinions are nice. Data, testing, and results are better.' },
        { icon: '🤝', name: 'Radical Honesty', desc: 'We tell you what we think, even when it is not what you want to hear.' },
        { icon: '♿', name: 'Accessible Always', desc: 'Great design works for everyone, not just the majority.' },
        { icon: '🌱', name: 'Built to Last', desc: 'We write code and design systems that scale with your business.' }
    ];

    const TIMELINE = [
        { year: '2013', title: 'The First Pixel', desc: 'PixelCraft starts as a two-person studio in a small apartment with one laptop and a lot of coffee.' },
        { year: '2016', title: 'First Big Break', desc: 'We land our first restaurant group client, setting the foundation for our hospitality practice.' },
        { year: '2019', title: 'Going Full-Stack', desc: 'The team grows to 8 and we add in-house engineering, expanding beyond design-only projects.' },
        { year: '2022', title: 'Award Season', desc: 'We receive our first major design award and cross the 100-project milestone.' },
        { year: '2025', title: '150 & Counting', desc: 'Today we are a 14-person studio serving clients across 24 industries worldwide.' }
    ];

    const FAQS = [
        { q: 'How long does a typical website project take?', a: 'Most projects take 4–8 weeks depending on scope. A simple marketing site can launch in 3 weeks, while a full e-commerce platform may take 10–12 weeks. We share a detailed timeline before we start.' },
        { q: 'How much does a website cost?', a: 'Projects start around $5,000 for focused landing pages and range up to $100,000+ for complex platforms. Every quote is custom-built around your scope, not a rigid template.' },
        { q: 'Do you work with businesses outside the US?', a: 'Absolutely. We work with clients across Europe, the Middle East, and Asia. We schedule overlapping hours and handle all communication asynchronously so time zones never slow you down.' },
        { q: 'Will I own the website when it is done?', a: 'Yes. You own 100% of the design files, source code, and content. We hand everything over with documentation and a training session.' },
        { q: 'Do you offer ongoing maintenance?', a: 'Yes. We offer monthly care plans covering updates, backups, security monitoring, and small design tweaks so your site stays fast and fresh.' },
        { q: 'Can you work with our existing brand?', a: 'Of course. We can design within your current brand guidelines, or help you evolve them. We will audit your existing assets before recommending a direction.' }
    ];

    /* ------------------------------------------
       Helpers
       ------------------------------------------ */

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    const categoryLabel = (key) => {
        const map = {
            restaurant: 'Restaurant', furniture: 'Furniture', supermarket: 'Supermarket',
            fashion: 'Fashion', healthcare: 'Healthcare', 'real-estate': 'Real Estate',
            technology: 'Technology', finance: 'Finance'
        };
        return map[key] || key;
    };

    const gradientFor = (project) => GRADIENTS[(project.id - 1) % GRADIENTS.length];

    const projectThumb = (project) => `
        <div class="project-thumb" style="background:${gradientFor(project)}">
            <span class="thumb-live">Live site</span>
            <span class="project-thumb-icon">${project.icon}</span>
        </div>
    `;

    /* ------------------------------------------
       Navbar
       ------------------------------------------ */

    const navbar = $('#navbar');
    const hamburger = $('#hamburger');
    const navLinks = $('#navLinks');

    if (navbar) {
        const onScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 24);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            hamburger.classList.toggle('open', open);
            hamburger.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        });
        navLinks.addEventListener('click', (e) => {
            if (e.target.closest('a')) {
                navLinks.classList.remove('open');
                hamburger.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    /* ------------------------------------------
       Hero canvas particles
       ------------------------------------------ */

    function initCanvas(canvas) {
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
        let particles = [];
        let rafId = null;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function resize() {
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            buildParticles();
        }

        function buildParticles() {
            const count = Math.min(80, Math.floor((width * height) / 16000));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 1.8 + 0.6,
                a: Math.random() * 0.5 + 0.15
            }));
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${p.a})`;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x;
                    const dy = p.y - q.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(255,255,255,${0.09 * (1 - dist / 130)})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }
            rafId = requestAnimationFrame(draw);
        }

        resize();
        window.addEventListener('resize', resize);

        if (!prefersReduced) {
            draw();
        } else {
            ctx.clearRect(0, 0, width, height);
            particles.forEach((p) => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${p.a})`;
                ctx.fill();
            });
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = null;
            } else if (!rafId && !prefersReduced) {
                draw();
            }
        });
    }

    initCanvas($('#heroCanvas'));
    initCanvas($('#headerCanvas'));

    /* ------------------------------------------
       Render: Industries
       ------------------------------------------ */

    const industriesGrid = $('#industriesGrid');
    if (industriesGrid) {
        industriesGrid.innerHTML = INDUSTRIES.map((ind, i) => `
            <a class="industry-card reveal" href="portfolio.html?filter=${esc(ind.filter)}" style="transition-delay:${i * 60}ms">
                <span class="industry-icon">${ind.icon}</span>
                <h3>${esc(ind.name)}</h3>
                <p>${esc(ind.desc)}</p>
            </a>
        `).join('');
    }

    /* ------------------------------------------
       Render: Featured projects
       ------------------------------------------ */

    const featured = $('#projectsCarousel');
    if (featured) {
        const picks = PROJECTS.slice(0, 3);
        featured.innerHTML = picks.map((p, i) => `
            <article class="project-card reveal" data-project="${p.id}" data-demo="${demoFor(p)}" style="transition-delay:${i * 80}ms" tabindex="0" role="button" aria-label="Open the live ${esc(p.title)} website">
                ${projectThumb(p)}
                <div class="project-body">
                    <span class="project-tag">${esc(p.service)} · ${esc(p.year)}</span>
                    <h3 class="project-title">${esc(p.title)}</h3>
                    <p class="project-desc">${esc(p.desc)}</p>
                    <div class="project-meta">
                        <span>${esc(p.client)}</span>
                        <span class="arrow">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
                        </span>
                    </div>
                </div>
            </article>
        `).join('');
    }

    /* ------------------------------------------
       Render: Services preview
       ------------------------------------------ */

    const servicesGrid = $('#servicesGrid');
    if (servicesGrid) {
        servicesGrid.innerHTML = SERVICES.map((s, i) => `
            <article class="service-card reveal" style="transition-delay:${i * 70}ms">
                <span class="service-number">0${i + 1}</span>
                <div class="service-icon">${s.icon}</div>
                <h3>${esc(s.name)}</h3>
                <p>${esc(s.desc)}</p>
                <div class="service-features">
                    ${s.features.map((f) => `<span>${esc(f)}</span>`).join('')}
                </div>
            </article>
        `).join('');
    }

    /* ------------------------------------------
       Render: Process
       ------------------------------------------ */

    const processTimeline = $('#processTimeline');
    if (processTimeline) {
        processTimeline.innerHTML = PROCESS_STEPS.map((step, i) => `
            <div class="process-step reveal" style="transition-delay:${i * 70}ms">
                <h3>${esc(step.title)}</h3>
                <p>${esc(step.desc)}</p>
            </div>
        `).join('');
    }

    /* ------------------------------------------
       Render: Testimonials carousel
       ------------------------------------------ */

    const track = $('#testimonialsTrack');
    if (track) {
        track.parentElement.classList.add('testimonials-overflow');
        track.innerHTML = TESTIMONIALS.map((t) => `
            <article class="testimonial-card">
                <div class="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p class="testimonial-text">${esc(t.text)}</p>
                <div class="testimonial-author">
                    <div class="author-avatar">${esc(t.initials)}</div>
                    <div class="author-info">
                        <h4>${esc(t.name)}</h4>
                        <span>${esc(t.role)}</span>
                    </div>
                </div>
            </article>
        `).join('');

        const dots = $('#testimonialDots');
        const prevBtn = $('.testimonial-btn.prev');
        const nextBtn = $('.testimonial-btn.next');
        let index = 0;

        const perView = () => {
            if (window.innerWidth <= 640) return 1;
            if (window.innerWidth <= 1024) return 2;
            return 3;
        };

        const maxIndex = () => Math.max(0, TESTIMONIALS.length - perView());

        function update() {
            const total = maxIndex() + 1;
            if (index > maxIndex()) index = maxIndex();
            const card = track.querySelector('.testimonial-card');
            if (!card) return;
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.columnGap || style.gap || 24) || 24;
            const step = card.getBoundingClientRect().width + gap;
            track.style.transform = `translateX(-${index * step}px)`;

            if (dots) {
                dots.innerHTML = Array.from({ length: total }, (_, i) =>
                    `<span class="testimonial-dot${i === index ? ' active' : ''}" data-dot="${i}"></span>`
                ).join('');
            }
        }

        if (dots) {
            dots.addEventListener('click', (e) => {
                const dot = e.target.closest('[data-dot]');
                if (!dot) return;
                index = Number(dot.dataset.dot);
                update();
            });
        }
        if (prevBtn) prevBtn.addEventListener('click', () => { index = index <= 0 ? maxIndex() : index - 1; update(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { index = index >= maxIndex() ? 0 : index + 1; update(); });

        let auto = setInterval(() => {
            index = index >= maxIndex() ? 0 : index + 1;
            update();
        }, 6000);

        const stopAuto = () => clearInterval(auto);
        track.parentElement.addEventListener('mouseenter', stopAuto);
        track.parentElement.addEventListener('mouseleave', () => {
            auto = setInterval(() => {
                index = index >= maxIndex() ? 0 : index + 1;
                update();
            }, 6000);
        });

        window.addEventListener('resize', update);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
        update();
    }

    /* ------------------------------------------
       Animated counters
       ------------------------------------------ */

    function animateCounter(el) {
        const target = Number(el.dataset.count || 0);
        const duration = 1600;
        const start = performance.now();
        const startVal = 0;

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(startVal + (target - startVal) * eased);
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    const statNumbers = $$('.stat-number[data-count]');
    if (statNumbers.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statNumbers.forEach((el) => io.observe(el));
    }

    /* ------------------------------------------
       Portfolio: filter + search + load more
       ------------------------------------------ */

    const portfolioGrid = $('#portfolioGrid');
    if (portfolioGrid) {
        const filterTabs = $('#filterTabs');
        const searchInput = $('#projectSearch');
        const loadMoreBtn = $('#loadMore');
        const PAGE_SIZE = 9;

        let activeFilter = 'all';
        let searchTerm = '';
        let shown = PAGE_SIZE;

        const CATEGORIES = [
            { key: 'all', label: 'All Projects' },
            { key: 'restaurant', label: 'Restaurants' },
            { key: 'furniture', label: 'Furniture' },
            { key: 'supermarket', label: 'Supermarkets' },
            { key: 'fashion', label: 'Fashion' },
            { key: 'healthcare', label: 'Healthcare' },
            { key: 'real-estate', label: 'Real Estate' },
            { key: 'technology', label: 'Technology' },
            { key: 'finance', label: 'Finance' }
        ];

        if (filterTabs) {
            filterTabs.innerHTML = CATEGORIES.map((c, i) => `
                <button class="filter-tab${i === 0 ? ' active' : ''}" data-filter="${c.key}" role="tab" aria-selected="${i === 0}">${esc(c.label)}</button>
            `).join('');

            filterTabs.addEventListener('click', (e) => {
                const btn = e.target.closest('.filter-tab');
                if (!btn) return;
                activeFilter = btn.dataset.filter;
                shown = PAGE_SIZE;
                $$('.filter-tab', filterTabs).forEach((t) => {
                    const on = t === btn;
                    t.classList.toggle('active', on);
                    t.setAttribute('aria-selected', String(on));
                });
                renderPortfolio();
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', () => {
                searchTerm = searchInput.value.trim().toLowerCase();
                shown = PAGE_SIZE;
                renderPortfolio();
            });
        }

        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                shown += PAGE_SIZE;
                renderPortfolio();
            });
        }

        function getFiltered() {
            return PROJECTS.filter((p) => {
                const matchCategory = activeFilter === 'all' || p.category === activeFilter;
                const haystack = `${p.title} ${p.desc} ${p.client} ${p.service} ${categoryLabel(p.category)} ${p.tech.join(' ')}`.toLowerCase();
                const matchSearch = !searchTerm || haystack.includes(searchTerm);
                return matchCategory && matchSearch;
            });
        }

        function renderPortfolio() {
            const filtered = getFiltered();
            const visible = filtered.slice(0, shown);

            if (!filtered.length) {
                portfolioGrid.innerHTML = `
                    <div class="portfolio-empty">
                        <strong>No projects found</strong>
                        <p>Try a different filter or search term.</p>
                    </div>`;
                if (loadMoreBtn) loadMoreBtn.style.display = 'none';
                return;
            }

            portfolioGrid.innerHTML = visible.map((p, i) => `
                <article class="project-card" data-project="${p.id}" tabindex="0" role="button"
                         aria-label="View ${esc(p.title)} case study" style="animation-delay:${Math.min(i, 8) * 45}ms">
                    ${projectThumb(p)}
                    <div class="project-body">
                        <span class="project-tag">${esc(categoryLabel(p.category))}</span>
                        <h3 class="project-title">${esc(p.title)}</h3>
                        <p class="project-desc">${esc(p.desc)}</p>
                        <div class="project-meta">
                            <span>${esc(p.service)} · ${esc(p.year)}</span>
                            <span class="arrow">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
                            </span>
                        </div>
                    </div>
                </article>
            `).join('');

            if (loadMoreBtn) {
                loadMoreBtn.style.display = filtered.length > shown ? 'inline-flex' : 'none';
            }
        }

        // Pre-apply filter from URL (?filter=restaurant)
        const params = new URLSearchParams(window.location.search);
        const urlFilter = params.get('filter');
        if (urlFilter && CATEGORIES.some((c) => c.key === urlFilter)) {
            activeFilter = urlFilter;
            $$('.filter-tab', filterTabs).forEach((t) => {
                const on = t.dataset.filter === urlFilter;
                t.classList.toggle('active', on);
                t.setAttribute('aria-selected', String(on));
            });
        }

        renderPortfolio();

        /* ---- Project modal ---- */
        const modal = $('#projectModal');
        const modalBody = $('#modalBody');
        const modalClose = $('#modalClose');
        const modalBackdrop = $('#modalBackdrop');

        function openProject(id) {
            const project = PROJECTS.find((p) => p.id === Number(id));
            if (!project || !modal) return;

            if (modalBody) {
                const demoPath = demoFor(project);
                modalBody.innerHTML = `
                    <div class="modal-browser-bar">
                        <span class="demo-dot"></span>
                        <span class="demo-dot"></span>
                        <span class="demo-dot"></span>
                        <span class="modal-browser-url">pixelcraft.studio/${esc(demoPath)}</span>
                    </div>
                    <div class="modal-iframe-wrap">
                        <iframe src="${esc(demoPath)}" title="Live website preview — ${esc(demoBrandFor(project))}" loading="lazy"></iframe>
                    </div>
                    <div class="modal-body-inner">
                        <span class="project-tag">Live website · ${esc(categoryLabel(project.category))} · ${esc(project.year)}</span>
                        <h2 id="modalTitle">${esc(demoBrandFor(project))}</h2>
                        <p class="modal-live-note">${esc(project.title)} — a complete, working website designed and built by PixelCraft. Scroll inside the frame to explore it.</p>
                        <p>${esc(project.desc)}</p>
                        <div class="modal-stats">
                            ${project.stats.map((s) => `
                                <div class="modal-stat">
                                    <strong>${esc(s.v)}</strong>
                                    <span>${esc(s.l)}</span>
                                </div>
                            `).join('')}
                        </div>
                        <div class="modal-tech">
                            ${project.tech.map((t) => `<span>${esc(t)}</span>`).join('')}
                        </div>
                        <div class="modal-actions">
                            <a href="${esc(demoPath)}" target="_blank" rel="noopener" class="btn btn-primary">Open Full Website ↗</a>
                            <a href="contact.html" class="btn btn-outline">Start a Similar Project</a>
                        </div>
                    </div>
                `;
            }

            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (modalClose) modalClose.focus();
        }

        function closeProject() {
            if (!modal) return;
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }

        if (modal) {
            const handler = (e) => {
                const card = e.target.closest('[data-project]');
                if (card) openProject(card.dataset.project);
            };
            portfolioGrid.addEventListener('click', handler);
            portfolioGrid.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    const card = e.target.closest('[data-project]');
                    if (card) {
                        e.preventDefault();
                        openProject(card.dataset.project);
                    }
                }
            });

            if (modalClose) modalClose.addEventListener('click', closeProject);
            if (modalBackdrop) modalBackdrop.addEventListener('click', closeProject);
            modal.addEventListener('click', (e) => {
                if (e.target.closest('[data-close-modal]')) closeProject();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeProject();
            });
        }
    }

    /* Featured cards on home open their complete live demo site */
    const featuredCards = $$('#projectsCarousel [data-project]');
    if (featuredCards.length) {
        featuredCards.forEach((card) => {
            const go = () => { window.location.href = card.dataset.demo || 'portfolio.html'; };
            card.addEventListener('click', go);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
            });
        });
    }

    /* ------------------------------------------
       Live demo showcase (home page)
       ------------------------------------------ */

    const demoGrid = $('#demoGrid');
    if (demoGrid) {
        demoGrid.innerHTML = DEMOS.map((d, i) => `
            <a class="demo-card reveal" href="${esc(d.path)}" style="transition-delay:${i * 60}ms">
                <div class="demo-chrome">
                    <span class="demo-dot"></span><span class="demo-dot"></span><span class="demo-dot"></span>
                    <span class="demo-url">pixelcraft.studio/${esc(d.path)}</span>
                </div>
                <div class="demo-shot" style="--demo-grad:${d.grad}">
                    <span class="demo-shot-inner">
                        <span class="demo-brand">${esc(d.brand)}</span>
                        <span class="demo-cat">${esc(d.font)}</span>
                    </span>
                    <span class="demo-hover"><span>Open Live Site</span></span>
                </div>
                <div class="demo-meta">
                    <div>
                        <strong>${esc(d.label)} website</strong>
                        <small>${esc(d.desc)}</small>
                    </div>
                    <span class="live-badge">Live</span>
                </div>
            </a>
        `).join('');
    }

    /* ------------------------------------------
       Services page renders
       ------------------------------------------ */

    const servicesList = $('#servicesList');
    if (servicesList) {
        servicesList.innerHTML = SERVICES.map((s, i) => {
            const reverse = i % 2 === 1;
            const grad = GRADIENTS[(i + 2) % GRADIENTS.length];
            const detail = [
                'Custom-designed interfaces built around your brand and your visitors.',
                'A visual identity that stays consistent across web, print, and social.',
                'Fast, accessible, and future-proof builds with clean, documented code.'
            ][i % 3];
            return `
                <article class="service-row${reverse ? ' reverse' : ''} reveal">
                    <div class="service-visual" style="background:${grad}">
                        <span>${s.icon}</span>
                    </div>
                    <div class="service-detail">
                        <span class="service-kicker">Service 0${i + 1}</span>
                        <h3>${esc(s.name)}</h3>
                        <p>${esc(s.desc)}</p>
                        <ul>
                            <li>${esc(detail)}</li>
                            ${s.features.map((f) => `<li>${esc(f)}</li>`).join('')}
                        </ul>
                    </div>
                </article>
            `;
        }).join('');
    }

    const industryGrid = $('#industryGrid');
    if (industryGrid) {
        industryGrid.innerHTML = INDUSTRIES.map((ind, i) => `
            <article class="solution-card reveal" style="transition-delay:${i * 50}ms">
                <div class="sol-icon">${ind.icon}</div>
                <h3>${esc(ind.name)}</h3>
                <p>${esc(ind.desc)}</p>
                <a class="sol-link" href="portfolio.html?filter=${esc(ind.filter)}">See ${esc(categoryLabel(ind.filter))} work →</a>
            </article>
        `).join('');
    }

    const techCategories = $('#techCategories');
    if (techCategories) {
        const TECH = [
            { title: 'Design', items: ['Figma', 'Adobe CC', 'Framer', 'Webflow', 'Design Tokens', 'Prototyping'] },
            { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Animation Libraries'] },
            { title: 'Backend & CMS', items: ['Node.js', 'Sanity', 'Contentful', 'WordPress', 'Supabase', 'REST / GraphQL'] },
            { title: 'Commerce & Growth', items: ['Shopify', 'Stripe', 'GA4', 'Search Console', 'A/B Testing', 'Technical SEO'] }
        ];
        techCategories.innerHTML = TECH.map((cat) => `
            <div class="tech-cat reveal">
                <h3>${esc(cat.title)}</h3>
                <div class="tech-items">
                    ${cat.items.map((item) => `<span class="tech-chip">${esc(item)}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    const packagesGrid = $('#packagesGrid');
    if (packagesGrid) {
        const PACKAGES = [
            {
                name: 'Launch', price: '$4,900', period: 'one-time', featured: false,
                desc: 'For new businesses that need a sharp, credible presence fast.',
                features: ['Up to 5 custom pages', 'Responsive design', 'Basic SEO setup', 'Contact form', '2 rounds of revisions', '30-day support']
            },
            {
                name: 'Growth', price: '$9,800', period: 'one-time', featured: true,
                desc: 'Our most popular package for established businesses ready to scale.',
                features: ['Up to 12 custom pages', 'Brand-aligned design system', 'Advanced SEO & analytics', 'CMS integration', 'Performance optimization', '90-day support']
            },
            {
                name: 'Scale', price: 'Custom', period: 'project-based', featured: false,
                desc: 'For complex platforms, e-commerce, and enterprise requirements.',
                features: ['Unlimited pages & templates', 'E-commerce or web app', 'Custom integrations', 'Dedicated project team', 'A/B testing & CRO', 'Ongoing care plan']
            }
        ];
        packagesGrid.innerHTML = PACKAGES.map((pkg, i) => `
            <article class="package-card${pkg.featured ? ' featured' : ''} reveal" style="transition-delay:${i * 80}ms">
                ${pkg.featured ? '<span class="package-badge">Most Popular</span>' : ''}
                <span class="package-name">${esc(pkg.name)}</span>
                <div class="package-price">${esc(pkg.price)} <small>${esc(pkg.period)}</small></div>
                <p class="package-desc">${esc(pkg.desc)}</p>
                <ul class="package-features">
                    ${pkg.features.map((f) => `<li>${esc(f)}</li>`).join('')}
                </ul>
                <a href="contact.html" class="btn ${pkg.featured ? 'btn-primary' : 'btn-outline'} btn-full">Choose ${esc(pkg.name)}</a>
            </article>
        `).join('');
    }

    /* ------------------------------------------
       About page renders
       ------------------------------------------ */

    const statsGrid = $('#statsGrid');
    if (statsGrid) {
        const STATS = [
            { v: '150+', label: 'Projects Delivered' },
            { v: '98%', label: 'Client Satisfaction' },
            { v: '12+', label: 'Years in Business' },
            { v: '24', label: 'Industries Served' }
        ];
        statsGrid.innerHTML = STATS.map((s, i) => `
            <div class="stat-block reveal" style="transition-delay:${i * 70}ms">
                <strong>${esc(s.v)}</strong>
                <span>${esc(s.label)}</span>
            </div>
        `).join('');
    }

    const teamGrid = $('#teamGrid');
    if (teamGrid) {
        teamGrid.innerHTML = TEAM.map((m, i) => `
            <article class="team-card reveal" style="transition-delay:${i * 70}ms">
                <div class="team-avatar" style="background:${m.color}">${esc(m.initials)}</div>
                <h3>${esc(m.name)}</h3>
                <span class="team-role">${esc(m.role)}</span>
                <p class="team-bio">${esc(m.bio)}</p>
                <div class="team-socials">
                    <a href="#" aria-label="${esc(m.name)} on LinkedIn">in</a>
                    <a href="#" aria-label="${esc(m.name)} on Twitter">tw</a>
                    <a href="#" aria-label="${esc(m.name)} on Dribbble">dr</a>
                </div>
            </article>
        `).join('');
    }

    const valuesGrid = $('#valuesGrid');
    if (valuesGrid) {
        valuesGrid.innerHTML = VALUES.map((v, i) => `
            <article class="value-card reveal" style="transition-delay:${i * 55}ms">
                <div class="vc-icon">${v.icon}</div>
                <h3>${esc(v.name)}</h3>
                <p>${esc(v.desc)}</p>
            </article>
        `).join('');
    }

    const timelineTrack = $('#timelineTrack');
    if (timelineTrack) {
        timelineTrack.innerHTML = TIMELINE.map((t, i) => `
            <div class="timeline-item reveal" style="transition-delay:${i * 70}ms">
                <span class="timeline-year">${esc(t.year)}</span>
                <h3>${esc(t.title)}</h3>
                <p>${esc(t.desc)}</p>
            </div>
        `).join('');
    }

    /* ------------------------------------------
       Contact page: FAQ + form
       ------------------------------------------ */

    const faqGrid = $('#faqGrid');
    if (faqGrid) {
        faqGrid.innerHTML = FAQS.map((f, i) => `
            <div class="faq-item reveal" style="transition-delay:${i * 50}ms">
                <button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${i}">
                    <span>${esc(f.q)}</span>
                    <span class="faq-icon" aria-hidden="true">+</span>
                </button>
                <div class="faq-answer" id="faq-answer-${i}">
                    <div class="faq-answer-inner">${esc(f.a)}</div>
                </div>
            </div>
        `).join('');

        faqGrid.addEventListener('click', (e) => {
            const btn = e.target.closest('.faq-question');
            if (!btn) return;
            const item = btn.closest('.faq-item');
            const answer = item.querySelector('.faq-answer');
            const isOpen = item.classList.contains('open');

            // Close others
            $$('.faq-item', faqGrid).forEach((other) => {
                if (other !== item) {
                    other.classList.remove('open');
                    other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                    other.querySelector('.faq-answer').style.maxHeight = '0px';
                }
            });

            item.classList.toggle('open', !isOpen);
            btn.setAttribute('aria-expanded', String(!isOpen));
            answer.style.maxHeight = isOpen ? '0px' : answer.scrollHeight + 'px';
        });
    }

    const contactForm = $('#contactForm');
    if (contactForm) {
        const formSuccess = $('#formSuccess');
        const submitBtn = $('#submitBtn');
        const resetBtn = $('#resetForm');

        const showError = (id, message) => {
            const input = $('#' + id);
            if (!input) return;
            const group = input.closest('.form-group');
            const errorEl = $('#' + id + 'Error');
            if (group) group.classList.add('error');
            if (errorEl) errorEl.textContent = message;
        };

        const clearError = (input) => {
            const group = input.closest('.form-group');
            if (group) group.classList.remove('error');
        };

        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        function validate() {
            let ok = true;
            const required = ['firstName', 'lastName', 'email', 'projectType', 'message'];

            $$('.form-group', contactForm).forEach((g) => g.classList.remove('error'));

            const first = $('#firstName');
            const last = $('#lastName');
            const email = $('#email');
            const phone = $('#phone');
            const type = $('#projectType');
            const message = $('#message');

            if (!first.value.trim()) { showError('firstName', 'First name is required.'); ok = false; }
            if (!last.value.trim()) { showError('lastName', 'Last name is required.'); ok = false; }

            if (!email.value.trim()) {
                showError('email', 'Email address is required.'); ok = false;
            } else if (!emailRe.test(email.value.trim())) {
                showError('email', 'Please enter a valid email address.'); ok = false;
            }

            if (phone.value.trim() && phone.value.replace(/\D/g, '').length < 7) {
                showError('phone', 'Please enter a valid phone number.'); ok = false;
            }

            if (!type.value) { showError('projectType', 'Please select a project type.'); ok = false; }

            if (!message.value.trim()) {
                showError('message', 'Please tell us about your project.'); ok = false;
            } else if (message.value.trim().length < 20) {
                showError('message', 'Please add a few more details (at least 20 characters).'); ok = false;
            }

            if (ok) {
                const firstInvalid = required
                    .map((id) => $('#' + id))
                    .find((input) => input && !input.value.trim());
                return firstInvalid || null;
            }
            return false;
        }

        contactForm.addEventListener('input', (e) => {
            if (e.target.matches('input, select, textarea')) clearError(e.target);
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const result = validate();

            if (result) {
                const group = result.closest('.form-group');
                if (group) {
                    group.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                if (!result.value.trim()) result.focus();
                return;
            }
            if (result === false) {
                const firstError = $('.form-group.error', contactForm);
                if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }

            const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
            const btnLoading = submitBtn ? submitBtn.querySelector('.btn-loading') : null;

            if (submitBtn) submitBtn.disabled = true;
            if (btnText) btnText.style.display = 'none';
            if (btnLoading) btnLoading.style.display = 'inline-flex';

            setTimeout(() => {
                if (submitBtn) submitBtn.disabled = false;
                if (btnText) btnText.style.display = '';
                if (btnLoading) btnLoading.style.display = 'none';

                contactForm.style.display = 'none';
                if (formSuccess) {
                    formSuccess.style.display = 'flex';
                    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                contactForm.reset();
            }, 1400);
        });

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                if (formSuccess) formSuccess.style.display = 'none';
                contactForm.style.display = '';
                contactForm.reset();
                const first = $('#firstName');
                if (first) first.focus();
            });
        }
    }

    /* ------------------------------------------
       Scroll reveal
       ------------------------------------------ */

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        const observeReveals = () => $$('.reveal:not(.visible)').forEach((el) => revealObserver.observe(el));
        observeReveals();

        // Re-observe dynamically added reveal elements
        const mo = new MutationObserver(observeReveals);
        mo.observe(document.body, { childList: true, subtree: true });
    } else {
        $$('.reveal').forEach((el) => el.classList.add('visible'));
    }

    /* ------------------------------------------
       Active nav link fallback
       ------------------------------------------ */

    const path = window.location.pathname.split('/').pop() || 'index.html';
    $$('.nav-link').forEach((link) => {
        const href = link.getAttribute('href');
        if (!href) return;
        if (href.split('?')[0] === path) {
            link.classList.add('active');
        }
    });

})();
