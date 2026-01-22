import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, BarChart3 } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-blue-600 flex items-center gap-2">
          <BarChart3 /> PrimeTrade.ai
        </div>
        <div className="space-x-4">
          <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium">Login</Link>
          <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition font-medium">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-16 pb-32 flex flex-col items-center text-center px-4">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Now Hiring Interns for 2026
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Master Your Workflow <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            with Intelligent Tasks
          </span>
        </h1>
        
        <p className="text-xl text-gray-600 max-w-2xl mb-10 leading-relaxed">
          The ultimate dashboard for modern developers. Secure, scalable, and built 
          to streamline your production environment.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/register" className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 shadow-xl shadow-blue-200 transition">
            Create Free Account <ArrowRight size={20} />
          </Link>
          <Link to="/login" className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 transition">
            Sign In
          </Link>
        </div>
      </header>

      {/* Features Grid */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-12">
          <FeatureCard 
            icon={<ShieldCheck className="text-blue-600" size={32} />}
            title="Secure JWT Auth"
            desc="Industry-standard token-based authentication with bcrypt password hashing."
          />
          <FeatureCard 
            icon={<Zap className="text-blue-600" size={32} />}
            title="Real-time CRUD"
            desc="Lightning-fast Create, Read, and Delete operations powered by MongoDB."
          />
          <FeatureCard 
            icon={<BarChart3 className="text-blue-600" size={32} />}
            title="Scalable Architecture"
            desc="Clean MVC pattern designed to handle high-traffic production environments."
          />
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{desc}</p>
  </div>
);

export default Home;