import { motion } from 'framer-motion';
import {
  Shield,
  TrendingUp,
  Users,
  Target,
  Heart,
  Zap,
} from 'lucide-react';

const team = [
  { name: 'James Anderson', role: 'CEO & Founder', experience: '15+ years in Finance' },
  { name: 'Sarah Chen', role: 'CTO', experience: 'Former Goldman Sachs Tech Lead' },
  { name: 'Michael Roberts', role: 'Head of Trading', experience: '20+ years in Markets' },
  { name: 'Emily Davis', role: 'Head of Security', experience: 'Cybersecurity Expert' },
];

const values = [
  { icon: Shield, title: 'Security First', description: 'Your funds are protected with bank-grade security measures.' },
  { icon: Target, title: 'Transparency', description: 'Complete visibility into our trading strategies and returns.' },
  { icon: Heart, title: 'Trust', description: 'Building lasting relationships through honest and reliable service.' },
  { icon: Zap, title: 'Innovation', description: 'Leveraging cutting-edge AI and technology for optimal returns.' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 gradient-bg relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              About <span className="gradient-text">Prime Returns</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              We are a leading investment platform dedicated to helping individuals grow their wealth 
              through smart, secure, and profitable investment strategies powered by advanced AI technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-gray-300 mb-6">
                At Prime Returns, our mission is to democratize investment opportunities and make 
                high-yield returns accessible to everyone. We believe that financial freedom should 
                not be limited to the elite few.
              </p>
              <p className="text-gray-300 mb-6">
                Through our innovative platform, we combine advanced trading algorithms, expert market 
                analysis, and robust risk management to deliver consistent daily returns to our investors.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                  <TrendingUp className="w-8 h-8 text-indigo-400 mb-2" />
                  <p className="text-2xl font-bold text-white">KSh 5B+</p>
                  <p className="text-sm text-gray-400">Assets Managed</p>
                </div>
                <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                  <Users className="w-8 h-8 text-indigo-400 mb-2" />
                  <p className="text-2xl font-bold text-white">100K+</p>
                  <p className="text-sm text-gray-400">Happy Investors</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl border border-indigo-500/20 p-8"
            >
              <h3 className="text-xl font-bold text-white mb-4">Why We Started</h3>
              <p className="text-gray-300 mb-4">
                Founded in 2020, Prime Returns was born from the vision of making sophisticated 
                investment strategies available to everyday investors. Our founders, with decades 
                of combined experience in finance and technology, saw an opportunity to bridge 
                the gap between institutional and retail investing.
              </p>
              <p className="text-gray-300">
                Today, we serve over 100,000 investors worldwide, helping them achieve their 
                financial goals through our proven investment strategies and dedicated support.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Our Core Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              These principles guide everything we do at Prime Returns.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl border border-indigo-500/10 p-6 text-center card-hover"
                >
                  <div className="w-14 h-14 rounded-xl bg-indigo-500/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-400">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Our Leadership Team</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Meet the experts behind Prime Returns.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl border border-indigo-500/10 p-6 text-center card-hover"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-indigo-400 mb-2">{member.role}</p>
                <p className="text-xs text-gray-400">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
