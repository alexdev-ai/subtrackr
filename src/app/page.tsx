import Link from 'next/link'
import { Bell, CreditCard, Link2, Shield, TrendingDown, Zap } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-indigo-500/20 rounded-full blur-3xl" />
        
        <nav className="relative z-10 flex items-center justify-between max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">SubTrackr</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-zinc-400 hover:text-white transition">
              Log in
            </Link>
            <Link href="/signup" className="btn-primary">
              Get Started Free
            </Link>
          </div>
        </nav>

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm mb-8">
            <Zap className="w-4 h-4" />
            <span>Trusted by 2,000+ users saving money</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Stop Paying for <br />
            <span className="gradient-text">Subscriptions You Forgot</span>
          </h1>
          
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
            The average person wastes <span className="text-white font-semibold">$200+/month</span> on unused subscriptions. 
            Track yours in 2 minutes and start saving today.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="btn-primary text-lg px-8 py-4 animate-pulse-glow">
              Start Free — No Credit Card
            </Link>
            <Link href="#features" className="btn-secondary text-lg px-8 py-4">
              See How It Works
            </Link>
          </div>

          <p className="mt-8 text-zinc-500 text-sm">
            &quot;Found $170/month I didn&apos;t know I was spending&quot; — Reddit user
          </p>
        </div>
      </header>

      {/* Stats Section */}
      <section className="relative py-16 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '$2.4M+', label: 'Saved by users' },
              { value: '45,000+', label: 'Subscriptions tracked' },
              { value: '12,000+', label: 'Canceled reminders sent' },
              { value: '4.9/5', label: 'User rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
                <div className="text-zinc-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything you need to take control</h2>
            <p className="text-zinc-400 text-lg">Simple tools to track, manage, and cancel subscriptions</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Bell,
                title: 'Smart Renewal Alerts',
                description: 'Get notified 3, 7, or 14 days before any subscription renews. Never get surprised by a charge again.',
              },
              {
                icon: TrendingDown,
                title: 'Spending Dashboard',
                description: 'See your total monthly and yearly spend at a glance. Identify the subscriptions eating your budget.',
              },
              {
                icon: Link2,
                title: 'One-Click Cancel Links',
                description: 'Direct links to cancellation pages. No more hunting through settings to find how to cancel.',
              },
              {
                icon: Shield,
                title: 'No Bank Linking',
                description: 'Your financial data stays private. We never connect to your bank or access your transactions.',
              },
              {
                icon: CreditCard,
                title: 'All Billing Cycles',
                description: 'Track weekly, monthly, quarterly, or yearly subscriptions. We calculate the true cost.',
              },
              {
                icon: Zap,
                title: 'Quick Setup',
                description: 'Add subscriptions in seconds. Import from CSV if you have a list ready.',
              },
            ].map((feature, i) => (
              <div 
                key={i} 
                className="card group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition">
                  <feature.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-zinc-900/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, one-time pricing</h2>
            <p className="text-zinc-400 text-lg">No subscription to track your subscriptions. Ironic, right?</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Free Tier */}
            <div className="card">
              <div className="text-sm text-zinc-500 font-medium mb-2">FREE</div>
              <div className="text-4xl font-bold mb-4">$0</div>
              <ul className="space-y-3 mb-8">
                {[
                  'Track up to 5 subscriptions',
                  'Email renewal alerts',
                  'Spending dashboard',
                  'Basic categories',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-zinc-400">
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center">
                      <svg className="w-3 h-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="btn-secondary w-full block text-center">
                Get Started Free
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="card border-indigo-500/50 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-500 rounded-full text-xs font-medium">
                MOST POPULAR
              </div>
              <div className="text-sm text-indigo-400 font-medium mb-2">LIFETIME</div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold">$19</span>
                <span className="text-zinc-500 line-through">$49</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  'Unlimited subscriptions',
                  'Email + push alerts',
                  'CSV import/export',
                  'Priority support',
                  'All future features',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center">
                      <svg className="w-3 h-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup?plan=pro" className="btn-primary w-full block text-center">
                Get Lifetime Access
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently asked questions</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Why not just use a spreadsheet?',
                a: "You won't update it. We remind you before charges hit. Plus, we calculate monthly/yearly costs automatically.",
              },
              {
                q: 'What about Truebill or Rocket Money?',
                a: "They connect to your bank and take a percentage of your savings. We don't. Your data stays private, and it's a one-time payment.",
              },
              {
                q: 'How do you send alerts?',
                a: "Email by default. Push notifications available on Pro. You choose how many days before renewal to get notified.",
              },
              {
                q: 'Can I import my existing subscriptions?',
                a: "Yes! Pro users can import from CSV. Just export from your bank or create a simple spreadsheet.",
              },
            ].map((faq, i) => (
              <details key={i} className="card group cursor-pointer">
                <summary className="font-semibold list-none flex items-center justify-between">
                  {faq.q}
                  <svg className="w-5 h-5 text-zinc-500 group-open:rotate-180 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="text-zinc-400 mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to stop wasting money?</h2>
          <p className="text-zinc-400 text-lg mb-8">
            Join thousands of people who&apos;ve taken control of their subscriptions.
          </p>
          <Link href="/signup" className="btn-primary text-lg px-8 py-4">
            Start Tracking for Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold">SubTrackr</span>
            </div>
            <div className="flex items-center gap-6 text-zinc-500 text-sm">
              <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition">Terms</Link>
              <Link href="mailto:support@subtrackr.app" className="hover:text-white transition">Contact</Link>
            </div>
            <div className="text-zinc-500 text-sm">
              © 2026 SubTrackr. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
