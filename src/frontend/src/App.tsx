import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  Award,
  Battery,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cpu,
  Droplets,
  Facebook,
  Flame,
  Flower2,
  Instagram,
  Leaf,
  Menu,
  Shield,
  Sparkles,
  Star,
  Twitter,
  Waves,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type ColorVariant = { name: string; hex: string; label: string; image: string };
type FragranceVariant = {
  name: string;
  icon: React.ReactNode;
  description: string;
  notes: string;
};

const COLOR_VARIANTS: ColorVariant[] = [
  {
    name: "silver",
    hex: "#C0C0C0",
    label: "Silver",
    image: "/assets/generated/renaire-locket-silver.dim_800x900.png",
  },
  {
    name: "gold",
    hex: "#D4AF37",
    label: "Gold",
    image: "/assets/generated/renaire-locket-gold.dim_800x900.png",
  },
  {
    name: "rose-gold",
    hex: "#C47D68",
    label: "Rose Gold",
    image: "/assets/generated/renaire-locket-rosegold.dim_800x900.png",
  },
  {
    name: "midnight-black",
    hex: "#1A1A1A",
    label: "Midnight Black",
    image: "/assets/generated/renaire-locket-black.dim_800x900.png",
  },
];

const FRAGRANCES: FragranceVariant[] = [
  {
    name: "Jasmine",
    icon: <Flower2 className="w-6 h-6" />,
    description:
      "Soft whispers of night-blooming jasmine — delicate, pure, timeless.",
    notes: "Floral · Fresh · Feminine",
  },
  {
    name: "Oud",
    icon: <Flame className="w-6 h-6" />,
    description:
      "The ancient soul of the forest, distilled into every breath you take.",
    notes: "Woody · Rich · Opulent",
  },
  {
    name: "Amber",
    icon: <Sparkles className="w-6 h-6" />,
    description:
      "Warm, resinous warmth that wraps you like liquid gold and sunlight.",
    notes: "Warm · Sweet · Sensual",
  },
  {
    name: "Sea Salt",
    icon: <Waves className="w-6 h-6" />,
    description:
      "The freshness of an ocean horizon — crisp, clean, boundlessly free.",
    notes: "Marine · Crisp · Invigorating",
  },
];

