import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const heroImages = [
  "https://images.pexels.com/photos/28494632/pexels-photo-28494632.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/30547616/pexels-photo-30547616.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/30547606/pexels-photo-30547606.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/30547567/pexels-photo-30547567.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/8297442/pexels-photo-8297442.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
];

const features = [
  {
    icon: "⚙️",
    title: "Business Automation",
    description:
      "Streamline your operations with intelligent automation that reduces manual effort, minimizes errors, and accelerates processes across your organization.",
    color: "from-primary/10 to-secondary/10",
    border: "border-primary/20",
  },
  {
    icon: "📊",
    title: "Data Intelligence",
    description:
      "Transform raw data into actionable insights with advanced analytics. Make data-driven decisions that propel your business forward with confidence.",
    color: "from-secondary/10 to-accent/10",
    border: "border-secondary/30",
  },
  {
    icon: "🚀",
    title: "Digital Innovation",
    description:
      "Embrace the future with cutting-edge digital solutions. From cloud migration to custom software, we help you stay ahead of the technology curve.",
    color: "from-accent/10 to-primary/10",
    border: "border-accent/20",
  },
];

const services = [
  { title: "Intelligent Automation", desc: "Automate complex workflows with smart technology.", icon: "⚙️" },
  { title: "Data Analytics", desc: "Unlock valuable insights from your data.", icon: "📊" },
  { title: "Cloud Solutions", desc: "Scale your infrastructure with secure cloud deployments.", icon: "☁️" },
  { title: "Software Development", desc: "Custom software tailored to your unique needs.", icon: "💻" },
  { title: "Digital Transformation", desc: "Modernize operations with digital strategies.", icon: "🚀" },
  { title: "Smart Business Solutions", desc: "End-to-end solutions for the modern enterprise.", icon: "🏢" },
];

const stats = [
  { value: "150+", label: "Projects", icon: "🏆" },
  { value: "80+", label: "Clients", icon: "🤝" },
  { value: "99%", label: "Satisfaction", icon: "⭐" },
  { value: "24/7", label: "Support", icon: "💬" },
];

const testimonials = [
  {
    name: "Ahmad Raza",
    role: "CEO, TechStart Pakistan",
    text: "ASADIX Technologies transformed our entire digital infrastructure. The results exceeded our expectations dramatically.",
    avatar: "AR",
    rating: 5,
  },
  {
    name: "Fatima Malik",
    role: "CTO, InnovatePK",
    text: "Their automation solutions saved us 60% of operational time. Truly world-class technology expertise.",
    avatar: "FM",
    rating: 5,
  },
  {
    name: "Omar Sheikh",
    role: "Director, DataVision",
    text: "The data analytics platform they built gives us insights we never had before. Game-changing work.",
    avatar: "OS",
    rating: 5,
  },
];

export default function Home() {
  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % heroImages.length);
        setFade(true);
      }, 600);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-bg text-text-dark overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Slider */}
        <div className="absolute inset-0">
          {heroImages.map((img, index) => (
            <div
              key={index}
              className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
              style={{ opacity: index === currentImage ? (fade ? 1 : 0) : 0 }}
            >
              <img
                src={img}
                alt={`Hero ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {/* Layered overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-transparent to-transparent" />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-secondary/40 animate-float"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${4 + i * 0.5}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/25 mb-8 animate-fade-in-down">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-white text-sm font-medium tracking-wide">
              Next-Gen Technology Solutions
            </span>
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.5s" }} />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-white animate-fade-in-up delay-100">
            Empowering Businesses
            <br />
            <span className="bg-gradient-to-r from-secondary via-white to-accent bg-clip-text text-transparent">
              Through Smart Technology
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-white/75 mb-10 leading-relaxed animate-fade-in-up delay-200">
            We deliver innovative digital solutions that help organizations
            streamline operations, improve efficiency, and accelerate growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <Link
              to="/products"
              className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Explore Services
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-secondary text-text-dark font-semibold rounded-xl hover:bg-secondary-dark transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/30"
            >
              Contact Us
            </Link>
          </div>

          {/* Slider Indicators */}
          <div className="mt-14 flex items-center justify-center gap-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setFade(false);
                  setTimeout(() => { setCurrentImage(index); setFade(true); }, 600);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === currentImage ? "w-10 bg-secondary" : "w-2.5 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Stats Row */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fade-in-up delay-400">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center glass rounded-2xl p-4 border border-white/15">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-secondary">
                  {stat.value}
                </div>
                <div className="text-xs text-white/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="relative py-24 md:py-32 bg-white overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="badge badge-primary mb-4">What We Offer</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-text-dark">
              Core{" "}
              <span className="gradient-text">Capabilities</span>
            </h2>
            <div className="section-divider mt-4 mb-6" />
            <p className="text-text-muted max-w-2xl mx-auto leading-relaxed">
              Our comprehensive suite of technology solutions is designed to
              address every aspect of your digital transformation journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, idx) => (
              <div
                key={feature.title}
                className={`card-hover group relative p-8 rounded-2xl bg-gradient-to-br ${feature.color} border ${feature.border} backdrop-blur-sm overflow-hidden`}
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                {/* Card glow */}
                <div className="absolute inset-0 bg-white/60 rounded-2xl" />
                <div className="relative">
                  <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-text-dark mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn more
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="relative py-24 md:py-32 bg-bg overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="badge badge-secondary mb-4">Our Expertise</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-text-dark">
              Technology{" "}
              <span className="gradient-text">Services</span>
            </h2>
            <div className="section-divider mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, idx) => (
              <div
                key={service.title}
                className="group flex items-start gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:border-secondary/50 hover:shadow-xl hover:shadow-primary/8 transition-all duration-400 hover:-translate-y-1"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-text-dark mb-1.5 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="relative py-24 md:py-32 bg-white overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge badge-primary mb-4">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-16 text-text-dark">
            What Our{" "}
            <span className="gradient-text">Clients Say</span>
          </h2>

          <div className="relative min-h-[200px]">
            {testimonials.map((t, idx) => (
              <div
                key={t.name}
                className={`absolute inset-0 transition-all duration-700 ${
                  idx === activeTestimonial
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <div className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/10 border border-primary/10">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-5">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-text-dark text-lg leading-relaxed mb-6 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold text-sm">
                      {t.avatar}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-text-dark">{t.name}</p>
                      <p className="text-sm text-text-muted">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-56 sm:mt-48">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeTestimonial ? "w-8 bg-primary" : "w-2 bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="relative py-24 md:py-32 bg-bg overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-12 md:p-20 rounded-3xl bg-gradient-to-br from-primary via-primary to-primary-dark overflow-hidden shadow-2xl shadow-primary/30">
            {/* Decorations */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/15 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/15 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-2xl" />

            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />

            <div className="relative text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-white/90 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                Ready to Get Started?
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white">
                Transform Your Business
                <br />
                <span className="text-secondary">Today</span>
              </h2>
              <p className="text-white/75 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
                Let's discuss how ASADIX Technologies can help you achieve your
                digital transformation goals.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="group w-full sm:w-auto px-8 py-4 bg-secondary text-text-dark font-bold rounded-xl hover:bg-secondary-dark transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/30 flex items-center justify-center gap-2"
                >
                  Get in Touch
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  to="/about"
                  className="w-full sm:w-auto px-8 py-4 border-2 border-white/25 text-white font-semibold rounded-xl hover:border-white/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}