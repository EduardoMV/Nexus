"use client";

import { useState } from "react";
import { Send, CheckCircle, MapPin, Phone, Mail, Clock } from "lucide-react";

type Area = "contabilidad" | "legal" | "tecnologia" | "";

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  area: Area;
  mensaje: string;
}

const INITIAL: FormData = {
  nombre: "",
  email: "",
  telefono: "",
  area: "",
  mensaje: "",
};

const AREAS = [
  { value: "contabilidad", label: "Contabilidad & Finanzas" },
  { value: "legal", label: "Legal & Corporativo" },
  { value: "tecnologia", label: "Tecnología & Sistemas" },
];

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // TODO: Replace with your backend endpoint or form service (e.g. Resend, Formspree)
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("success");
  };

  const resetForm = () => {
    setForm(INITIAL);
    setStatus("idle");
  };

  return (
    <section id="contacto" className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0a1628 0%, #0f2440 60%, #1a3a5c 100%)" }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left info */}
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-2 mb-6 text-blue-300 text-sm font-medium">
              Contacto
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
              Hablemos de tu
              <span className="block text-gold-400">próximo paso</span>
            </h2>
            <p className="text-blue-200/70 leading-relaxed mb-10">
              La primera consulta es gratuita. Cuéntanos sobre tu situación y
              uno de nuestros expertos se pondrá en contacto contigo en menos de
              24 horas.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: MapPin,
                  label: "Ubicación",
                  value: "Ciudad de México, México",
                },
                {
                  icon: Phone,
                  label: "Teléfono",
                  value: "+52 (55) 1234-5678",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "contacto@nexusconsultoria.mx",
                },
                {
                  icon: Clock,
                  label: "Horario",
                  value: "Lun–Vie: 9:00 – 18:00",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon size={16} className="text-blue-300" />
                  </div>
                  <div>
                    <p className="text-blue-400 text-xs font-medium uppercase tracking-wide">
                      {item.label}
                    </p>
                    <p className="text-white/80 text-sm mt-0.5">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-emerald-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="text-slate-500 max-w-sm mb-6">
                    Gracias por contactarnos. Un experto de Nexus te responderá
                    en menos de 24 horas hábiles.
                  </p>
                  <button
                    onClick={resetForm}
                    className="text-blue-600 hover:underline text-sm font-medium"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-navy-900 mb-1">
                      Envíanos un mensaje
                    </h3>
                    <p className="text-slate-500 text-sm">
                      Primera consulta sin costo.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Ej. Carlos López"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="correo@empresa.com"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        name="telefono"
                        value={form.telefono}
                        onChange={handleChange}
                        placeholder="+52 55 1234 5678"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Área de interés *
                      </label>
                      <select
                        name="area"
                        value={form.area}
                        onChange={handleChange}
                        required
                        className="input-field bg-white"
                      >
                        <option value="" disabled>
                          Selecciona un área
                        </option>
                        {AREAS.map((a) => (
                          <option key={a.value} value={a.value}>
                            {a.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Mensaje *
                    </label>
                    <textarea
                      name="mensaje"
                      value={form.mensaje}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Cuéntanos brevemente tu situación o lo que necesitas…"
                      className="input-field resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-navy-800 hover:bg-navy-700 disabled:bg-slate-300 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg"
                  >
                    {status === "sending" ? (
                      <>
                        <svg
                          className="animate-spin w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Enviando…
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Enviar mensaje
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-400">
                    Al enviar aceptas nuestra{" "}
                    <a href="#" className="underline hover:text-slate-600">
                      Política de Privacidad
                    </a>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
