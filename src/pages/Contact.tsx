import { useState, type FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "AsadShabbir@gmail.com",
    href: "mailto:AsadShabbir@gmail.com",
    color: "from-primary/10 to-primary/5",
    iconColor: "text-primary",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "0305-7773073",
    href: "tel:03057773073",
    color: "from-secondary/20 to-secondary/10",
    iconColor: "text-secondary-dark",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Address",
    value: "Multan, Pakistan",
    href: null,
    color: "from-accent/15 to-accent/5",
    iconColor: "text-accent",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    else if (formData.name.trim().length < 2) newErrors.name = "Name must be at least 2 characters";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email address";

    if (!formData.subject.trim()) newErrors.subject = "Subject is required";

    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
      }, 1500);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* ===== HERO ===== */}
      <section className="relative pt-32 md:pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-bg to-secondary/10" />
        <div className="absolute top-20 right-0 w-80 h-80 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(95,75,139,0.07) 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge badge-primary mb-5 animate-fade-in-down">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-5 text-text-dark animate-fade-in-up delay-100">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <div className="section-divider mb-5" />
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed animate-fade-in-up delay-200">
            Have a project in mind? We'd love to hear from you. Send us a
            message and our team will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* ===== CONTACT CARDS ===== */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {contactInfo.map((info, idx) => (
              <div
                key={info.label}
                className={`card-hover p-6 rounded-2xl bg-gradient-to-br ${info.color} border border-gray-100 text-center`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center ${info.iconColor} mx-auto mb-3`}>
                  {info.icon}
                </div>
                <p className="text-xs font-semibold text-text-light uppercase tracking-wider mb-1">
                  {info.label}
                </p>
                {info.href ? (
                  <a
                    href={info.href}
                    className="text-text-dark font-medium text-sm hover:text-primary transition-colors"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-text-dark font-medium text-sm">{info.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <section className="py-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-5">
              {/* Business Hours */}
              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-text-dark">Business Hours</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    { day: "Monday - Friday", time: "9:00 AM - 6:00 PM", active: true },
                    { day: "Saturday", time: "10:00 AM - 4:00 PM", active: true },
                    { day: "Sunday", time: "Closed", active: false },
                  ].map((item) => (
                    <li key={item.day} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                      <span className="text-text-muted text-sm">{item.day}</span>
                      <span className={`text-sm font-medium px-2 py-0.5 rounded-lg ${item.active ? "text-primary bg-primary/8" : "text-text-light bg-gray-50"}`}>
                        {item.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why Choose Us */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/15 rounded-full blur-2xl" />
                <div className="relative">
                  <h3 className="font-bold text-lg mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3">
                    {[
                      "24-hour response guarantee",
                      "Expert team of 50+ professionals",
                      "10+ years of industry experience",
                      "99% client satisfaction rate",
                      "Cutting-edge technology stack",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                        <div className="w-5 h-5 rounded-full bg-secondary/30 flex items-center justify-center shrink-0">
                          <svg className="w-3 h-3 text-secondary" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="p-7 md:p-9 rounded-2xl bg-white border border-gray-100 shadow-sm">
                {submitted ? (
                  <div className="text-center py-14">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-secondary/30 to-secondary/10 border-2 border-secondary/30 flex items-center justify-center mb-5 animate-scale-in">
                      <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-text-dark mb-2">
                      Message Sent! 🎉
                    </h3>
                    <p className="text-text-muted text-sm mb-8 max-w-sm mx-auto leading-relaxed">
                      Thank you for reaching out! Our team will review your
                      message and respond within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-primary px-7 py-3 rounded-xl font-semibold text-sm"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="flex items-center gap-3 mb-7">
                      <div className="w-1 h-6 bg-gradient-to-b from-primary to-secondary rounded-full" />
                      <h3 className="font-bold text-text-dark text-xl">
                        Send us a Message
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className={`input-field ${errors.name ? "error" : ""}`}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <p className="text-accent text-xs mt-1.5 flex items-center gap-1">
                            <span>⚠</span> {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          className={`input-field ${errors.email ? "error" : ""}`}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <p className="text-accent text-xs mt-1.5 flex items-center gap-1">
                            <span>⚠</span> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="mb-5">
                      <label htmlFor="subject" className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                        Subject *
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => handleChange("subject", e.target.value)}
                        className={`input-field ${errors.subject ? "error" : ""}`}
                        placeholder="Project Inquiry"
                      />
                      {errors.subject && (
                        <p className="text-accent text-xs mt-1.5 flex items-center gap-1">
                          <span>⚠</span> {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="mb-7">
                      <label htmlFor="message" className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        className={`input-field resize-none ${errors.message ? "error" : ""}`}
                        placeholder="Tell us about your project..."
                      />
                      {errors.message && (
                        <p className="text-accent text-xs mt-1.5 flex items-center gap-1">
                          <span>⚠</span> {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}