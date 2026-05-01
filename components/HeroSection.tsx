import { ArrowRight, TrendingUp, Scale, Cpu } from "lucide-react";

const FEATURE_CARDS = [
  {
    icon: TrendingUp,
    color: "text-emerald-400",
    bg: "bg-emerald-500/15",
    title: "Contabilidad & Finanzas",
    desc: "Planeación fiscal, auditorías y estrategias de optimización financiera.",
    offset: "lg:translate-x-8",
  },
  {
    icon: Scale,
    color: "text-blue-400",
    bg: "bg-blue-500/15",
    title: "Legal & Corporativo",
    desc: "Contratos, defensa ante el SAT y estructuras corporativas sólidas.",
    offset: "",
  },
  {
    icon: Cpu,
    color: "text-purple-400",
    bg: "bg-purple-500/15",
    title: "Tecnología & Sistemas",
    desc: "Software a medida, agentes de IA y automatización de procesos.",
    offset: "lg:translate-x-8",
  },
];

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0a1628 0%, #0f2440 50%, #1a3a5c 100%)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Glow orbs */}
      <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
              <span className="text-blue-300 text-sm font-medium tracking-wide">
                Asesoría Multidisciplinaria · México
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              Tu empresa necesita{" "}
              <span className="bg-gradient-to-r from-blue-400 to-gold-400 bg-clip-text text-transparent">
                expertos.
              </span>
              <br />
              Nosotros tenemos{" "}
              <span className="bg-gradient-to-r from-gold-400 to-blue-400 bg-clip-text text-transparent">
                tres.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-blue-100/70 leading-relaxed mb-8 max-w-xl">
              Integramos{" "}
              <span className="text-blue-300 font-medium">contabilidad</span>,{" "}
              <span className="text-blue-300 font-medium">
                derecho corporativo
              </span>{" "}
              y{" "}
              <span className="text-blue-300 font-medium">tecnología</span> en
              una sola consultoría. Sin silos, sin intermediarios: decisiones
              estratégicas respaldadas por tres expertos que trabajan en sinergia.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-xl shadow-gold-500/25 hover:shadow-gold-600/35 hover:-translate-y-0.5"
              >
                Agenda una asesoría
                <ArrowRight size={18} />
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
              >
                Ver servicios
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-10 pt-8 border-t border-white/10">
              {[
                { value: "50+", label: "Clientes activos" },
                { value: "10+", label: "Años de experiencia" },
                { value: "3", label: "Disciplinas integradas" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-blue-300/70 text-sm mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: feature cards */}
          <div className="hidden lg:flex flex-col gap-4">
            {FEATURE_CARDS.map((card) => (
              <div
                key={card.title}
                className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/8 hover:border-white/15 transition-all duration-300 ${card.offset}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 ${card.bg} rounded-xl flex items-center justify-center flex-shrink-0`}
                  >
                    <card.icon size={20} className={card.color} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">
                      {card.title}
                    </h3>
                    <p className="text-blue-200/60 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-white/30 text-xs">Descubre más</span>
        <svg
          className="w-5 h-5 text-white/30"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
