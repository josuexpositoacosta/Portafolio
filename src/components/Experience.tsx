const experiences = [
  {
    title: "Ouropouche y Sistema de Conferencias",
    role: "Desarrollador Full Stack",
    period: "2022 - Presente",
    description:
      "Desarrollo completo end-to-end de plataforma web. Integraciones DevOps, contenedores Docker, pipelines CI/CD, y migracion de aplicaciones Angular.",
    tech: ["Spring Boot", "Angular", "Docker", "GitHub Actions", "CI/CD"],
    highlight: "Arquitectura Hexagonal",
  },
  {
    title: "Proyecto Integral de Gestion Museologica",
    role: "Desarrollador Full Stack",
    period: "2021",
    description:
      "Transformacion digital completa del ecosistema museistico con sistema centralizado escalable. Frontend con Angular.js y Tailwind CSS, backend con Node.js y Express.",
    tech: ["MongoDB", "React", "Node.js", "Express", "JWT", "Tailwind CSS"],
    highlight: "Transformacion Digital",
  },
  {
    title: "Sistema de Control - SIUM Santiago de Cuba",
    role: "Desarrollador Full Stack",
    period: "2019 - 2021",
    description:
      "Software critico para sistema de mando unificado con visualizacion en tiempo real. Sistema de alta disponibilidad para gestion de emergencias.",
    tech: ["MySQL", "Spring MVC", "Hibernate", "JPA", "AngularJS"],
    highlight: "Alta Disponibilidad",
  },
  {
    title: "Soluciones Digitales de Salud Publica",
    role: "Desarrollador Full Stack",
    period: "2019 - 2021",
    description:
      "Plataforma REICOS y Sistema PCRCalc. Reduccion del 40% en tiempos de procesamiento medico.",
    tech: ["React", "MySQL", "Java Spring MVC", "JavaScript"],
    highlight: "-40% Tiempo Procesamiento",
  },
  {
    title: "Plataformas de Gestion Gubernamental - ONAT",
    role: "Desarrollador Full Stack",
    period: "2009 - 2019",
    description:
      "Arquitectura de data warehouse para analisis predictivo. Modernizacion completa de procesos administrativos gubernamentales.",
    tech: ["Oracle 11g", "SQL", "TypeScript", "AngularJS", "Java Spring MVC"],
    highlight: "10 Anos de Impacto",
  },
  {
    title: "Sistemas Legacy Pioneros",
    role: "Desarrollador Full Stack",
    period: "2001 - 2008",
    description:
      "Gestion Academica, Sistema Juridico CONJURI, y Sistema Comercial Automatizado. Desarrollo pionero con C/C++, Java y SQL.",
    tech: ["C", "C++", "Java", "SQL Server", "Crystal Reports"],
    highlight: "Inicios",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Experiencia <span className="text-[#0da6f2]">Profesional</span>
          </h2>
          <div className="w-16 h-1 bg-[#0da6f2] mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#0da6f2]/50 via-[#0da6f2]/20 to-transparent" />

          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline node */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#0da6f2] -translate-x-1/2 mt-6 shadow-[0_0_10px_rgba(13,166,242,0.5)] z-10" />

              {/* Card */}
              <div
                className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                }`}
              >
                <div className="p-6 rounded-lg bg-[#111] border border-[#1a1a1a] hover:border-[#0da6f2]/20 transition-all duration-300">
                  {/* Period badge */}
                  <span className="inline-block text-xs text-[#0da6f2] font-medium mb-2">
                    {exp.period}
                  </span>

                  {/* Highlight tag */}
                  <div className="mb-3">
                    <span className="text-[10px] uppercase tracking-widest text-[#0da6f2]/70 bg-[#0da6f2]/10 px-2 py-0.5 rounded">
                      {exp.highlight}
                    </span>
                  </div>

                  <h3 className="text-white font-semibold text-base mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-[#0da6f2]/60 text-xs mb-3">{exp.role}</p>
                  <p className="text-[#888] text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] text-[#888] border border-[#222] rounded px-2 py-0.5 bg-[#0a0a0a]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-[calc(50%-2rem)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
