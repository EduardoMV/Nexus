import { TrendingUp, Scale, Cpu, CheckCircle2 } from "lucide-react";

const SERVICES = [
  {
    icon: TrendingUp,
    accent: "emerald",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    topBar: "bg-gradient-to-r from-emerald-400 to-emerald-600",
    badge: "Contabilidad & Finanzas",
    title: "Control financiero que impulsa decisiones",
    description:
      "Gestión contable precisa y estrategias fiscales que minimizan cargas impositivas y maximizan la rentabilidad de tu empresa.",
    features: [
      "Contabilidad empresarial y reportes financieros",
      "Planeación fiscal preventiva",
      "Declaraciones fiscales (ISR, IVA, IMSS)",
      "Auditorías internas y externas",
      "Flujo de caja y presupuestación",
      "Reestructura financiera corporativa",
    ],
  },
  {
    icon: Scale,
    accent: "blue",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    topBar: "bg-gradient-to-r from-blue-500 to-navy-700",
    badge: "Legal & Corporativo",
    title: "Seguridad jurídica en cada operación",
    description:
      "Protección legal integral para tu empresa: desde la constitución hasta la defensa ante autoridades fiscales y resolución de conflictos.",
    features: [
      "Constitución y estructuración de empresas",
      "Contratos comerciales y laborales",
      "Defensa fiscal ante el SAT y TJA",
      "Derecho corporativo y M&A",
      "Protección de propiedad intelectual",
      "Litigio y resolución de controversias",
    ],
  },
  {
    icon: Cpu,
    accent: "purple",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    topBar: "bg-gradient-to-r from-purple-500 to-indigo-700",
    badge: "Tecnología & Sistemas",
    title: "Innovación tecnológica para tu negocio",
    description:
      "Transformación digital con inteligencia artificial, automatización y software a medida que optimizan tus procesos y escalan tu empresa.",
    features: [
      "Desarrollo de software y aplicaciones web",
      "Implementación de agentes de IA y RAG",
      "Bases de datos vectoriales y analítica",
      "Automatización de procesos (RPA)",
      "Integración de sistemas ERP/CRM",
      "Arquitectura de infraestructura cloud",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-badge">Nuestros Servicios</span>
          <h2 className="section-title mb-4">
            Todo lo que tu empresa necesita,{" "}
            <br className="hidden sm:block" />
            <span className="text-blue-600">en un solo lugar</span>
          </h2>
          <p className="section-subtitle mx-auto">
            La ventaja competitiva de Nexus es la integración. Cuando contabilidad,
            derecho y tecnología trabajan juntos, las decisiones son más rápidas,
            más seguras y más rentables.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.badge}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Top accent bar */}
              <div className={`h-1.5 ${service.topBar}`} />

              <div className="p-8 flex flex-col flex-1">
                {/* Icon + badge */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-12 h-12 ${service.iconBg} rounded-xl flex items-center justify-center`}
                  >
                    <service.icon size={22} className={service.iconColor} />
                  </div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                    {service.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-navy-900 mb-3 leading-snug">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2.5 flex-1">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={16}
                        className="text-emerald-500 flex-shrink-0 mt-0.5"
                      />
                      <span className="text-slate-600 text-sm">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <a
                    href="#contacto"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-sm gap-1.5 group"
                  >
                    Solicitar información
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <p className="text-slate-500 mb-4">
            ¿No estás seguro qué servicio necesitas?
          </p>
          <a
            href="#contacto"
            className="btn-primary"
          >
            Habla con un experto hoy
          </a>
        </div>
      </div>
    </section>
  );
}
