import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

const faqs = [
  {
    category: 'General',
    questions: [
      {
        q: 'What is Prime Returns?',
        a: 'Prime Returns is a premium investment platform that allows users to invest in various plans and earn daily returns. We use advanced trading algorithms and expert market analysis to generate consistent profits for our investors.',
      },
      {
        q: 'Is Prime Returns legitimate?',
        a: 'Yes, Prime Returns is a fully registered and regulated investment platform. We maintain complete transparency in our operations and have been serving over 100,000 investors worldwide since 2020.',
      },
      {
        q: 'How do I get started?',
        a: 'Getting started is easy! Simply create an account, verify your email, make a deposit, and choose an investment plan. You can start earning returns within 24 hours of your investment.',
      },
    ],
  },
  {
    category: 'Investments',
    questions: [
      {
        q: 'What are the available investment plans?',
        a: 'We offer four investment plans: Starter (2.5% daily, min $100), Silver (3% daily, min $500), Gold (5% daily, min $2,000), and Platinum (7% daily, min $5,000). Each plan has a 30-day duration.',
      },
      {
        q: 'How are profits calculated?',
        a: 'Profits are calculated daily based on your investment amount and the ROI percentage of your chosen plan. For example, a $1,000 investment in the Gold plan (5% daily) earns $50 per day.',
      },
      {
        q: 'Can I have multiple active investments?',
        a: 'Yes, you can have multiple active investments across different plans simultaneously. Each investment is tracked independently with its own profit calculations.',
      },
      {
        q: 'When do I receive my profits?',
        a: 'Profits are credited to your account balance every 24 hours. You can view your profit history in the Transactions section of your dashboard.',
      },
    ],
  },
  {
    category: 'Deposits & Withdrawals',
    questions: [
      {
        q: 'How do I make a deposit?',
        a: 'Navigate to the Deposits section, select your preferred payment method (Bitcoin, Ethereum, USDT, or USDC), send the funds to the provided wallet address, and submit the transaction hash. Deposits are typically approved within 1-24 hours.',
      },
      {
        q: 'What is the minimum deposit?',
        a: 'The minimum deposit amount is $50 USD equivalent in cryptocurrency.',
      },
      {
        q: 'How do I withdraw my earnings?',
        a: 'Go to the Withdrawals section, enter the amount you wish to withdraw, select your preferred method, and provide your wallet address. Withdrawals are processed within 24-48 hours after approval.',
      },
      {
        q: 'Are there any withdrawal fees?',
        a: 'Yes, there is a 5% processing fee on all withdrawals. This fee covers blockchain transaction costs and platform maintenance.',
      },
      {
        q: 'What is the minimum withdrawal?',
        a: 'The minimum withdrawal amount is $100 USD.',
      },
    ],
  },
  {
    category: 'Referral Program',
    questions: [
      {
        q: 'How does the referral program work?',
        a: 'Share your unique referral link with friends and family. When they register using your link and make their first deposit, you earn a commission. Level 1 (direct referrals) earns 10%, Level 2 earns 5%, and Level 3 earns 2%.',
      },
      {
        q: 'When is the referral commission credited?',
        a: 'Referral commissions are only credited after your referral makes a successful deposit that is approved by our team. This prevents abuse and ensures the integrity of our referral system.',
      },
      {
        q: 'Is there a limit to how many people I can refer?',
        a: 'No, there is no limit! You can refer as many people as you want and earn commissions from all of them. The more you refer, the more you earn.',
      },
    ],
  },
  {
    category: 'Security',
    questions: [
      {
        q: 'How secure is my account?',
        a: 'We use bank-grade security measures including 256-bit SSL encryption, two-factor authentication, and secure password hashing. Your funds are stored in multi-signature cold wallets for maximum protection.',
      },
      {
        q: 'What happens if I forget my password?',
        a: 'You can reset your password through the "Forgot Password" link on the login page. A reset link will be sent to your registered email address.',
      },
    ],
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === key ? null : key);
  };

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
            <HelpCircle className="w-16 h-16 text-indigo-400 mx-auto mb-6" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Find answers to common questions about Prime Returns platform, investments, 
              deposits, withdrawals, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-sm">
                  {categoryIndex + 1}
                </span>
                {category.category}
              </h2>
              <div className="space-y-3">
                {category.questions.map((faq, questionIndex) => {
                  const isOpen = openIndex === `${categoryIndex}-${questionIndex}`;
                  return (
                    <div
                      key={questionIndex}
                      className="glass rounded-xl border border-indigo-500/10 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
                      >
                        <span className="font-medium text-white pr-4">{faq.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="px-5 pb-5 border-t border-indigo-500/10">
                              <p className="text-gray-300 pt-4">{faq.a}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {/* Still Have Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 glass rounded-2xl border border-indigo-500/20 p-8 text-center"
          >
            <MessageCircle className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Still Have Questions?</h3>
            <p className="text-gray-400 mb-6">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium"
            >
              Contact Support
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
