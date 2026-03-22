import { motion } from "motion/react";
import {
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Zap,
  AlertCircle,
  Search,
  ChevronRight,
  MoreHorizontal,
  Calendar,
  Lock,
  Menu,
  X,
  Linkedin,
  Twitter,
  Instagram
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      className="relative z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex justify-between items-center px-6 sm:px-8 py-6 sm:py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="TaxPilot" className="w-12 h-12 rounded-lg" />
          <span className="font-display text-2xl font-bold tracking-tight">TaxPilot</span>
        </div>

        <div className="flex gap-4 sm:gap-8 items-center">
          <nav className="hidden lg:flex gap-8 text-sm font-bold">
            <a href="#features" className="hover:text-emerald transition-colors">Features</a>
            <Link to="/security" className="hover:text-emerald transition-colors">Security</Link>
            <a href="#how-it-works" className="hover:text-emerald transition-colors">Process</a>
          </nav>
          <button className="hidden lg:block bg-ink text-newsprint px-6 py-2.5 rounded-full text-sm font-bold hover:bg-emerald hover:text-ink transition-all whitespace-nowrap">
            Get Access
          </button>
          <button
            className="lg:hidden p-2 hover:bg-black/5 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-newsprint border-b border-black/5 p-8 lg:hidden shadow-xl"
        >
          <nav className="flex flex-col gap-6 text-lg font-bold">
            <a href="#features" onClick={() => setIsMenuOpen(false)} className="hover:text-emerald transition-colors">Features</a>
            <Link to="/security" onClick={() => setIsMenuOpen(false)} className="hover:text-emerald transition-colors">Security</Link>
            <a href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="hover:text-emerald transition-colors">Process</a>
            <button className="bg-ink text-newsprint px-6 py-4 rounded-2xl text-sm font-bold hover:bg-emerald hover:text-ink transition-all w-full">
              Get Access
            </button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

const AppPreview = () => (
  <div className="bg-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-black/5 max-w-sm sm:max-w-md mx-auto w-full overflow-hidden">
    <div className="flex justify-between items-center mb-10">
      <div className="flex flex-col">
        <span className="text-black/40 text-[10px] font-bold uppercase tracking-wider mb-1">Total Balance</span>
        <span className="text-4xl font-display font-bold">$12,480.00</span>
      </div>
      <div className="relative">
        <div className="w-12 h-12 bg-emerald/10 rounded-full flex items-center justify-center">
          <TrendingUp className="text-emerald w-6 h-6" />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald rounded-full border-2 border-white flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
        </div>
      </div>
    </div>

    {/* Main Savings Card */}
    <div className="bg-emerald rounded-[2.5rem] p-8 mb-8 text-black relative overflow-hidden group">
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-60 block">Tax Savings Found</span>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-black/10 rounded-full">
            <Lock className="w-3 h-3" />
            <span className="text-[8px] font-bold uppercase tracking-widest">Secure</span>
          </div>
        </div>
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-5xl font-display font-bold">$4,890</span>
          <span className="text-sm font-bold opacity-60">this quarter</span>
        </div>
        <button className="w-full bg-black text-white py-4 rounded-2xl font-bold text-sm hover:opacity-90 transition-opacity">
          Claim Deductions
        </button>
      </div>
      {/* Decorative background pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full -translate-y-1/2 translate-x-1/2" />
    </div>

    {/* Security Badge */}
    <div className="bg-black/5 rounded-2xl p-4 mb-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-wider text-black/60">Encrypted Connection</span>
          <span className="text-xs font-bold">256-bit AES Security</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald">Live</span>
      </div>
    </div>

    {/* Transaction List */}
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <span className="text-black font-bold text-sm">Recent Activity</span>
        <span className="text-emerald text-xs font-bold">View all</span>
      </div>
      <div className="space-y-5">
        {[
          { name: "Nobu Restaurant", amount: "-$280.00", date: "Mar 14", category: "Meals" },
          { name: "SFO Parking", amount: "-$45.00", date: "Mar 12", category: "Travel" },
          { name: "Figma Subscription", amount: "-$15.00", date: "Mar 1", category: "Software", saved: true }
        ].map((item, i) => (
          <div key={i} className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-black/5 rounded-xl flex items-center justify-center font-bold text-xs">
                {item.name[0]}
              </div>
              <div>
                <p className="text-black font-bold text-sm">{item.name}</p>
                <p className="text-black/40 text-[10px] font-bold uppercase tracking-wider">{item.category} · {item.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-black font-bold text-sm">{item.amount}</p>
              {item.saved && (
                <div className="flex items-center gap-1 justify-end">
                  <ShieldCheck className="w-2.5 h-2.5 text-emerald" />
                  <p className="text-emerald text-[10px] font-bold uppercase tracking-wider">Verified</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Hero = () => (
  <section className="px-6 sm:px-8 py-12 sm:py-16 md:py-32 grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center max-w-7xl mx-auto overflow-hidden">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-w-0 text-center lg:text-left"
    >
      <h1 className="text-[3rem] sm:text-7xl md:text-[5.5rem] lg:text-[7rem] xl:text-8xl 2xl:text-[10rem] mb-10 font-display font-bold leading-[0.8] tracking-[-0.04em]">
        TAXES<br />
        <motion.span
          className="text-emerald inline-block"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          SIMPLIFIED.
        </motion.span>
      </h1>
      <motion.p
        className="text-lg sm:text-xl md:text-2xl max-w-lg leading-snug mb-12 font-medium text-black/60 mx-auto lg:mx-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        The easiest way to track deductions and optimize your taxes in real-time. Built for the modern professional.
      </motion.p>
      <div className="flex flex-col gap-6 items-center lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <motion.button
            className="bg-emerald text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-black hover:text-white transition-all flex items-center gap-3 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Get Started
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <span className="text-sm sm:text-base font-bold uppercase tracking-widest text-black/50">Secured by</span>
          <motion.img
            src="/plaid-logo.png"
            alt="Plaid"
            className="h-8 sm:h-10 object-contain opacity-70"
            whileHover={{ opacity: 1, scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
      className="relative"
    >
      <AppPreview />
    </motion.div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, desc, accent, index }: any) => (
  <motion.div
    className={`p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] transition-all duration-500 ${accent ? 'bg-emerald text-black' : 'bg-black/5 hover:bg-black/10'}`}
    variants={fadeUp}
    whileHover={{ y: -8, transition: { duration: 0.3 } }}
  >
    <motion.div
      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 sm:mb-10 ${accent ? 'bg-black text-white' : 'bg-emerald text-black'}`}
      whileHover={{ rotate: 10, scale: 1.1 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Icon className="w-7 h-7" />
    </motion.div>
    <h3 className="text-2xl sm:text-4xl mb-4 sm:mb-6 font-display font-bold tracking-tight">{title}</h3>
    <p className={`text-lg leading-snug font-medium ${accent ? 'text-black/70' : 'text-black/50'}`}>{desc}</p>
  </motion.div>
);

const ProblemSection = () => (
  <section className="px-6 sm:px-8 py-16 sm:py-24 md:py-32 max-w-7xl mx-auto" id="features">
    <motion.div
      className="max-w-3xl mb-12 sm:mb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-3xl sm:text-5xl md:text-7xl font-display font-bold leading-[0.9] mb-6 sm:mb-8">POWERFUL TOOLS FOR YOUR FINANCES.</h2>
      <p className="text-xl text-black/50 font-medium">Everything you need to manage your business taxes without the headache.</p>
    </motion.div>
    <motion.div
      className="grid md:grid-cols-3 gap-4 sm:gap-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
    >
      <FeatureCard
        icon={Search}
        title="AUTO TRACK"
        desc="Connect your bank and let our AI find every possible deduction automatically."
        index={0}
      />
      <FeatureCard
        icon={ShieldCheck}
        title="STAY SAFE"
        desc="256-bit AES encryption and Plaid integration ensure your data is always protected."
        accent
        index={1}
      />
      <FeatureCard
        icon={Zap}
        title="INSTANT"
        desc="See your real-time tax liability and savings as you spend and earn."
        index={2}
      />
    </motion.div>
  </section>
);

const SecuritySection = () => (
  <section className="px-4 sm:px-8 py-16 sm:py-24 md:py-32 max-w-7xl mx-auto" id="security">
    <motion.div
      className="bg-black rounded-[2rem] sm:rounded-[3rem] md:rounded-[4rem] p-6 pt-8 sm:p-10 sm:pt-12 md:p-24 text-white overflow-hidden relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      transition={{ duration: 0.8 }}
    >
      <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="min-w-0">
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-12 h-12 bg-emerald rounded-2xl flex items-center justify-center">
              <Lock className="text-black w-6 h-6" />
            </div>
            <span className="text-emerald font-bold tracking-widest uppercase text-xs">Bank-Level Security</span>
          </motion.div>
          <motion.h2
            className="text-3xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-display font-bold leading-[0.85] mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            YOUR DATA IS<br /><span className="text-emerald">UNTOUCHABLE.</span>
          </motion.h2>
          <motion.p
            className="text-xl text-white/50 font-medium max-w-md leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            We use the same encryption standards as major banks to ensure your financial information stays private and secure.
          </motion.p>
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { title: "Plaid Connectivity", desc: "Securely link your accounts via Plaid, the industry standard for financial connectivity." },
              { title: "Read-Only Access", desc: "TaxPilot only reads transaction records. We cannot transfer money or move funds." },
              { title: "256-Bit Encryption", desc: "All data is protected with 256-bit AES encryption, both in transit and at rest." },
              { title: "Full Control", desc: "You have full control. Disconnect your accounts and delete your data at any time." }
            ].map((item, i) => (
              <motion.div key={i} className="flex gap-6 items-start" variants={fadeUp} transition={{ duration: 0.5 }}>
                <div className="w-6 h-6 rounded-full bg-emerald/20 flex items-center justify-center mt-1 flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-emerald" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                  <p className="text-white/40 text-sm font-medium">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="bg-white/5 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 border border-white/10">
            <div className="flex flex-col items-center text-center">
              <motion.img
                src="/plaid-logo.png"
                alt="Plaid"
                className="w-48 sm:w-64 object-contain mb-6 sm:mb-8 invert brightness-200"
                whileHover={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              <h3 className="text-2xl sm:text-4xl font-display font-bold mb-4">SECURED BY PLAID</h3>
              <p className="text-white/50 font-medium mb-10">Trusted by over 12,000 financial institutions worldwide.</p>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-emerald"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                />
              </div>
              <div className="mt-4 text-[10px] font-bold uppercase tracking-widest text-emerald">Active Protection</div>
            </div>
          </div>
          {/* Decorative blur */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald/20 rounded-full blur-[100px]" />
        </motion.div>
      </div>
    </motion.div>
  </section>
);

const HowItWorks = () => (
  <section className="px-6 sm:px-8 py-16 sm:py-24 md:py-32 bg-black rounded-[2rem] sm:rounded-[3rem] md:rounded-[4rem] mx-4 my-12 text-white" id="how-it-works">
    <motion.div
      className="max-w-4xl mx-auto text-center mb-16 sm:mb-24 md:mb-32"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-4xl sm:text-6xl md:text-8xl font-display font-bold leading-[0.85] mb-6 sm:mb-8">HOW IT WORKS.</h2>
      <p className="text-xl text-white/50 font-medium">Three simple steps to financial clarity.</p>
    </motion.div>
    <motion.div
      className="grid md:grid-cols-3 gap-12 sm:gap-16 md:gap-20 max-w-6xl mx-auto"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
    >
      {[
        { step: "01", title: "LINK", desc: "Securely connect your business accounts in seconds." },
        { step: "02", title: "SCAN", desc: "Our AI identifies tax-deductible expenses automatically." },
        { step: "03", title: "SAVE", desc: "Review and confirm your savings with a single tap." }
      ].map((item, i) => (
        <motion.div
          key={i}
          className="text-center"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-emerald font-display text-3xl mb-6"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: i * 0.15 }}
          >
            {item.step}
          </motion.div>
          <h3 className="text-4xl mb-6 font-display font-bold">{item.title}</h3>
          <p className="text-lg text-white/50 font-medium leading-snug">{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  </section>
);

const Footer = () => (
  <motion.footer
    className="px-6 sm:px-8 py-16 sm:py-24 md:py-32 max-w-7xl mx-auto"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={fadeUp}
    transition={{ duration: 0.7 }}
  >
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-b border-black/5 pb-12 sm:pb-20 mb-12">
      <div>
        <h3 className="text-4xl sm:text-6xl md:text-8xl font-display font-bold leading-[0.85] mb-8">JOIN THE<br /><span className="text-emerald">FUTURE.</span></h3>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:max-w-md">
          <input
            type="email"
            placeholder="Email Address"
            className="bg-black/5 rounded-2xl px-6 py-4 text-sm font-bold focus:bg-black/10 outline-none flex-1 transition-all"
          />
          <motion.button
            className="bg-emerald text-black px-8 py-4 rounded-2xl font-bold text-sm hover:bg-black hover:text-white transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Join Now
          </motion.button>
        </div>
      </div>
      <div className="flex gap-12 sm:gap-20">
        <div className="space-y-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-black/40">Product</span>
          <nav className="flex flex-col gap-3 text-sm font-bold">
            <a href="#" className="hover:text-emerald">Features</a>
            <Link to="/security" className="hover:text-emerald">Security</Link>
            <Link to="/brand" className="hover:text-emerald">Brand</Link>
          </nav>
        </div>
        <div className="space-y-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-black/40">Legal</span>
          <nav className="flex flex-col gap-3 text-sm font-bold">
            <a href="#" className="hover:text-emerald">Privacy</a>
            <a href="#" className="hover:text-emerald">Terms</a>
          </nav>
        </div>
      </div>
    </div>
    <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-black/20">
      <div className="flex items-center gap-8">
        <span>© 2024 TaxPilot</span>
        <div className="flex gap-5">
          <motion.a href="https://www.linkedin.com/showcase/taxpilot-app/about/" target="_blank" rel="noopener noreferrer" className="text-black/50 hover:text-emerald transition-colors" whileHover={{ scale: 1.2, y: -2 }}><Linkedin className="w-5 h-5" /></motion.a>
          <motion.a href="#" className="text-black/50 hover:text-emerald transition-colors" whileHover={{ scale: 1.2, y: -2 }}><Twitter className="w-5 h-5" /></motion.a>
          <motion.a href="#" className="text-black/50 hover:text-emerald transition-colors" whileHover={{ scale: 1.2, y: -2 }}><Instagram className="w-5 h-5" /></motion.a>
        </div>
      </div>
      <div className="flex gap-8">
        <span>Built for the future</span>
        <span>v2.0.4</span>
      </div>
    </div>
  </motion.footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-newsprint text-ink selection:bg-emerald selection:text-ink font-sans">
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <SecuritySection />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
