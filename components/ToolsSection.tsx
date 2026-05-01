import IVACalculator from "@/components/IVACalculator";
import HonorariosCalculator from "@/components/HonorariosCalculator";
import { Zap } from "lucide-react";

export default function ToolsSection() {
  return (
    <section id="herramientas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-badge">
            <Zap size={13} className="text-blue-600" />
            Herramientas Gratuitas
          </span>
          <h2 className="section-title mb-4">
            Calcula al instante,{" "}
            <span className="text-blue-600">decide con confianza</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Usa nuestras calculadoras fiscales gratuitas. Diseñadas para
            profesionales y empresarios mexicanos que necesitan claridad en sus
            números.
          </p>
        </div>

        {/* Calculators grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <IVACalculator />
          <HonorariosCalculator />
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
          Las calculadoras utilizan las tasas vigentes de la LIVA y LISR para
          personas morales. Los resultados son orientativos; para una asesoría
          precisa, consulta a nuestros expertos.
        </p>
      </div>
    </section>
  );
}
