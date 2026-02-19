const skillCategories = [
  {
    title: "Frontend & Modern Web",
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5/CSS3",
      "Material UI",
      "Redux",
      "Zustand",
      "Context API",
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "Java Spring Boot",
      "Spring MVC",
      "RESTful APIs",
      "Microservices",
      "JWT Auth",
      "Session Management",
    ],
  },
  {
    title: "Databases & Cloud",
    skills: [
      "MongoDB Atlas",
      "MySQL",
      "PostgreSQL",
      "Oracle 11g",
      "SQL Server",
      "Firebase",
      "Spring Data JPA",
    ],
  },
  {
    title: "DevOps & Infrastructure",
    skills: [
      "Docker",
      "CI/CD Pipelines",
      "AWS/Azure/GCP",
      "Git/GitHub",
      "Vercel",
      "Render",
      "SonarQube",
      "Automated Testing",
    ],
  },
  {
    title: "Arquitectura & Metodologias",
    skills: [
      "Hexagonal Architecture",
      "Clean Architecture",
      "SOLID Principles",
      "Design Patterns",
      "Agile/Scrum",
      "Modular Design",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Skills <span className="text-[#0da6f2]">Tecnicas</span>
          </h2>
          <div className="w-16 h-1 bg-[#0da6f2] mx-auto rounded-full" />
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-lg bg-[#111] border border-[#1a1a1a] hover:border-[#0da6f2]/20 transition-all duration-300"
            >
              <h3 className="text-[#0da6f2] font-semibold text-sm mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs text-[#ccc] border border-[#222] rounded-full px-3 py-1 bg-[#0a0a0a] hover:border-[#0da6f2]/40 hover:text-white transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-12 p-6 rounded-lg bg-[#111] border border-[#1a1a1a]">
          <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <svg width="18" height="18" fill="none" stroke="#0da6f2" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
            </svg>
            Certificaciones y Cursos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                name: "Node.js, Express, MongoDB & More: The Complete Bootcamp",
                year: "2023 - 2024",
              },
              {
                name: "Microservicios con Spring Cloud y Angular",
                year: "2020",
              },
              { name: "Profesor Instructor - Universidad de Oriente", year: "2003 - 2008" },
              { name: "Oracle 11G - ONAT Habana", year: "2009" },
              {
                name: "Diseno de BD Relacionales - Universidad de Oriente",
                year: "2006",
              },
            ].map((cert) => (
              <div key={cert.name} className="flex justify-between items-start gap-2">
                <p className="text-[#ccc] text-xs">{cert.name}</p>
                <span className="text-[#555] text-[10px] whitespace-nowrap">
                  {cert.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
