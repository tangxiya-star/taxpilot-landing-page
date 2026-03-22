import React from 'react';
import { ShieldCheck, Lock, Eye, RefreshCw, ArrowLeft, Linkedin, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const SecurityPage = () => {
  return (
    <div className="min-h-screen bg-newsprint text-ink font-sans selection:bg-emerald selection:text-ink">
      <header className="px-4 sm:px-8 py-6 sm:py-8 flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2 font-bold text-sm hover:text-emerald transition-colors">
          <ArrowLeft className="w-4 h-4" />
          BACK TO HOME
        </Link>
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="TaxPilot" className="w-10 h-10 rounded-md" />
          <span className="font-display text-xl font-bold tracking-tight">TaxPilot</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-emerald/10 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="text-emerald w-6 h-6" />
            </div>
            <span className="text-emerald font-bold tracking-widest uppercase text-xs">Security Standards</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-display font-bold leading-[0.85] mb-8 sm:mb-12 tracking-tight">
            BUILT LIKE A<br /><span className="text-emerald">FORTRESS.</span>
          </h1>
          <p className="text-lg sm:text-2xl text-black/60 font-medium leading-snug mb-12 sm:mb-24 max-w-2xl">
            We understand that your financial data is your most sensitive asset. That's why we've built TaxPilot with bank-level security at every layer.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-12 mb-16 sm:mb-32">
          {[
            {
              icon: Lock,
              title: "256-BIT AES ENCRYPTION",
              desc: "All data is encrypted at rest and in transit using the Advanced Encryption Standard (AES) with a 256-bit key—the same standard used by the U.S. government."
            },
            {
              icon: Eye,
              title: "READ-ONLY ACCESS",
              desc: "Our connection to your bank is strictly read-only. We can never move money, transfer funds, or make any changes to your accounts."
            },
            {
              icon: ShieldCheck,
              title: "PLAID SECURED",
              desc: "We use Plaid to securely connect to over 12,000 financial institutions. Your bank credentials never touch our servers."
            },
            {
              icon: RefreshCw,
              title: "CONTINUOUS AUDITS",
              desc: "Our systems undergo regular security audits and penetration testing to ensure we stay ahead of emerging threats."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="p-6 sm:p-10 bg-black/5 rounded-[1.5rem] sm:rounded-[2.5rem]"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-8 shadow-sm">
                <item.icon className="text-emerald w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{item.title}</h3>
              <p className="text-black/50 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <section className="bg-black rounded-[1.5rem] sm:rounded-[3rem] p-6 sm:p-12 md:p-20 text-white mb-16 sm:mb-32">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[0.9] mb-6 sm:mb-8">YOUR PRIVACY IS OUR<br /><span className="text-emerald">PRIORITY.</span></h2>
          <p className="text-xl text-white/50 font-medium leading-relaxed mb-12 max-w-xl">
            We do not sell your data to third parties. Your financial information is used solely to provide you with the best tax optimization experience.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-emerald text-black px-8 py-4 rounded-2xl font-bold text-sm hover:bg-white transition-all">
              Read Privacy Policy
            </button>
            <button className="bg-white/10 text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-white/20 transition-all">
              Contact Security Team
            </button>
          </div>
        </section>
      </main>

      <footer className="px-4 sm:px-8 py-12 sm:py-16 border-t border-black/5 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-black/30">
        <div className="flex items-center gap-8">
          <span>© 2024 TaxPilot SECURITY</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald transition-colors"><Linkedin className="w-3.5 h-3.5" /></a>
            <a href="#" className="hover:text-emerald transition-colors"><Twitter className="w-3.5 h-3.5" /></a>
            <a href="#" className="hover:text-emerald transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
          </div>
        </div>
        <div className="flex gap-8">
          <span>SOC2 COMPLIANT</span>
          <span>GDPR READY</span>
        </div>
      </footer>
    </div>
  );
};

export default SecurityPage;
