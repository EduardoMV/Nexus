"use client";

import { useState, useCallback } from "react";
import {
  calcularHonorariosDesdeHonorario,
  calcularHonorariosDesdeNeto,
  formatMXN,
  formatPercent,
  IVA_RATE,
  ISR_RETENTION_RATE,
  IVA_RETENTION_RATE,
} from "@/lib/calculators";
import { Receipt, Info } from "lucide-react";

type Mode = "bruto" | "neto";

export default function HonorariosCalculator() {
  const [mode, setMode] = useState<Mode>("bruto");
  const [input, setInput] = useState("");
  const [showInfo, setShowInfo] = useState(false);

  const numericInput = parseFloat(input.replace(/,/g, "")) || 0;

  const result =
    numericInput > 0
      ? mode === "bruto"
        ? calcularHonorariosDesdeHonorario(numericInput)
        : calcularHonorariosDesdeNeto(numericInput)
      : null;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/[^0-9.]/g, "");
      setInput(raw);
    },
    []
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-navy-800 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Receipt size={18} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg leading-tight">
                Honorarios: Neto vs Bruto
              </h3>
              <p className="text-blue-200 text-xs mt-0.5">
                Retenciones personas morales
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="w-8 h-8 bg-white/15 hover:bg-white/25 rounded-full flex items-center justify-center transition-colors"
            title="¿Cómo se calcula?"
          >
            <Info size={14} className="text-white" />
          </button>
        </div>

        {/* Info panel */}
        {showInfo && (
          <div className="mt-4 bg-white/10 rounded-xl p-3 text-xs text-blue-100 leading-relaxed space-y-1">
            <p>
              <strong className="text-white">ISR retención:</strong>{" "}
              {formatPercent(ISR_RETENTION_RATE)} sobre el honorario (Art. 106
              LISR)
            </p>
            <p>
              <strong className="text-white">IVA retención:</strong>{" "}
              {formatPercent(IVA_RETENTION_RATE)} (2/3 del IVA, Art. 1-A LIVA)
            </p>
            <p className="text-blue-200 text-[11px] mt-1">
              * Aplica cuando el cliente es persona moral.
            </p>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1 gap-5">
        {/* Mode Toggle */}
        <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
          <button
            onClick={() => { setMode("bruto"); setInput(""); }}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              mode === "bruto"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Desde honorario
          </button>
          <button
            onClick={() => { setMode("neto"); setInput(""); }}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              mode === "neto"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Desde neto a recibir
          </button>
        </div>

        {/* Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {mode === "bruto"
              ? "Honorario (antes de IVA)"
              : "Neto que deseas recibir"}
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
              $
            </span>
            <input
              type="text"
              inputMode="decimal"
              placeholder="0.00"
              value={input}
              onChange={handleChange}
              className="input-field pl-8 text-right text-lg font-semibold"
            />
          </div>
        </div>

        {/* Results */}
        <div className="bg-slate-50 rounded-xl p-4 space-y-1.5 min-h-[200px]">
          {result ? (
            <>
              <div className="result-row">
                <span className="text-slate-500 text-sm">Honorario</span>
                <span className="font-semibold text-slate-800">
                  {formatMXN(result.honorario)}
                </span>
              </div>
              <div className="result-row">
                <span className="text-slate-500 text-sm">
                  + IVA ({formatPercent(IVA_RATE)})
                </span>
                <span className="font-medium text-slate-700">
                  {formatMXN(result.iva)}
                </span>
              </div>
              <div className="result-row">
                <span className="text-slate-600 text-sm font-medium">
                  Subtotal factura
                </span>
                <span className="font-semibold text-slate-800">
                  {formatMXN(result.subtotal)}
                </span>
              </div>

              <div className="pt-2 mt-2 border-t border-dashed border-slate-200 space-y-1.5">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">
                  Retenciones del cliente
                </p>
                <div className="result-row">
                  <span className="text-red-500 text-sm">
                    − ISR ({formatPercent(ISR_RETENTION_RATE)})
                  </span>
                  <span className="font-medium text-red-500">
                    {formatMXN(result.isrRetencion)}
                  </span>
                </div>
                <div className="result-row">
                  <span className="text-red-500 text-sm">
                    − IVA ret. ({formatPercent(IVA_RETENTION_RATE)})
                  </span>
                  <span className="font-medium text-red-500">
                    {formatMXN(result.ivaRetencion)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 mt-2 border-t-2 border-blue-200">
                <span className="font-bold text-slate-800">Neto a cobrar</span>
                <span className="font-bold text-xl text-blue-700">
                  {formatMXN(result.netoCobrar)}
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400 text-sm py-6">
              Ingresa un monto para calcular
            </div>
          )}
        </div>

        {/* CTA discreto */}
        <p className="text-center text-xs text-slate-400 leading-relaxed">
          ¿Dudas con tus números?{" "}
          <a
            href="#contacto"
            className="text-blue-500 hover:underline font-medium"
          >
            Deja que los expertos te asesoren
          </a>
        </p>
      </div>
    </div>
  );
}
