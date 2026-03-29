'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  FiHeart, FiUpload, FiActivity, FiMessageCircle,
  FiShield, FiUsers, FiArrowRight, FiStar, FiZap,
  FiCheckCircle, FiTrendingUp, FiCpu
} from 'react-icons/fi';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/50 to-purple-50/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <FiHeart className="text-white text-xl" />
            </div>
            <span className="text-xl font-bold gradient-text">FamilyHealth AI</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <Link href="/login" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="btn-primary text-sm !py-2.5 !px-5">
              Get Started Free
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-40 right-1/4 w-48 h-48 bg-pink-200/20 rounded-full blur-2xl animate-pulse-slow" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={fadeIn} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold">
                <FiZap className="text-yellow-500" />
                Powered by Google Gemini AI
                <FiStar className="text-yellow-500" />
              </span>
            </motion.div>

            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl font-black leading-tight mb-6"
            >
              Your Family&apos;s Health,{' '}
              <span className="gradient-text">Intelligently</span>{' '}
              Managed
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Upload medical reports, track health vitals, and get AI-powered insights
              for your entire family. One platform, complete health clarity.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="btn-primary text-lg !py-4 !px-8 flex items-center justify-center gap-2">
                Start Free Today <FiArrowRight />
              </Link>
              <Link href="#features" className="btn-secondary text-lg !py-4 !px-8 flex items-center justify-center gap-2">
                See How It Works
              </Link>
            </motion.div>

            <motion.div variants={fadeIn} className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500">
              <span className="flex items-center gap-1"><FiCheckCircle className="text-health-green" /> Free Forever Plan</span>
              <span className="flex items-center gap-1"><FiShield className="text-health-blue" /> HIPAA Conscious</span>
              <span className="flex items-center gap-1"><FiCpu className="text-health-purple" /> AI-Powered</span>
            </motion.div>
          </motion.div>

          {/* Hero Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-16 max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary-500/10 border border-white/50">
              <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-primary-900 p-8 text-white">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="ml-4 text-sm text-gray-400">FamilyHealth AI Dashboard</span>
                </div>
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { label: 'Family Members', value: '5', icon: FiUsers, color: 'from-blue-500 to-blue-600' },
                    { label: 'Reports', value: '23', icon: FiUpload, color: 'from-purple-500 to-purple-600' },
                    { label: 'Vitals Tracked', value: '156', icon: FiActivity, color: 'from-green-500 to-green-600' },
                    { label: 'AI Insights', value: '12', icon: FiMessageCircle, color: 'from-pink-500 to-pink-600' },
                  ].map((card) => (
                    <div key={card.label} className="bg-white/10 backdrop-blur rounded-xl p-4">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${card.color} flex items-center justify-center mb-3`}>
                        <card.icon className="text-white text-sm" />
                      </div>
                      <div className="text-2xl font-bold">{card.value}</div>
                      <div className="text-xs text-gray-400">{card.label}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 bg-white/5 rounded-xl p-4 h-32">
                    <div className="text-sm text-gray-400 mb-2">Health Trends</div>
                    <div className="flex items-end gap-1 h-16">
                      {[40, 55, 45, 60, 50, 70, 65, 80, 75, 85, 70, 90].map((h, i) => (
                        <div key={i} className="flex-1 bg-gradient-to-t from-primary-500 to-purple-400 rounded-t opacity-80"
                          style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-sm text-gray-400 mb-3">AI Status</div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-xs">All vitals normal</span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-yellow-400" />
                      <span className="text-xs">1 follow-up due</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400" />
                      <span className="text-xs">2 new insights</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary-600 font-semibold text-sm tracking-wider uppercase">Features</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">Everything Your Family Needs</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Comprehensive health management tools powered by cutting-edge AI
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FiUpload,
                title: 'Smart Report Analysis',
                description: 'Upload any medical report — blood tests, X-rays, prescriptions. Our AI instantly analyzes and explains findings in plain language.',
                color: 'from-blue-500 to-cyan-500',
                bgColor: 'bg-blue-50',
              },
              {
                icon: FiActivity,
                title: 'Vitals Tracking',
                description: 'Track blood pressure, sugar levels, heart rate, weight, temperature, and SpO2. Beautiful charts show trends over time.',
                color: 'from-green-500 to-emerald-500',
                bgColor: 'bg-green-50',
              },
              {
                icon: FiUsers,
                title: 'Family Profiles',
                description: 'Create profiles for every family member. Track medical history, allergies, medications, and conditions in one place.',
                color: 'from-purple-500 to-violet-500',
                bgColor: 'bg-purple-50',
              },
              {
                icon: FiMessageCircle,
                title: 'AI Health Chat',
                description: 'Ask health questions anytime. Our AI understands your family\'s health context and provides personalized answers.',
                color: 'from-pink-500 to-rose-500',
                bgColor: 'bg-pink-50',
              },
              {
                icon: FiTrendingUp,
                title: 'Proactive Insights',
                description: 'Get AI-generated health insights, warnings about trends, and preventive care recommendations automatically.',
                color: 'from-orange-500 to-amber-500',
                bgColor: 'bg-orange-50',
              },
              {
                icon: FiShield,
                title: 'Secure & Private',
                description: 'Your health data is encrypted and private. We never share your information with third parties.',
                color: 'from-slate-500 to-gray-600',
                bgColor: 'bg-slate-50',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${feature.bgColor} rounded-2xl p-8 hover-lift group`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gradient-to-br from-primary-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.05) 0%, transparent 50%)'
          }} />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary-300 font-semibold text-sm tracking-wider uppercase">How It Works</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">Three Simple Steps</h2>
            <p className="text-gray-300 text-lg">Get started in minutes, benefit for a lifetime</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Add Family Members', desc: 'Create profiles with medical history, allergies, and current medications for each family member.' },
              { step: '02', title: 'Upload & Track', desc: 'Upload medical reports and log daily vitals. Our system organizes everything beautifully.' },
              { step: '03', title: 'Get AI Insights', desc: 'Gemini AI analyzes your data, spots trends, flags concerns, and provides actionable health advice.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center"
              >
                <div className="text-7xl font-black text-white/10 mb-4">{item.step}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="gradient-bg-animated rounded-3xl p-12 md:p-16 text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start Managing Your Family&apos;s Health Today
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of families who trust FamilyHealth AI for intelligent health management.
            </p>
            <Link href="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all hover:shadow-xl hover:-translate-y-1">
              Get Started — It&apos;s Free <FiArrowRight />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <FiHeart className="text-white text-sm" />
            </div>
            <span className="font-bold text-gray-800">FamilyHealth AI</span>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} FamilyHealth AI. Built with ❤️ for healthier families.
          </p>
        </div>
      </footer>
    </div>
  );
}