const TESTIMONIALS = [
  {
    name: "Aanya Kapoor",
    city: "Mumbai",
    text: "RENAIRE has genuinely changed how I move through the city. I breathe better, and I look amazing wearing it. It's the perfect accessory.",
    rating: 5,
  },
  {
    name: "Rohan Mehta",
    city: "Delhi",
    text: "Living in Delhi, clean air felt like a luxury I couldn't have. RENAIRE gave that luxury back to me — in the most stylish way possible.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    city: "Bangalore",
    text: "I get compliments on it every single day. People think it's a pendant, but it's so much more. Absolutely worth every rupee.",
    rating: 5,
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Section({
  children,
  className = "",
  id = "",
}: { children: React.ReactNode; className?: string; id?: string }) {
  const { ref, inView } = useInView();
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["Home", "Features", "Collection", "Science", "Shop"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md shadow-soft border-b border-[#E8DFC8]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        <button
          type="button"
          onClick={() => scrollTo("home")}
          data-ocid="nav.link"
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center border border-gold/40">
            <Leaf className="w-4 h-4 text-gold" />
          </div>
          <span
            className={`font-serif text-xl font-semibold tracking-widest transition-colors duration-500 ${
              scrolled
                ? "text-navy"
                : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            }`}
          >
            RENAIRE
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link}>
              <button
                type="button"
                onClick={() => scrollTo(link.toLowerCase())}
                data-ocid="nav.link"
                className={`text-sm tracking-wider hover:text-gold transition-colors duration-200 font-medium ${
                  scrolled ? "text-navy" : "text-white/90"
                }`}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("shop")}
            data-ocid="nav.primary_button"
            className="px-5 py-2 rounded-full text-sm font-semibold tracking-wider text-navy bg-gold hover:bg-gold-light transition-all duration-300 shadow-gold hover:shadow-gold-lg"
          >
            Pre-Book
          </button>
        </div>

        <button
          type="button"
          className={`md:hidden transition-colors duration-500 ${
            scrolled ? "text-navy" : "text-white"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream border-t border-[#E8DFC8] px-6 pb-6"
          >
            <ul className="flex flex-col gap-4 pt-4">
              {links.map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    onClick={() => {
                      scrollTo(link.toLowerCase());
                      setMobileOpen(false);
                    }}
                    className="text-base tracking-wider text-navy hover:text-gold transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    scrollTo("shop");
                    setMobileOpen(false);
                  }}
                  className="w-full px-5 py-2.5 rounded-full text-sm font-semibold tracking-wider text-navy bg-gold hover:bg-gold-light transition-all"
                >
                  Pre-Book Now
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/renaire-hero.dim_1400x900.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/40 to-navy/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/30 via-transparent to-navy/30" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {["p0", "p1", "p2", "p3", "p4", "p5"].map((pid, i) => (
          <div
            key={pid}
            className="absolute w-1 h-1 rounded-full bg-gold/40 animate-float"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4"
        >
          <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
            The World's First Fashion-Forward Wearable Air Purifier
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-white leading-tight mb-6"
        >
          Breathe Elegance.
          <br />
          <span className="text-gold-gradient">Wear Pure Air.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white/85 text-lg md:text-xl font-light mb-10 max-w-xl mx-auto leading-relaxed"
        >
          Introducing the world's first fashion-forward wearable air purifier
          with built-in fragrance release.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            type="button"
            onClick={() => scrollTo("shop")}
            data-ocid="hero.primary_button"
            className="px-8 py-3.5 rounded-full text-sm font-semibold tracking-wider text-navy bg-gold hover:bg-gold-light transition-all duration-300 shadow-gold-lg hover:scale-105"
          >
            Pre-book Your Personal Protection
          </button>
          <button
            type="button"
            onClick={() => scrollTo("fragrance")}
            data-ocid="hero.secondary_button"
            className="px-8 py-3.5 rounded-full text-sm font-semibold tracking-wider text-white border border-white/50 hover:border-gold hover:text-gold transition-all duration-300 hover:scale-105"
          >
            Discover Your Signature Scent
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-white/50 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesStrip() {
  const features = [
    {
      icon: <Wind className="w-7 h-7" />,
      title: "Anion Technology",
      desc: "35 cu ft personal clean air zone with 99.9% pollutant removal",
    },
    {
      icon: <Battery className="w-7 h-7" />,
      title: "50-Hour Battery",
      desc: "Two full days of continuous pure air on a single charge",
    },
    {
      icon: <Shield className="w-7 h-7" />,
      title: "0% Ozone",
      desc: "Completely safe for you and your loved ones, always",
    },
    {
      icon: <Award className="w-7 h-7" />,
      title: "NABL Tested",
      desc: "IIT-Kanpur validated. Certified protection, not just a promise",
    },
  ];

  return (
    <section id="features" className="relative z-10 px-4 -mt-20 pb-16">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-soft-lg border border-[#E8DFC8] p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center gap-3 p-4 rounded-xl hover:bg-gold-pale/50 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                {f.icon}
              </div>
              <h3 className="font-serif text-navy font-semibold text-base">
                {f.title}
              </h3>
              <p className="text-sm text-navy leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ColorSection({
  activeColor,
  setActiveColor,
}: { activeColor: string; setActiveColor: (c: string) => void }) {
  const active = COLOR_VARIANTS.find((c) => c.name === activeColor)!;

  return (
    <Section id="collection" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-3xl opacity-20 transition-all duration-700"
              style={{
                background: `radial-gradient(circle at center, ${active.hex} 0%, transparent 70%)`,
              }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                className="relative w-full z-10"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src={active.image}
                  alt={`RENAIRE in ${active.label}`}
                  className="w-full h-auto rounded-2xl shadow-soft-lg"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div>
            <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
              The Collection
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy mt-3 mb-6 leading-tight">
              Wear Your Aura
            </h2>
            <p className="text-navy leading-relaxed mb-10 text-base">
              RENAIRE isn't just technology — it's a statement. Each color is an
              expression of who you are. Crafted to complement every style,
              every moment, every mood.
            </p>
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              {COLOR_VARIANTS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  data-ocid="collection.toggle"
                  onClick={() => setActiveColor(c.name)}
                  className={`w-10 h-10 rounded-full border-2 transition-all duration-300 hover:scale-110 ${
                    activeColor === c.name
                      ? "border-gold scale-110 shadow-gold"
                      : "border-transparent"
                  }`}
                  style={{ background: c.hex }}
                  title={c.label}
                  aria-label={c.label}
                />
              ))}
            </div>
            <p className="text-sm text-gold font-semibold tracking-wider">
              {active.label}
            </p>
            <p className="text-xs text-navy mt-1">
              Available in Silver, Gold, Rose Gold, Midnight Black
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => scrollTo("shop")}
                data-ocid="collection.primary_button"
                className="px-8 py-3 rounded-full text-sm font-semibold tracking-wider text-navy bg-gold hover:bg-gold-light transition-all duration-300 shadow-gold"
              >
                Pre-Book Your Color
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function FragranceSection() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <Section id="fragrance" className="py-24 bg-navy">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
            Sensory Experience
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-3 mb-4">
            Discover Your Signature Scent
          </h2>
          <p className="text-white/75 max-w-xl mx-auto leading-relaxed">
            Your RENAIRE doesn't just purify — it perfumes. Choose the fragrance
            that tells your story.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FRAGRANCES.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              onClick={() => setSelected(selected === f.name ? null : f.name)}
              data-ocid={`fragrance.item.${i + 1}`}
              className={`relative cursor-pointer rounded-2xl p-6 border transition-all duration-300 ${
                selected === f.name
                  ? "bg-gold/15 border-gold shadow-gold"
                  : "bg-navy-light/50 border-white/10 hover:border-gold/40 hover:-translate-y-1"
              }`}
            >
              {selected === f.name && (
                <div className="absolute top-4 right-4">
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                </div>
              )}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all ${
                  selected === f.name
                    ? "bg-gold text-navy"
                    : "bg-white/10 text-gold"
                }`}
              >
                {f.icon}
              </div>
              <h3 className="font-serif text-xl text-white mb-2">{f.name}</h3>
              <p className="text-white/75 text-sm leading-relaxed mb-3">
                {f.description}
              </p>
              <p className="text-xs text-gold/80 tracking-wider">{f.notes}</p>
            </motion.div>
          ))}
        </div>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <p className="text-gold/90 text-sm mb-4">
              You've selected:{" "}
              <span className="font-semibold text-gold">{selected}</span>
            </p>
            <button
              type="button"
              onClick={() => scrollTo("shop")}
              data-ocid="fragrance.primary_button"
              className="px-8 py-3 rounded-full text-sm font-semibold tracking-wider text-navy bg-gold hover:bg-gold-light transition-all duration-300"
            >
              Pre-Book with {selected}
            </button>
          </motion.div>
        )}
      </div>
    </Section>
  );
}

