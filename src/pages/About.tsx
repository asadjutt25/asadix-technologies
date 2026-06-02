import aboutData from "../data/about.json";

export default function About() {
  const { company, stats, team, values } = aboutData;

  return (
    <div className="min-h-screen bg-bg">
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-32 md:pt-40 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-bg to-secondary/10" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(95,75,139,0.08) 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge badge-primary mb-5 animate-fade-in-down">
            About Us
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-6 text-text-dark animate-fade-in-up delay-100">
            About{" "}
            <span className="gradient-text">ASADIX Technologies</span>
          </h1>
          <div className="section-divider mb-6" />
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed animate-fade-in-up delay-200">
            {company.description}
          </p>
        </div>
      </section>

      {/* ===== MISSION & VISION ===== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mission */}
            <div className="card-hover group relative p-8 md:p-10 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/10 border border-primary/15 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-2xl" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-2xl mb-6 shadow-lg shadow-primary/25 group-hover:scale-110 transition-transform duration-300">
                  🎯
                </div>
                <h3 className="text-2xl font-bold text-text-dark mb-4">
                  Our Mission
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {company.mission}
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="card-hover group relative p-8 md:p-10 rounded-2xl bg-gradient-to-br from-secondary/10 to-accent/10 border border-secondary/25 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-secondary/10 rounded-full blur-2xl" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary-dark to-secondary flex items-center justify-center text-2xl mb-6 shadow-lg shadow-secondary/25 group-hover:scale-110 transition-transform duration-300">
                  🔭
                </div>
                <h3 className="text-2xl font-bold text-text-dark mb-4">
                  Our Vision
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {company.vision}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary-dark via-primary to-[#3d2f6e] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl glass border border-white/15 hover:bg-white/15 transition-all duration-300 group"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="text-3xl md:text-5xl font-bold text-secondary mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-white/65">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CORE VALUES ===== */}
      <section className="py-20 md:py-28 bg-bg relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="badge badge-secondary mb-4">Our Principles</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-text-dark">
              Core <span className="gradient-text">Values</span>
            </h2>
            <div className="section-divider mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <div
                key={value.title}
                className="card-hover group p-7 rounded-2xl bg-white border border-gray-100 shadow-sm text-center hover:border-primary/20 relative overflow-hidden"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">
                    {value.icon}
                  </div>
                  <h3 className="font-bold text-text-dark mb-2 group-hover:text-primary transition-colors text-lg">
                    {value.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="badge badge-primary mb-4">Our People</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-text-dark">
              Meet the <span className="gradient-text">Team</span>
            </h2>
            <div className="section-divider mt-4 mb-5" />
            <p className="text-text-muted mt-4 max-w-2xl mx-auto leading-relaxed">
              The brilliant minds behind ASADIX Technologies driving innovation
              and delivering excellence every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div
                key={member.name}
                className="card-hover group rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden hover:border-secondary/40"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/20">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-5 text-center">
                  <h3 className="font-bold text-text-dark text-lg mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-semibold mb-3">
                    {member.role}
                  </p>
                  <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-secondary mx-auto mb-3" />
                  <p className="text-text-muted text-xs leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden shadow-2xl shadow-primary/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/15 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/15 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Work With Us?
              </h2>
              <p className="text-white/75 mb-8 max-w-md mx-auto">
                Let's build something amazing together.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-text-dark font-bold rounded-xl hover:bg-secondary-dark transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                Get in Touch
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}