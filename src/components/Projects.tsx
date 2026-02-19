const projects = [
  {
    title: "Ouropouche & Sistema de Conferencias",
    highlight: "Arquitectura Hexagonal | Ports & Adapters",
    description:
      "Arquitectura Hexagonal con Spring Boot, dominios desacoplados mediante interfaces claras (ports) y adaptadores especificos. Pipeline CI/CD con GitHub Actions, contenedorizacion Docker, y despliegue cloud.",
    features: [
      "Capa de dominio puro independiente de frameworks",
      "Adaptadores REST con Spring MVC + Angular",
      "Pipeline CI/CD automatizado con SonarQube",
      "GitFlow con feature toggles y blue-green deployments",
    ],
    tech: [
      "Spring Boot",
      "Angular",
      "Docker",
      "GitHub Actions",
      "JPA",
      "Hibernate",
    ],
  },
  {
    title: "Plataforma de Gestion Museologica",
    highlight: "Transformacion Digital Completa",
    description:
      "Plataforma web integral para digitalizacion de procesos museisticos. Frontend con componentes reutilizables, backend con APIs REST optimizadas, y sistema de autenticacion JWT multicapa.",
    features: [
      "Frontend responsivo con Angular.js y Tailwind CSS",
      "APIs REST escalables con Node.js y Express",
      "Autenticacion JWT con control de sesiones",
      "MongoDB Atlas con integridad referencial",
    ],
    tech: ["MongoDB", "React", "Node.js", "Express", "JWT", "Tailwind CSS"],
  },
  {
    title: "SIUM - Sistema de Control",
    highlight: "Alta Disponibilidad | Tiempo Real",
    description:
      "Software critico para sistema de mando unificado de Santiago de Cuba con visualizacion en tiempo real y gestion de emergencias.",
    features: [
      "Visualizacion de datos en tiempo real",
      "Sistema de alta disponibilidad",
      "Gestion integral de emergencias",
      "Integracion con multiples fuentes de datos",
    ],
    tech: ["MySQL", "Spring MVC", "Hibernate", "JPA", "AngularJS", "Bootstrap"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Proyectos <span className="text-[#0da6f2]">Destacados</span>
          </h2>
          <div className="w-16 h-1 bg-[#0da6f2] mx-auto rounded-full" />
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group p-6 rounded-lg bg-[#111] border border-[#1a1a1a] hover:border-[#0da6f2]/30 transition-all duration-300 flex flex-col"
            >
              {/* Highlight badge */}
              <span className="inline-block w-fit text-[10px] uppercase tracking-widest text-[#0da6f2] bg-[#0da6f2]/10 px-3 py-1 rounded mb-4 font-medium">
                {project.highlight}
              </span>

              <h3 className="text-white font-bold text-lg mb-3">
                {project.title}
              </h3>

              <p className="text-[#888] text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6 flex-1">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="text-[#777] text-xs flex items-start gap-2"
                  >
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="#0da6f2"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      className="flex-shrink-0 mt-0.5"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1a1a1a]">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] text-[#888] border border-[#222] rounded px-2 py-0.5 bg-[#0a0a0a]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
