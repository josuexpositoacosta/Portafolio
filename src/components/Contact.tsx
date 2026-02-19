"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:josue@example.com?subject=Contacto desde Portafolio - ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.name} (${formData.email})`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trabajemos <span className="text-[#0da6f2]">Juntos</span>
          </h2>
          <div className="w-16 h-1 bg-[#0da6f2] mx-auto rounded-full mb-4" />
          <p className="text-[#888] text-sm max-w-lg mx-auto">
            Estoy disponible para nuevos proyectos y oportunidades. No dudes en
            contactarme.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="p-6 rounded-lg bg-[#111]/80 backdrop-blur-sm border border-[#1a1a1a] space-y-4"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-xs text-[#888] mb-1.5"
              >
                Nombre
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-lg bg-[#0a0a0a] border border-[#222] text-white text-sm focus:border-[#0da6f2]/50 focus:outline-none transition-colors"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs text-[#888] mb-1.5"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-lg bg-[#0a0a0a] border border-[#222] text-white text-sm focus:border-[#0da6f2]/50 focus:outline-none transition-colors"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs text-[#888] mb-1.5"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-lg bg-[#0a0a0a] border border-[#222] text-white text-sm focus:border-[#0da6f2]/50 focus:outline-none transition-colors resize-none"
                placeholder="Cuentame sobre tu proyecto..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#0da6f2] text-white font-medium text-sm hover:bg-[#0b95d9] transition-all duration-200 shadow-[0_0_20px_rgba(13,166,242,0.2)]"
            >
              {submitted ? "Mensaje Enviado" : "Enviar Mensaje"}
            </button>
          </form>

          {/* Contact info */}
          <div className="flex flex-col justify-center gap-6">
            <div className="p-4 rounded-lg bg-[#111] border border-[#1a1a1a]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0da6f2]/10 flex items-center justify-center">
                  <svg width="18" height="18" fill="none" stroke="#0da6f2" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Email</p>
                  <p className="text-[#888] text-xs">josue@example.com</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#111] border border-[#1a1a1a]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0da6f2]/10 flex items-center justify-center">
                  <svg width="18" height="18" fill="currentColor" className="text-[#0da6f2]" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">GitHub</p>
                  <p className="text-[#888] text-xs">github.com/josue-exposito</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#111] border border-[#1a1a1a]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0da6f2]/10 flex items-center justify-center">
                  <svg width="18" height="18" fill="currentColor" className="text-[#0da6f2]" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">LinkedIn</p>
                  <p className="text-[#888] text-xs">linkedin.com/in/josue-exposito</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
