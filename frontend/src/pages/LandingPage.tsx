import { Link } from "react-router-dom"
import { Leaf, TrendingDown, Calendar, Brain, ArrowRight } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="border-b border-olive/10 bg-cream/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-olive flex items-center justify-center">
                <Leaf className="w-6 h-6 text-cream" />
              </div>
              <span className="text-2xl font-serif font-bold text-olive">Carbon Copy</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-olive-dark hover:text-olive transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-olive-dark hover:text-olive transition-colors">
                How It Works
              </a>
              <Link to="/login" className="text-olive-dark hover:text-olive transition-colors">
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2.5 bg-terracotta text-cream rounded-full hover:bg-terracotta-dark transition-colors font-medium"
              >
                Get Started
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-olive mb-6 text-balance">
            Track. Reduce. Travel Green.
          </h1>
          <p className="text-xl md:text-2xl text-olive-dark mb-10 leading-relaxed text-pretty">
            Monitor your travel carbon footprint and discover sustainable alternatives for every journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-terracotta text-cream rounded-full hover:bg-terracotta-dark transition-colors font-medium text-lg inline-flex items-center justify-center gap-2"
            >
              Start Tracking Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#how-it-works"
              className="px-8 py-4 bg-olive/10 text-olive rounded-full hover:bg-olive/20 transition-colors font-medium text-lg"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-sage/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive text-center mb-16">
            Everything You Need to Go Green
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-cream p-8 rounded-2xl border border-olive/10">
              <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center mb-4">
                <TrendingDown className="w-6 h-6 text-olive" />
              </div>
              <h3 className="text-xl font-bold text-olive mb-3">Real-Time Tracking</h3>
              <p className="text-olive-dark leading-relaxed">
                Log trips instantly and see your carbon emissions calculated in real-time.
              </p>
            </div>
            <div className="bg-cream p-8 rounded-2xl border border-olive/10">
              <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-olive" />
              </div>
              <h3 className="text-xl font-bold text-olive mb-3">Trip Planning</h3>
              <p className="text-olive-dark leading-relaxed">
                Schedule future trips and compare emission scenarios before you travel.
              </p>
            </div>
            <div className="bg-cream p-8 rounded-2xl border border-olive/10">
              <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-olive" />
              </div>
              <h3 className="text-xl font-bold text-olive mb-3">S.A.G.E. AI</h3>
              <p className="text-olive-dark leading-relaxed">
                Get personalized recommendations to reduce your carbon footprint.
              </p>
            </div>
            <div className="bg-cream p-8 rounded-2xl border border-olive/10">
              <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-olive" />
              </div>
              <h3 className="text-xl font-bold text-olive mb-3">Impact Insights</h3>
              <p className="text-olive-dark leading-relaxed">
                Visualize your environmental impact with detailed analytics and trends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive text-center mb-16">
            Simple. Effective. Sustainable.
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-terracotta text-cream flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold text-olive mb-4">Log Your Trips</h3>
              <p className="text-olive-dark leading-relaxed">
                Enter your travel details including origin, destination, and transport mode.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-terracotta text-cream flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold text-olive mb-4">Track Emissions</h3>
              <p className="text-olive-dark leading-relaxed">
                See your carbon footprint calculated instantly with detailed breakdowns.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-terracotta text-cream flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold text-olive mb-4">Reduce Impact</h3>
              <p className="text-olive-dark leading-relaxed">
                Get AI-powered suggestions to lower your emissions and travel greener.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-olive py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl text-cream/90 mb-10 leading-relaxed">
            Join thousands of travelers reducing their carbon footprint, one trip at a time.
          </p>
          <Link
            to="/register"
            className="px-8 py-4 bg-terracotta text-cream rounded-full hover:bg-terracotta-dark transition-colors font-medium text-lg inline-flex items-center gap-2"
          >
            Start Your Journey
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cream border-t border-olive/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-olive flex items-center justify-center">
                <Leaf className="w-5 h-5 text-cream" />
              </div>
              <span className="text-xl font-serif font-bold text-olive">Carbon Copy</span>
            </div>
            <p className="text-olive-dark text-sm">© 2025 Carbon Copy. Track. Reduce. Travel Green.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
