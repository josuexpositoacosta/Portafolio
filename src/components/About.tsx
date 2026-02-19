const highlights = [
  {
    title: "Arquitectura Web Moderna",
    description:
      "Aplicaciones escalables, seguras y mantenibles con arquitectura limpia y patrones de diseno industry-proven.",
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
      </svg>
    ),
  },
  {
    title: "Full-Stack Expertise",
    description:
      "Ecosistema JavaScript/TypeScript para desarrollo full-stack, complementado con Java Spring Framework.",
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    title: "Gestion de Datos",
    description:
      "Estrategias robustas de persistencia e integracion con bases de datos relacionales y NoSQL.",
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 3.75c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
  },
  {
    title: "Calidad & Best Practices",
    description:
      "Metodologias agiles, pruebas automatizadas, CI/CD, principios de codigo limpio y refactoring.",
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sobre <span className="text-[#0da6f2]">Mi</span>
          </h2>
          <div className="w-16 h-1 bg-[#0da6f2] mx-auto rounded-full" />
        </div>

        {/* Bio */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-40 h-40 rounded-full border-2 border-[#0da6f2]/30 bg-[#111] flex items-center justify-center shadow-[0_0_40px_rgba(13,166,242,0.1)]">
              <span className="text-5xl font-bold text-[#0da6f2]">JE</span>
            </div>
          </div>

          <div className="flex-1 text-center lg:text-left">
            <p className="text-[#ccc] leading-relaxed text-base mb-6">
              Desarrollador Full Stack Senior con mas de 15 anos de experiencia
              en ingenieria de software, especializado en el diseno e
              implementacion de aplicaciones web empresariales de alto
              rendimiento. Experto en el desarrollo de soluciones end-to-end
              utilizando JavaScript/TypeScript como stack tecnologico principal,
              con dominio completo del ciclo de vida del desarrollo (SDLC).
            </p>
            <p className="text-[#888] leading-relaxed text-sm">
              Mas de una decada de trayectoria en proyectos empresariales para el
              sector corporativo, con foco en la digitalizacion de procesos
              operativos, sistemas de gestion de informacion y soluciones
              business-critical para organizaciones nacionales e internacionales.
            </p>
          </div>
        </div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group p-6 rounded-lg bg-[#111] border border-[#1a1a1a] hover:border-[#0da6f2]/30 transition-all duration-300"
            >
              <div className="text-[#0da6f2] mb-3">{item.icon}</div>
              <h3 className="text-white font-semibold text-sm mb-2">
                {item.title}
              </h3>
              <p className="text-[#888] text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-12 p-6 rounded-lg bg-[#111] border border-[#1a1a1a]">
          <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <svg width="18" height="18" fill="none" stroke="#0da6f2" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15v-3.75m0 0h-.008v.008H6.75V11.25z" />
            </svg>
            Educacion
          </h3>
          <div className="flex flex-col sm:flex-row gap-6">
            <div>
              <p className="text-[#ccc] text-sm font-medium">
                Licenciado en Ciencia de la Computacion
              </p>
              <p className="text-[#666] text-xs mt-1">
                Universidad de Oriente (UO) | Santiago de Cuba, Cuba | 2002 -
                2008
              </p>
            </div>
            <div>
              <p className="text-[#ccc] text-sm font-medium">
                Tecnico Medio en Informatica
              </p>
              <p className="text-[#666] text-xs mt-1">
                Politecnico Marina Grajales | Santiago de Cuba, Cuba | 1996 -
                1998
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
