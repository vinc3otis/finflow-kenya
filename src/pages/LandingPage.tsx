import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import {
  Brain, Zap, TrendingUp, Shield, ChevronRight,
  ArrowRight, Check, Sparkles, Eye, BellRing, LineChart,
  Lock, Send, Bot, Layers, MessageCircle, Receipt,
  Target, BarChart3, Globe, FileDown, LogIn,
  Smartphone, Upload, HelpCircle, PieChart
} from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import FeedbackModal from "@/components/landing/FeedbackModal";
import Autoplay from "embla-carousel-autoplay";

/* ─── Animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

/* ─── Animated Section wrapper ─── */
const AnimatedSection = ({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`py-20 md:py-28 ${className}`}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeUp}
    >
      <div className="container mx-auto px-4">{children}</div>
    </motion.section>
  );
};

/* ─── Stagger wrapper ─── */
const StaggerGrid = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
};

/* ─── Glow dot ─── */
const GlowDot = () => (
  <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse-glow shadow-[0_0_8px_hsl(var(--primary)/0.6)]" />
);

/* ─── Sticky Navbar ─── */
const StickyNav = ({ onCTA }: { onCTA: () => void }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" as const }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Brain className="h-5 w-5 text-primary" />
          </div>
          <span className="text-lg font-bold text-foreground tracking-tight">
            FinTracker
          </span>
        </div>

        {/* Center nav (desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#how-it-works" className="hover:text-foreground transition-colors">
            How it works
          </a>
          <a href="#features" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#pricing" className="hover:text-foreground transition-colors">
            Pricing
          </a>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <FeedbackModal />
          </div>
          <Link
            to="/login"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogIn className="h-3.5 w-3.5" />
            Sign in
          </Link>
          <Button size="sm" onClick={onCTA} className="font-semibold">
            Get started <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </motion.header>
  );
};

/* ─── Feature Card ─── */
const FeatureCard = ({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
}) => (
  <motion.div variants={staggerItem}>
    <Card className="finance-card group p-6 flex flex-col gap-3 hover:border-primary/30 transition-all h-full">
      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </Card>
  </motion.div>
);

/* ─── Carousel slides data ─── */
const carouselSlides = [
  {
    title: "Log an expense quickly",
    desc: "Type '500 lunch' and it's tracked instantly.",
    icon: MessageCircle,
    mockContent: "500 lunch at Java House",
  },
  {
    title: "Upload a receipt and it's parsed",
    desc: "Upload a receipt and AI extracts the key info.",
    icon: Upload,
    mockContent: "📸 Receipt: KSh 1,240 at Naivas",
  },
  {
    title: "Track transfers and fees",
    desc: "Transfers include fees so you don't miss hidden costs.",
    icon: Send,
    mockContent: "Sent 5000 to Mum via M-Pesa (fee: 33)",
  },
  {
    title: "Ask questions and get answers",
    desc: "Ask 'how much did I spend this week' and get a summary.",
    icon: HelpCircle,
    mockContent: "How much did I spend on food this week?",
  },
  {
    title: "See it organized on the dashboard",
    desc: "Everything appears neatly in your dashboard with charts.",
    icon: PieChart,
    mockContent: "Dashboard: Food KSh 4,200 · Transport KSh 1,800",
  },
];

/* ═══════════════════════════════════════════════════════
   MAIN LANDING PAGE
   ═══════════════════════════════════════════════════════ */
const LandingPage = () => {
  const navigate = useNavigate();
  const goSignup = () => navigate("/register");
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  // Hero parallax
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.3]);
  const glowScale = useTransform(scrollY, [0, 600], [1, 1.4]);

  // Carousel active dot
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <StickyNav onCTA={goSignup} />

      {/* ═══════════ A. HERO ═══════════ */}
      <section className="py-20 md:py-28 pt-32 md:pt-40 relative">
        <motion.div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ scale: glowScale }}
        >
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-[hsl(var(--finance-info)/0.05)] blur-[100px]" />
        </motion.div>

        <motion.div
          className="container mx-auto px-4"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="relative max-w-3xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs font-medium text-primary"
            >
              <GlowDot /> WhatsApp-First AI Finance Tracker
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1]"
            >
              Track spending by{" "}
              <span className="text-primary">chatting.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Send expenses on WhatsApp. AI categorizes, summarizes, and coaches
              you. Your dashboard shows the full picture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
            >
              <Button
                size="lg"
                onClick={goSignup}
                className="text-base px-8 font-semibold shadow-lg shadow-primary/20"
              >
                Get started free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo("whatsapp-demo")}
                className="text-base px-6"
              >
                See how it works <ChevronRight className="h-4 w-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-primary" /> 2 month Pro trial
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-primary" /> Cancel anytime
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-primary" /> Private and secure
              </span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════ B. WHATSAPP GIF CAROUSEL ═══════════ */}
      <AnimatedSection id="whatsapp-demo" className="bg-card/30">
        <div className="text-center space-y-3 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            See it in <span className="text-primary">action.</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Just chat on WhatsApp. FinTracker does the rest.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Carousel
            opts={{ loop: true, align: "center" }}
            plugins={[Autoplay({ delay: 4000, stopOnInteraction: true })]}
            setApi={(api) => {
              api?.on("select", () => {
                setActiveSlide(api.selectedScrollSnap());
              });
            }}
            className="w-full"
          >
            <CarouselContent>
              {carouselSlides.map((slide, i) => (
                <CarouselItem key={i}>
                  <Card className="finance-card p-6 md:p-8">
                    <div className="text-center space-y-5">
                      <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-primary/10 mx-auto">
                        <slide.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {slide.title}
                      </h3>

                      {/* Mock WhatsApp chat bubble */}
                      <div className="max-w-sm mx-auto">
                        <div className="rounded-2xl bg-[hsl(var(--finance-positive-muted))] border border-primary/10 p-4 text-left">
                          <div className="flex items-center gap-2 mb-2">
                            <MessageCircle className="h-4 w-4 text-primary" />
                            <span className="text-xs font-medium text-primary">
                              WhatsApp
                            </span>
                          </div>
                          <p className="text-sm text-foreground font-mono">
                            {slide.mockContent}
                          </p>
                        </div>
                        <div className="mt-3 rounded-2xl bg-card border border-border/50 p-3 text-left">
                          <div className="flex items-center gap-2 mb-1.5">
                            <Bot className="h-3.5 w-3.5 text-primary" />
                            <span className="text-xs font-medium text-primary">
                              FinTracker AI
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            ✅ Got it! Logged and categorized.
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        {slide.desc}
                      </p>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-14" />
            <CarouselNext className="hidden md:flex -right-14" />
          </Carousel>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {carouselSlides.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeSlide
                    ? "w-6 bg-primary"
                    : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ═══════════ C. PROBLEM → SOLUTION ═══════════ */}
      <AnimatedSection>
        <div className="text-center space-y-3 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Why existing tools <span className="text-[hsl(var(--finance-danger))]">fail.</span>
          </h2>
        </div>

        <StaggerGrid className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              pain: "Spreadsheets get abandoned",
              painSub: "Manual entry is tiring and easy to forget.",
              solution: "WhatsApp capture in seconds",
              solutionSub: "Just text it. Done.",
            },
            {
              pain: "Most apps are too complex",
              painSub: "Too many screens, too much discipline required.",
              solution: "AI categorization and summaries",
              solutionSub: "AI handles the complexity for you.",
            },
            {
              pain: "Small costs slip through",
              painSub: "Hidden fees, forgotten purchases, tiny subscriptions.",
              solution: "Granular records when you want them",
              solutionSub: "Track down to the last shilling.",
            },
          ].map((item, i) => (
            <motion.div key={i} variants={staggerItem}>
              <Card className="finance-card p-6 h-full space-y-5">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[hsl(var(--finance-danger))] uppercase tracking-wider">
                    ✕ Problem
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {item.pain}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.painSub}
                  </p>
                </div>
                <div className="border-t border-border/50 pt-4 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary uppercase tracking-wider">
                    ✓ Solution
                  </div>
                  <h3 className="font-semibold text-primary">{item.solution}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.solutionSub}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </StaggerGrid>
      </AnimatedSection>

      {/* ═══════════ D. FEATURES ═══════════ */}
      <AnimatedSection id="features" className="bg-card/30">
        <div className="text-center space-y-3 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Powerful features, <span className="text-primary">zero effort.</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to understand and improve your finances.
          </p>
        </div>

        <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          <FeatureCard
            icon={Sparkles}
            title="AI Financial Coach"
            desc="Get critical, important, and opportunity insights tailored to your habits."
          />
          <FeatureCard
            icon={Layers}
            title="Granular Tracking"
            desc="Drill into category-level spending when you need the details."
          />
          <FeatureCard
            icon={BellRing}
            title="Payment Reminders"
            desc="Never miss upcoming payments with smart reminders."
          />
          <FeatureCard
            icon={Target}
            title="Debt Tracker + AI Advisor"
            desc="Dedicated debt page with AI-powered payoff strategies."
          />
          <FeatureCard
            icon={Globe}
            title="Multi-Currency Display"
            desc="View your finances in your preferred currency."
          />
          <FeatureCard
            icon={LineChart}
            title="Charts and Breakdowns"
            desc="Clean visuals that make your money story clear at a glance."
          />
          <FeatureCard
            icon={Receipt}
            title="Receipt Parsing"
            desc="Upload receipts and AI extracts all the details."
          />
          <FeatureCard
            icon={FileDown}
            title="Export Ready"
            desc="Download your records anytime for tax or personal use."
          />
          <FeatureCard
            icon={Eye}
            title="Smart Categorization"
            desc="AI learns your patterns and categorizes with precision."
          />
        </StaggerGrid>
      </AnimatedSection>

      {/* ═══════════ E. SETUP STEPS ═══════════ */}
      <AnimatedSection id="how-it-works">
        <div className="text-center space-y-3 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Start in <span className="text-primary">3 steps.</span>
          </h2>
        </div>

        <StaggerGrid className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {[
            {
              num: 1,
              icon: LogIn,
              title: "Sign up",
              desc: "Create your free account in under a minute.",
            },
            {
              num: 2,
              icon: Smartphone,
              title: "Log via WhatsApp",
              desc: "Start sending expenses through WhatsApp chat.",
            },
            {
              num: 3,
              icon: BarChart3,
              title: "Review insights",
              desc: "Open your dashboard and see your full financial picture.",
            },
          ].map((step) => (
            <motion.div
              key={step.num}
              variants={staggerItem}
              className="flex flex-col items-center text-center gap-4"
            >
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                  {step.num}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground max-w-[240px]">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </StaggerGrid>
      </AnimatedSection>

      {/* ═══════════ F. PRICING ═══════════ */}
      <AnimatedSection id="pricing" className="bg-card/30">
        <div className="text-center space-y-3 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Simple, honest <span className="text-primary">pricing.</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Start free. Upgrade when you're ready.
          </p>
        </div>

        <StaggerGrid className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Free */}
          <motion.div variants={staggerItem}>
            <Card className="finance-card p-6 flex flex-col gap-5 h-full">
              <div>
                <h3 className="text-lg font-bold text-foreground">Free</h3>
                <div className="mt-2 flex items-end gap-1">
                  <span className="text-3xl font-bold font-mono text-foreground">
                    Free
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Forever free. No card needed.
                </p>
              </div>
              <ul className="flex-1 space-y-2.5">
                {[
                  "Core dashboard",
                  "Basic tracking and summaries",
                  "Standard insights",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={goSignup}
                variant="outline"
                className="w-full font-semibold"
              >
                Start Free
              </Button>
            </Card>
          </motion.div>

          {/* Pro */}
          <motion.div variants={staggerItem}>
            <Card className="finance-card p-6 flex flex-col gap-5 h-full relative border-primary/40 shadow-[0_0_30px_-8px_hsl(var(--primary)/0.25)]">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3">
                Recommended
              </Badge>
              <div>
                <h3 className="text-lg font-bold text-foreground">Pro</h3>
                <div className="mt-2 flex items-end gap-1">
                  <span className="text-3xl font-bold font-mono text-foreground">
                    KSh 600
                  </span>
                  <span className="text-sm text-muted-foreground mb-1">
                    /month
                  </span>
                </div>
                <p className="text-sm text-primary font-medium mt-1">
                  2 month free trial for new users
                </p>
              </div>
              <ul className="flex-1 space-y-2.5">
                {[
                  "AI Coach advanced insights",
                  "Receipt parsing and smart categorization",
                  "Granular tracking mode",
                  "Priority insights and smarter reminders",
                  "Debt advisor with AI strategies",
                  "Multi-currency display",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button onClick={goSignup} className="w-full font-semibold">
                Start Pro Trial <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          </motion.div>
        </StaggerGrid>
      </AnimatedSection>

      {/* ═══════════ G. FAQ ═══════════ */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-3 mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Questions? <span className="text-primary">Answers.</span>
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {[
              {
                q: "How does WhatsApp tracking work?",
                a: "Send your expense as a simple message like '500 lunch' or upload a receipt photo. Our AI parses the amount, category, and details automatically. Your dashboard updates in real time.",
              },
              {
                q: "Is my financial data safe?",
                a: "Yes. Raw messages are processed and discarded. Only structured financial data is stored, encrypted at rest and in transit. You can export or delete your data anytime.",
              },
              {
                q: "What happens after the 2 month Pro trial?",
                a: "After your trial ends, you can continue on Pro at KSh 600 per month or switch to the Free plan with core features. No surprises, no hidden charges.",
              },
              {
                q: "Do I need to enter transactions manually?",
                a: "Not at all. Just chat on WhatsApp. You can also add entries manually from the dashboard if you prefer, but the goal is zero manual effort.",
              },
              {
                q: "How accurate is the AI categorization?",
                a: "Our AI learns from your patterns and improves over time. It handles messy receipt formats, bank SMS alerts, and even slang. You can always correct a category and the AI remembers.",
              },
              {
                q: "Can I cancel anytime?",
                a: "Yes. There are no contracts or penalties. Cancel or downgrade whenever you want.",
              },
            ].map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-border/50"
              >
                <AccordionTrigger className="text-left text-sm font-medium text-foreground hover:text-primary hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>

      {/* ═══════════ H. FINAL CTA ═══════════ */}
      <AnimatedSection className="relative bg-card/30">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
        </div>

        <div className="relative max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Your money deserves <span className="text-primary">attention.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Start tracking in under 2 minutes. Upgrade anytime after your trial.
          </p>
          <Button
            size="lg"
            onClick={goSignup}
            className="text-base px-10 font-semibold shadow-lg shadow-primary/20"
          >
            Get started free <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </AnimatedSection>

      {/* ─── Footer ─── */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-primary" />
            <span className="font-semibold text-foreground">FinTracker</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Contact
            </a>
            <FeedbackModal />
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 FinTracker. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
