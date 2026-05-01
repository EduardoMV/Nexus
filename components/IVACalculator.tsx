"use client";

import { useState, useCallback } from "react";
import {
  calcularIVADesdeBase,
  calcularIVADesdeTotal,
  formatMXN,
  IVA_RATE,
} from "@/lib/calculators";
import { Calculator, ArrowRightLeft } from "lucide-react";

type Mode = "base" | "total";

export default function IVACalculator() {
  const [mode, setMode] = useState<Mode>("base");
  const [input, setInput] = useState("");

  const numericInput = parseFloat(input.replace(/,/g, "")) || 0;

  const result =
    numericInput > 0
      ? mode === "base"
        ? calcularIVADesdeBase(numericInput)
        : calcularIVADesdeTotal(numericInput)
      : null;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/[^0-9.]/g, "");
      setInput(raw);
    },
    []
  );

  const toggleMode = () => {
    setMode((m) => (m === "base" ? "total" : "base"));
    setInput("");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Calculator size={18} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg leading-tight">
                Calculadora de IVA
              </h3>
              <p className="text-emerald-100 text-xs mt-0.5">
                Tasa: {(IVA_RATE * 100).toFixed(0)}% (México)
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1 gap-5">
        {/* Mode Toggle */}
        <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
          <button
            onClick={() => { setMode("base"); setInput(""); }}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              mode === "base"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Calcular desde base
          </button>
          <button
            onClick={() => { setMode("total"); setInput(""); }}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              mode === "total"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Calcular desde total
          </button>
        </div>

        {/* Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {mode === "base" ? "Monto base (sin IVA)" : "Monto total (con IVA)"}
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

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-slate-100" />
          <button
            onClick={toggleMode}
            title="Cambiar modo"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
          >
            <ArrowRightLeft size={14} className="text-slate-500" />
          </button>
          <div className="flex-1 h-px bg-slate-100" />
        </div>

        {/* Results */}
        <div className="bg-slate-50 rounded-xl p-4 space-y-2 min-h-[120px]">
          {result ? (
            <>
              <div className="result-row">
                <span className="text-slate-500 text-sm">Monto base</span>
                <span className="font-semibold text-slate-800">
                  {formatMXN(result.base)}
                </span>
              </div>
              <div className="result-row">
                <span className="text-slate-500 text-sm">
                  IVA ({(IVA_RATE * 100).toFixed(0)}%)
                </span>
                <span className="font-semibold text-emerald-600">
                  {formatMXN(result.iva)}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 mt-1">
                <span className="font-bold text-slate-800">Total</span>
                <span className="font-bold text-xl text-emerald-700">
                  {formatMXN(result.total)}
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400 text-sm py-4">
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