function WhySection() {
  const points = [
    {
      icon: <Wind className="w-6 h-6" />,
      title: "35 cu ft Clean Air Zone",
      desc: "A personal bubble of pure air follows you everywhere you go, protecting you from PM2.5, PM10, and VOCs.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "99.9% Pollutant Removal",
      desc: "Advanced anion technology neutralizes harmful particles at the molecular level, not just filtering them.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Normal & Turbo Modes",
      desc: "Gentle breeze or powerful purge — adapt your protection level to match the environment around you.",
    },
    {
      icon: <Battery className="w-6 h-6" />,
      title: "50 Hours Continuous Use",
      desc: "Two full days of unwavering protection. Travel, commute, work — RENAIRE never lets you down.",
    },
    {
      icon: <Droplets className="w-6 h-6" />,
      title: "Built-in Fragrance Release",
      desc: "The world's only wearable purifier that releases your chosen fragrance as it cleanses your air.",
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "0% Ozone Generation",
      desc: "Unlike ionizers that harm, RENAIRE's patented technology produces absolutely zero ozone. Safe. Always.",
    },
  ];

  return (
    <Section className="py-24 bg-navy">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
            Unmatched Performance
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-3">
            Why RENAIRE
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-navy-light/60 rounded-2xl p-6 border border-white/8 hover:border-gold/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold mb-4">
                {p.icon}
              </div>
              <h3 className="font-serif text-white text-lg mb-2">{p.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function ScienceSection() {
  return (
    <Section id="science" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
              The Science
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy mt-3 mb-6 leading-tight">
              Backed by Science,
              <br />
              <em className="font-normal">Worn with Confidence</em>
            </h2>
            <p className="text-navy leading-relaxed mb-8">
              RENAIRE isn't built on promises. It's built on proof. Every claim
              is validated by India's leading research institutions. Our anion
              emitter produces over 10 million ions per second — neutralizing
              harmful particles at the molecular level before they ever reach
              your lungs.
            </p>
            <div className="flex flex-col gap-4">
              {[
                {
                  badge: "IIT-Kanpur",
                  text: "Tested and validated by IIT-Kanpur researchers",
                },
                {
                  badge: "NABL",
                  text: "NABL-accredited laboratory certification",
                },
                {
                  badge: "0% Ozone",
                  text: "Zero ozone generation — safe for you and loved ones",
                },
              ].map((item) => (
                <div
                  key={item.badge}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl border border-[#E8DFC8]"
                >
                  <div className="px-3 py-1 rounded-full bg-gold text-navy text-xs font-bold tracking-wider shrink-0">
                    {item.badge}
                  </div>
                  <p className="text-navy text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="/assets/generated/renaire-tech.dim_1000x600.jpg"
              alt="Anion technology diagram"
              className="w-full h-auto rounded-2xl shadow-soft-lg"
            />
            <div className="absolute -bottom-4 -right-4 bg-navy text-white px-5 py-3 rounded-xl shadow-lg">
              <div className="text-gold text-2xl font-serif font-bold">
                99.9%
              </div>
              <div className="text-xs text-white/70 tracking-wider">
                POLLUTANTS REMOVED
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function TechSection() {
  const COMPONENTS = [
    {
      icon: <Zap className="w-5 h-5" />,
      name: "Anion Emitter Needle",
      desc: "The titanium-alloy needle emits 10 million+ negative ions per second, creating a personal clean air bubble around you.",
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      name: "High-Density Ion Circuit",
      desc: "Precision-engineered circuit board modulates ion output across Normal and Turbo modes for optimal performance.",
    },
    {
      icon: <Battery className="w-5 h-5" />,
      name: "16340 Rechargeable Battery",
      desc: "Compact lithium-ion cell delivers up to 50 hours of continuous operation on a single USB-C charge.",
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      name: "Fragrance Micro-Chamber",
      desc: "Sealed aromatic capsule releases your chosen scent in sync with purified airflow.",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      name: "Aerospace-Grade Shell",
      desc: "Lightweight ABS composite housing protects all internals while maintaining the locket's elegant silhouette.",
    },
  ];

  const SPECS = [
    { value: "10M+", unit: "ions/sec", label: "Ion Output" },
    { value: "35", unit: "cu ft", label: "Personal Clean Air Zone" },
    { value: "99.9%", unit: "", label: "Pollutant Removal Rate" },
    { value: "50", unit: "Hours", label: "Battery Life (single charge)" },
    { value: "0%", unit: "", label: "Ozone Generation" },
    { value: "2", unit: "Modes", label: "Normal & Turbo" },
  ];

  const HOW_IT_WORKS = [
    {
      step: "01",
      title: "Emit",
      desc: "The needle emits a dense stream of negative ions into the air around you.",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      step: "02",
      title: "Neutralize",
      desc: "Ions attach to PM2.5, PM10, VOC particles, bacteria and viruses, giving them a charge.",
      icon: <Wind className="w-6 h-6" />,
    },
    {
      step: "03",
      title: "Settle",
      desc: "Charged particles become too heavy to remain airborne and fall away from your breathing zone.",
      icon: <Leaf className="w-6 h-6" />,
    },
  ];

  const CREDENTIALS = [
    { label: "IIT-Kanpur Validated", icon: <Award className="w-4 h-4" /> },
    {
      label: "NABL-Accredited Testing",
      icon: <CheckCircle2 className="w-4 h-4" />,
    },
    { label: "0% Ozone Certified", icon: <Shield className="w-4 h-4" /> },
    { label: "CE Marked", icon: <Star className="w-4 h-4" /> },
  ];

  return (
    <Section id="technology" className="py-24 bg-navy">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs tracking-[0.4em] text-gold uppercase font-sans font-medium">
            The Technology
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-white mt-4 mb-4 leading-tight">
            Engineering Purity
          </h2>
          <p className="text-white/65 max-w-xl mx-auto text-base leading-relaxed">
            Every breath is the result of precision-engineered anion science
          </p>
        </div>

        {/* Part A — Exploded View + Component List */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/assets/generated/renaire-tech-nologofile.dim_1000x700.jpg"
              alt="RENAIRE internal components exploded view"
              className="w-full h-auto rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.5)] border border-white/10"
            />
          </motion.div>

          <div className="flex flex-col gap-5">
            {COMPONENTS.map((comp, i) => (
              <motion.div
                key={comp.name}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-navy-light/50 border border-white/8 hover:border-gold/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center text-gold shrink-0 mt-0.5">
                  {comp.icon}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1 tracking-wide">
                    {comp.name}
                  </h4>
                  <p className="text-white/60 text-xs leading-relaxed">
                    {comp.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part B — Performance Specs Grid */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <span className="text-xs tracking-[0.3em] text-gold/80 uppercase font-sans">
              Performance Specifications
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {SPECS.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-navy-light/70 rounded-2xl p-5 border border-white/8 text-center hover:border-gold/40 transition-all duration-300"
              >
                <div className="font-serif text-gold text-2xl md:text-3xl font-bold leading-none mb-1">
                  {spec.value}
                  {spec.unit && (
                    <span className="text-base ml-1 font-sans font-normal text-gold/80">
                      {spec.unit}
                    </span>
                  )}
                </div>
                <p className="text-white/55 text-xs leading-tight mt-2">
                  {spec.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part C — How Anion Technology Works */}
        <div className="mb-20">
          <div className="bg-[#F5F0E8] rounded-3xl p-8 md:p-12">
            <div className="text-center mb-10">
              <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
                How It Works
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-navy mt-3">
                Anion Science, Simplified
              </h3>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-2">
              {HOW_IT_WORKS.map((step, i) => (
                <>
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.6 }}
                    className="flex-1 text-center p-6 rounded-2xl bg-white border border-[#E8DFC8] shadow-soft"
                  >
                    <div className="text-xs tracking-[0.3em] text-gold/70 font-sans mb-3">
                      {step.step}
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center text-gold mx-auto mb-4">
                      {step.icon}
                    </div>
                    <h4 className="font-serif text-navy text-xl mb-2">
                      {step.title}
                    </h4>
                    <p className="text-navy text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div
                      className="text-gold/50 md:block hidden"
                      key={`arrow-${step.step}`}
                    >
                      <ChevronRight className="w-8 h-8" />
                    </div>
                  )}
                </>
              ))}
            </div>
          </div>
        </div>

        {/* Part D — Credential Badges */}
        <div className="flex flex-wrap justify-center gap-4">
          {CREDENTIALS.map((cred, i) => (
            <motion.div
              key={cred.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-2.5 px-5 py-3 rounded-full border border-gold/40 bg-gold/8 text-gold text-sm font-medium tracking-wide"
            >
              {cred.icon}
              {cred.label}
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function WearableSection({
  activeImage,
  activeLabel,
}: { activeImage: string; activeLabel: string }) {
  return (
    <Section className="py-24 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
              Wear It Your Way
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy mt-3 mb-6 leading-tight">
              Fits Every
              <br />
              Moment of Your Life
            </h2>
            <p className="text-navy leading-relaxed mb-8">
              Worn as an elegant locket necklace, RENAIRE is crafted to
              complement every outfit, every occasion, every you.
            </p>
            <div className="flex flex-wrap gap-3 mb-3">
              <span className="px-4 py-2 rounded-full bg-navy text-gold text-sm font-semibold border border-gold tracking-wide">
                Locket Necklace
              </span>
            </div>
            <p className="text-sm text-gold font-medium">
              Bracelet · Bag Charm · Pocket Clip — Coming Soon
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img
              src={activeImage}
              alt={`RENAIRE in ${activeLabel}`}
              className="w-full h-auto rounded-2xl shadow-soft-lg"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

function ShopSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    color: "",
    scent: "",
    sku: "without-fragrance" as "without-fragrance" | "with-fragrance",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error("Please fill in your name and email.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    toast.success("You're on the list! We'll be in touch soon.");
  };

  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Pune",
    "Chennai",
  ];

  return (
    <Section id="shop" className="py-24 bg-navy">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
            Limited First Edition
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-3 mb-4">
            Pre-Book Your RENAIRE
          </h2>
          <p className="text-white/75 max-w-lg mx-auto">
            Be among the first to own the world's most elegant air purifier.
            Limited first-edition units available.
          </p>
          <p className="mt-4 text-sm text-gold/80 font-sans tracking-wide">
            Starting from ₹3,000 – ₹5,000 · Exact pricing announced at launch
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-navy-light/60 rounded-2xl border border-white/10 p-8">
            <h3 className="font-serif text-white text-xl mb-6">
              Pre-Book Online
            </h3>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  data-ocid="shop.success_state"
                  className="text-center py-8"
                >
                  <CheckCircle2 className="w-14 h-14 text-gold mx-auto mb-4" />
                  <h4 className="font-serif text-white text-xl mb-2">
                    You're Reserved!
                  </h4>
                  <p className="text-white/75 text-sm">
                    Thank you, {formData.name}. We'll notify you at{" "}
                    {formData.email} when your RENAIRE is ready.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  data-ocid="shop.panel"
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label
                      htmlFor="shop-name"
                      className="text-white/80 text-xs tracking-wider block mb-1.5"
                    >
                      Full Name
                    </label>
                    <Input
                      id="shop-name"
                      data-ocid="shop.input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="bg-white/90 border-white/20 text-[#0a1628] placeholder:text-gray-400 focus:border-gold"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="shop-email"
                      className="text-white/80 text-xs tracking-wider block mb-1.5"
                    >
                      Email Address
                    </label>
                    <Input
                      id="shop-email"
                      data-ocid="shop.input"
                      type="email"
                      placeholder="you@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-white/90 border-white/20 text-[#0a1628] placeholder:text-gray-400 focus:border-gold"
                    />
                  </div>
                  <div>
                    <p className="text-white/80 text-xs tracking-wider block mb-1.5">
                      Fragrance Option
                    </p>
                    <div className="flex gap-2" data-ocid="shop.toggle">
                      {(["without-fragrance", "with-fragrance"] as const).map(
                        (opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setFormData({
                                ...formData,
                                sku: opt,
                                scent:
                                  opt === "without-fragrance"
                                    ? ""
                                    : formData.scent,
                              })
                            }
                            className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold tracking-wide border transition-all duration-200 ${
                              formData.sku === opt
                                ? "border-gold text-gold bg-gold/10"
                                : "border-white/30 text-white/60 hover:border-white/50 hover:text-white/80"
                            }`}
                          >
                            {opt === "without-fragrance"
                              ? "Without Fragrance"
                              : "With Fragrance"}
                          </button>
                        ),
                      )}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="shop-color"
                      className="text-white/80 text-xs tracking-wider block mb-1.5"
                    >
                      Preferred Color
                    </label>
                    <Select
                      onValueChange={(v) =>
                        setFormData({ ...formData, color: v })
                      }
                    >
                      <SelectTrigger
                        id="shop-color"
                        data-ocid="shop.select"
                        className="bg-navy/60 border-white/20 text-white"
                      >
                        <SelectValue placeholder="Choose your color" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-navy/20 text-navy">
                        {COLOR_VARIANTS.map((c) => (
                          <SelectItem
                            key={c.name}
                            value={c.name}
                            className="text-navy focus:bg-gold/10 focus:text-navy"
                          >
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {formData.sku === "with-fragrance" && (
                    <div>
                      <label
                        htmlFor="shop-scent"
                        className="text-white/80 text-xs tracking-wider block mb-1.5"
                      >
                        Preferred Scent
                      </label>
                      <Select
                        value={formData.scent}
                        onValueChange={(v) =>
                          setFormData({ ...formData, scent: v })
                        }
                      >
                        <SelectTrigger
                          id="shop-scent"
                          data-ocid="shop.select"
                          className="bg-navy/60 border-white/20 text-white"
                        >
                          <SelectValue placeholder="Choose your scent (optional)" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-navy/20 text-navy">
                          {FRAGRANCES.map((f) => (
                            <SelectItem
                              key={f.name}
                              value={f.name}
                              className="text-navy focus:bg-gold/10 focus:text-navy"
                            >
                              {f.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <button
                    type="submit"
                    data-ocid="shop.submit_button"
                    disabled={loading}
                    className="mt-2 w-full py-3.5 rounded-full text-sm font-semibold tracking-wider text-navy bg-gold hover:bg-gold-light transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-gold"
                  >
                    {loading
                      ? "Reserving..."
                      : "Pre-book Your Personal Protection"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <div className="bg-navy-light/60 rounded-2xl border border-white/10 p-8">
            <h3 className="font-serif text-white text-xl mb-2">
              Find in Boutiques
            </h3>
            <p className="text-white/65 text-sm mb-6">
              Visit one of our exclusive partner boutiques near you.
            </p>
            <div className="flex flex-col gap-3">
              {cities.map((city, i) => (
                <div
                  key={city}
                  data-ocid={`shop.item.${i + 1}`}
                  className="flex items-center justify-between p-4 rounded-xl bg-navy/50 border border-white/8 hover:border-gold/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                    <span className="text-white/90 font-medium">{city}</span>
                  </div>
                  <span className="text-gold text-xs font-semibold">
                    Coming Soon
                  </span>
                </div>
              ))}
            </div>
            <p className="text-white/40 text-xs mt-6 text-center">
              More cities launching Q2 2025
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function TestimonialsSection() {
  return (
    <Section className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.3em] text-gold uppercase font-sans font-medium">
            What They Say
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-navy mt-3">
            Early Loves
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              data-ocid={`testimonials.item.${i + 1}`}
              className="bg-white rounded-2xl p-7 shadow-soft border border-[#E8DFC8]"
            >
              <div className="flex gap-1 mb-4">
                {["s0", "s1", "s2", "s3", "s4"]
                  .slice(0, t.rating)
                  .map((sid) => (
                    <Star key={sid} className="w-4 h-4 fill-gold text-gold" />
                  ))}
              </div>
              <p className="text-navy text-sm leading-relaxed mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center">
                  <span className="text-gold font-serif font-semibold text-sm">
                    {t.name[0]}
                  </span>
                </div>
                <div>
                  <p className="text-navy font-semibold text-sm">{t.name}</p>
                  <p className="text-navy text-xs">{t.city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const links = ["Home", "Features", "Collection", "Science", "Shop"];
  return (
    <footer className="bg-navy border-t border-white/10 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center border border-gold/40">
                <Leaf className="w-4 h-4 text-gold" />
              </div>
              <span className="font-serif text-xl font-semibold tracking-widest text-white">
                RENAIRE
              </span>
            </div>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              The world's first fashion-forward wearable air purifier. Because
              clean air is not a privilege — it's your right.
            </p>
          </div>
          <div>
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase mb-4">
              Navigate
            </h4>
            <ul className="flex flex-col gap-2">
              {links.map((l) => (
                <li key={l}>
                  <button
                    type="button"
                    onClick={() => scrollTo(l.toLowerCase())}
                    className="text-white/70 hover:text-gold text-sm transition-colors"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4">
              {[
                { icon: <Instagram className="w-5 h-5" />, label: "Instagram" },
                { icon: <Twitter className="w-5 h-5" />, label: "Twitter" },
                { icon: <Facebook className="w-5 h-5" />, label: "Facebook" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-white/60 hover:bg-gold/20 hover:text-gold transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <p className="text-white/45 text-xs mt-6">@renaire.official</p>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {year} RENAIRE. All rights reserved. Breathe Elegance.
          </p>
          <p className="text-white/30 text-xs">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/45 hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeColor, setActiveColor] = useState("silver");
  const active = COLOR_VARIANTS.find((c) => c.name === activeColor)!;
  return (
    <div className="min-h-screen bg-cream">
      <Toaster richColors position="top-center" />
      <Nav />
      <main>
        <Hero />
        <FeaturesStrip />
        <ColorSection
          activeColor={activeColor}
          setActiveColor={setActiveColor}
        />
        <FragranceSection />
        <WhySection />
        <ScienceSection />
        <TechSection />
        <WearableSection
          activeImage={active.image}
          activeLabel={active.label}
        />
        <ShopSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
