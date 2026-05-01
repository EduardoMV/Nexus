import { Linkedin, Mail } from "lucide-react";

const TEAM = [
  {
    initials: "JL",
    name: "C.P. Jose Luis",
    role: "Director de Contabilidad & Finanzas",
    bg: "from-emerald-400 to-teal-600",
    expertise: "CFF · IMSS · Planeación Fiscal",
    bio: "Contador Público Certificado con más de 12 años de experiencia en planeación fiscal corporativa, auditorías y reestructuras financieras para empresas en distintos sectores. Especialista en optimización fiscal ante el SAT.",
    areas: ["Planeación fiscal", "Auditorías", "Finanzas corporativas"],
  },
  {
    initials: "LC",
    name: "Lic. Lucy",
    role: "Directora Legal & Corporativa",
    bg: "from-blue-500 to-navy-700",
    expertise: "Derecho Fiscal · Corporativo · Mercantil",
    bio: "Abogada corporativa con especialidad en derecho fiscal y mercantil. Amplia experiencia en defensa ante el SAT y Tribunal de Justicia Administrativa, constitución de empresas y contratos comerciales de alto impacto.",
    areas: ["Derecho corporativo", "Defensa fiscal", "Contratos"],
  },
  {
    initials: "EU",
    name: "Ing. Eduardo Ulises",
    role: "Director de Tecnología & Sistemas",
    bg: "from-purple-500 to-indigo-700",
    expertise: "IA · Software · Cloud Architecture",
    bio: "Ingeniero en Sistemas con maestría en Inteligencia Artificial. Especialista en arquitectura de software, implementación de agentes LLM, bases de datos vectoriales y automatización de procesos empresariales con tecnologías de vanguardia.",
    areas: ["Inteligencia Artificial", "Desarrollo de software", "Automatización"],
  },
];

export default function TeamSection() {
  return (
    <section id="equipo" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-badge">Quiénes Somos</span>
          <h2 className="section-title mb-4">
            Tres expertos. Un objetivo:{" "}
            <span className="text-blue-600">tu crecimiento</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Lo que nos distingue no es solo la experiencia individual de cada
            experto, sino la{" "}
            <strong className="text-slate-700">sinergia</strong> que creamos al
            trabajar juntos. En Nexus, las decisiones fiscales, legales y
            tecnológicas se toman de forma integrada, eliminando fricciones y
            maximizando resultados.
          </p>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Avatar section */}
              <div className={`bg-gradient-to-br ${member.bg} p-8 flex flex-col items-center`}>
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 ring-4 ring-white/30">
                  <span className="text-2xl font-bold text-white">
                    {member.initials}
                  </span>
                </div>
                <h3 className="text-white font-bold text-center leading-snug">
                  {member.name}
                </h3>
                <p className="text-white/75 text-sm mt-1 text-center">
                  {member.role}
                </p>
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="inline-flex items-center bg-slate-100 rounded-full px-3 py-1 text-xs text-slate-600 font-medium mb-4">
                  {member.expertise}
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {member.bio}
                </p>

                {/* Area tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {member.areas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                {/* Contact links */}
                <div className="flex gap-3 pt-4 border-t border-slate-100">
                  <a
                    href="#contacto"
                    className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 text-sm transition-colors"
                  >
                    <Mail size={15} />
                    Contactar
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 text-sm transition-colors"
                  >
                    <Linkedin size={15} />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Value prop */}
        <div className="mt-16 bg-gradient-to-br from-navy-900 to-navy-700 rounded-3xl p-10 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            El poder de la integración
          </h3>
          <p className="text-blue-200/80 max-w-2xl mx-auto leading-relaxed mb-6">
            Una empresa no puede crecer de forma sostenida sin que sus finanzas,
            su marco legal y su tecnología avancen alineados. En Nexus, los tres
            pilares trabajan en conjunto desde el primer día.
          </p>
          <a href="#contacto" className="btn-primary">
            Empieza hoy con una consulta gratuita
          </a>
        </div>
      </div>
    </section>
  );
}
