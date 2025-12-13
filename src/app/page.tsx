import Link from 'next/link';
import { ArrowRight, BarChart3, Brain, PiggyBank, Shield, Sparkles, TrendingUp, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/layout/footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 dark:from-gray-950 dark:via-gray-900 dark:to-emerald-950">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">WealthWise</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#ai" className="text-muted-foreground hover:text-foreground transition-colors">
              AI Features
            </Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button className="gradient-bg hover:opacity-90 transition-opacity">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Powered by AI
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Master Your Finances
            <br />
            <span className="gradient-text">With Intelligence</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            WealthWise combines powerful budgeting tools with AI-driven insights 
            to help you make smarter financial decisions and achieve your goals faster.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/register">
              <Button size="lg" className="gradient-bg hover:opacity-90 transition-opacity text-lg px-8 py-6">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </Link>
          </div>

          {/* Dashboard Preview */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-3xl rounded-full" />
            <div className="relative bg-card rounded-2xl shadow-2xl border overflow-hidden">
              <div className="bg-muted/50 px-4 py-3 border-b flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
                  <p className="text-emerald-100 text-sm">Total Balance</p>
                  <p className="text-3xl font-bold mt-1">$24,563.00</p>
                  <p className="text-emerald-100 text-sm mt-2 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +12.5% this month
                  </p>
                </div>
                <div className="bg-card border rounded-xl p-6">
                  <p className="text-muted-foreground text-sm">Income</p>
                  <p className="text-3xl font-bold text-finance-income mt-1">$8,450.00</p>
                  <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-finance-income rounded-full" />
                  </div>
                </div>
                <div className="bg-card border rounded-xl p-6">
                  <p className="text-muted-foreground text-sm">Expenses</p>
                  <p className="text-3xl font-bold text-finance-expense mt-1">$3,280.00</p>
                  <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-finance-expense rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to
              <span className="gradient-text"> Succeed Financially</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive tools designed to help you track, manage, and grow your wealth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Wallet,
                title: 'Transaction Tracking',
                description: 'Automatically categorize and track all your income and expenses in one place.',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                icon: PiggyBank,
                title: 'Smart Budgets',
                description: 'Create flexible budgets that adapt to your spending patterns and goals.',
                color: 'from-emerald-500 to-teal-500',
              },
              {
                icon: TrendingUp,
                title: 'Goal Setting',
                description: 'Set financial goals and track your progress with visual milestones.',
                color: 'from-purple-500 to-pink-500',
              },
              {
                icon: BarChart3,
                title: 'Advanced Analytics',
                description: 'Gain deep insights into your spending habits with beautiful visualizations.',
                color: 'from-orange-500 to-red-500',
              },
              {
                icon: Brain,
                title: 'AI Insights',
                description: 'Get personalized recommendations powered by advanced AI algorithms.',
                color: 'from-indigo-500 to-purple-500',
              },
              {
                icon: Shield,
                title: 'Bank-Level Security',
                description: 'Your data is encrypted and protected with enterprise-grade security.',
                color: 'from-gray-500 to-gray-700',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 border card-hover"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section id="ai" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-medium mb-6">
                <Brain className="w-4 h-4" />
                AI-Powered
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Your Personal
                <span className="gradient-text"> AI Financial Advisor</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Our AI analyzes your financial data to provide personalized advice, 
                predict future expenses, and help you make informed decisions.
              </p>
              
              <div className="space-y-4">
                {[
                  'Smart spending predictions based on your history',
                  'Personalized budget recommendations',
                  'Natural language financial Q&A',
                  'Anomaly detection for unusual expenses',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/register" className="inline-block mt-8">
                <Button size="lg" className="gradient-bg">
                  Try AI Advisor Free
                  <Sparkles className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl rounded-full" />
              <div className="relative bg-card rounded-2xl border shadow-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">AI Financial Advisor</p>
                    <p className="text-sm text-muted-foreground">Always here to help</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-xl p-4">
                    <p className="text-sm">How can I save more money this month?</p>
                  </div>
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800">
                    <p className="text-sm">
                      Based on your spending patterns, I've identified 3 areas where you could save:
                    </p>
                    <ul className="mt-2 text-sm space-y-1 text-muted-foreground">
                      <li>• Reduce dining out by 20% (~$120 savings)</li>
                      <li>• Cancel unused subscriptions (~$45 savings)</li>
                      <li>• Switch to a cheaper phone plan (~$30 savings)</li>
                    </ul>
                    <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                      Total potential savings: $195/month
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 gradient-bg opacity-90" />
            <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
            <div className="relative py-16 px-8 text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Transform Your Finances?
              </h2>
              <p className="text-emerald-100 text-lg max-w-2xl mx-auto mb-8">
                Join thousands of users who have already taken control of their financial future with WealthWise.
              </p>
              <Link href="/register">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
