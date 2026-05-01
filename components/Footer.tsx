import {
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  TrendingUp,
  Scale,
  Cpu,
} from "lucide-react";

const SERVICES_LINKS = [
  { label: "Contabilidad & Finanzas", href: "#servicios" },
  { label: "Legal & Corporativo", href: "#servicios" },
  { label: "Tecnología & Sistemas", href: "#servicios" },
  { label: "Herramientas gratuitas", href: "#herramientas" },
];

const COMPANY_LINKS = [
  { label: "Quiénes somos", href: "#equipo" },
  { label: "Nuestro equipo", href: "#equipo" },
  { label: "Casos de éxito", href: "#" },
  { label: "Blog", href: "#" },
];

const LEGAL_LINKS = [
  { label: "Aviso de Privacidad", href: "#" },
  { label: "Términos y Condiciones", href: "#" },
  { label: "Política de Cookies", href: "#" },
];

const SOCIALS = [
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "Twitter/X", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
];

const PILLARS = [
  { icon: TrendingUp, label: "Contabilidad" },
  { icon: Scale, label: "Legal" },
  { icon: Cpu, label: "Tecnología" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/5">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#inicio" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-navy-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold">N</span>
              </div>
              <span className="text-white font-bold text-lg">
                Nexus{" "}
                <span className="text-white/50 font-normal">Consultoría</span>
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Firma de asesoría multidisciplinaria que integra contabilidad,
              derecho y tecnología para el crecimiento sostenido de tu empresa.
            </p>
            {/* Pillars */}
            <div className="flex gap-3">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.label}
                  title={pillar.label}
                  className="w-9 h-9 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors"
                >
                  <pillar.icon size={15} className="text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wide">
              Servicios
            </h4>
            <ul className="space-y-3">
              {SERVICES_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wide">
              Empresa
            </h4>
            <ul className="space-y-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto & Redes */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wide">
              Síguenos
            </h4>
            <div className="flex gap-3 mb-6">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 bg-white/5 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <social.icon size={16} className="text-slate-400 hover:text-white" />
                </a>
              ))}
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-slate-400 text-xs mb-3">
                ¿Listo para empezar?
              </p>
              <a
                href="#contacto"
                className="block w-full text-center py-2.5 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Agenda una asesoría
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Nexus Consultoría S.C. · Todos los
            derechos reservados.
          </p>
          <div className="flex gap-6">
            {LEGAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-500 hover:text-slate-300 text-xs transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
