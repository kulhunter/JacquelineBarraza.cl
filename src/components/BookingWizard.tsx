"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SERVICES } from "@/lib/site-data";

const TIME_SLOTS = ["09:30", "11:30", "14:30", "16:30", "18:00"];
const STEP_LABELS = [
  "Tratamiento",
  "Sede",
  "Fecha y Hora",
  "Evaluación",
  "Tus Datos",
];

export default function BookingWizard() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("servicio") || "microblading";
  const initialSede =
    searchParams.get("sede") === "Antofagasta" ? "Antofagasta" : "Providencia, Santiago";

  const [step, setStep] = useState(1);
  const [sede, setSede] = useState<"Providencia, Santiago" | "Antofagasta">(initialSede);
  const [serviceSlug, setServiceSlug] = useState(
    SERVICES.some((s) => s.slug === initialService) ? initialService : "microblading"
  );
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().slice(0, 10);
  });
  const [time, setTime] = useState("11:30");
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [hasPreviousProcedure, setHasPreviousProcedure] = useState(false);
  const [previousDetails, setPreviousDetails] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ id: string; whatsappUrl: string } | null>(null);

  const selectedService = SERVICES.find((s) => s.slug === serviceSlug) || SERVICES[0];

  useEffect(() => {
    let active = true;
    fetch(`/api/appointments?date=${encodeURIComponent(date)}&sede=${encodeURIComponent(sede)}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const booked: string[] = data.bookedSlots || [];
        setBookedSlots(booked);
        if (booked.includes(time)) {
          const firstFree = TIME_SLOTS.find((t) => !booked.includes(t));
          if (firstFree) setTime(firstFree);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [date, sede, time]);

  function handlePhotoChange(file: File | null) {
    setPhotoFile(file);
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(file ? URL.createObjectURL(file) : "");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!clientName.trim() || !clientPhone.trim() || !clientEmail.trim() || !birthDate) {
      setError("Por favor completa todos los campos obligatorios antes de confirmar.");
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("sede", sede);
      fd.append("serviceSlug", serviceSlug);
      fd.append("date", date);
      fd.append("time", time);
      fd.append("clientName", clientName);
      fd.append("clientPhone", clientPhone);
      fd.append("clientEmail", clientEmail);
      fd.append("birthDate", birthDate);
      fd.append("hasPreviousProcedure", String(hasPreviousProcedure));
      fd.append("previousDetails", previousDetails);
      if (photoFile) {
        fd.append("referencePhoto", photoFile);
      }

      const res = await fetch("/api/appointments", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No pudimos procesar tu solicitud.");
      } else {
        setResult({ id: data.appointment.id, whatsappUrl: data.whatsappUrl });
      }
    } catch {
      setError("Error de conexión al enviar tu solicitud.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="card-frosted text-center" style={{ maxWidth: "680px", margin: "0 auto", borderColor: "var(--rose-gold)" }}>
        <span className="pill-badge" style={{ marginBottom: "1rem" }}>
          ✅ Solicitud Registrada · ID {result.id}
        </span>
        <h2 className="h2-editorial" style={{ marginBottom: "0.8rem" }}>
          ¡Último Paso: Envía tu WhatsApp a Jacqueline!
        </h2>
        <p style={{ fontSize: "0.9rem", color: "var(--white-65)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
          Tu solicitud quedó guardada en el sistema de <strong>Jacqueline Barraza Studio</strong>. Haz clic abajo para abrir WhatsApp con todos tus datos, fecha, servicio y foto de referencia listos para enviar:
        </p>

        <a
          href={result.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          style={{ width: "100%", marginBottom: "1rem" }}
        >
          📲 Enviar Solicitud por WhatsApp a Jacqueline
        </a>

        <p style={{ fontSize: "0.78rem", color: "var(--white-65)" }}>
          Una vez que Jacqueline revise tu foto y apruebe la hora, recibirás automáticamente los datos de transferencia para confirmar tu reserva.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-frosted" style={{ maxWidth: "820px", margin: "0 auto" }}>
      {/* BARRA DE PROGRESO 5 PASOS */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
          <span className="tag-luxury" style={{ marginBottom: 0 }}>
            Paso {step} de 5 · {STEP_LABELS[step - 1]}
          </span>
          <span style={{ fontSize: "0.75rem", color: "var(--white-65)" }}>
            {Math.round((step / 5) * 100)}% completado
          </span>
        </div>
        <div style={{ height: "4px", background: "rgba(255,255,255,0.08)", borderRadius: "999px", overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${(step / 5) * 100}%`,
              background: "linear-gradient(90deg, var(--rose-deep), var(--rose-light))",
              transition: "width 0.3s ease",
            }}
          />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "0.4rem", marginTop: "0.6rem" }}>
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const active = num === step;
            const done = num < step;
            return (
              <button
                key={label}
                type="button"
                onClick={() => num <= step && setStep(num)}
                style={{
                  background: "none",
                  border: "none",
                  padding: "0.2rem 0",
                  fontSize: "0.68rem",
                  fontWeight: active ? 700 : 500,
                  color: active ? "var(--rose-light)" : done ? "var(--rose-gold)" : "var(--white-40)",
                  cursor: num <= step ? "pointer" : "default",
                  textAlign: "center",
                }}
              >
                {num}. {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* PASO 1: SELECCIÓN DE SERVICIO */}
      {step === 1 && (
        <div className="reveal-up">
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "0.4rem" }}>
            1. Elige tu Tratamiento
          </h2>
          <p style={{ fontSize: "0.84rem", color: "var(--white-65)", marginBottom: "1.25rem" }}>
            Selecciona el procedimiento que deseas realizarte. Si tienes dudas, Jacqueline te orientará con tu foto.
          </p>
          <div className="grid-2" style={{ gap: "0.85rem" }}>
            {SERVICES.map((s) => {
              const active = serviceSlug === s.slug;
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setServiceSlug(s.slug)}
                  style={{
                    textAlign: "left",
                    padding: "1rem 1.1rem",
                    borderRadius: "0.85rem",
                    cursor: "pointer",
                    border: active ? "1.5px solid var(--rose-gold)" : "1px solid var(--rose-border)",
                    background: active ? "rgba(216, 155, 150, 0.14)" : "rgba(255,255,255,0.02)",
                    color: "#FFF",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.3rem" }}>
                    <span style={{ fontSize: "0.68rem", color: "var(--rose-light)", fontWeight: 700, textTransform: "uppercase" }}>
                      {s.category}
                    </span>
                    <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--rose-light)" }}>{s.priceClp}</span>
                  </div>
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                    {s.name}
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "var(--white-65)" }}>
                    Retoque día {s.retouchDays} · Abono reserva: ${new Intl.NumberFormat("es-CL").format(s.depositClp)} CLP
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* PASO 2: SELECCIÓN DE SEDE */}
      {step === 2 && (
        <div className="reveal-up">
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "0.4rem" }}>
            2. Selecciona la Sede de Atención
          </h2>
          <p style={{ fontSize: "0.84rem", color: "var(--white-65)", marginBottom: "1.25rem" }}>
            Atención presencial continua en Santiago y jornadas programadas en el norte de Chile.
          </p>
          <div className="grid-2" style={{ gap: "1rem" }}>
            {[
              {
                id: "Providencia, Santiago" as const,
                badge: "Sede Principal",
                title: "Providencia, Santiago",
                desc: "A pasos del Metro Pedro de Valdivia. Atención continua de martes a sábado en estudio clínico privado.",
              },
              {
                id: "Antofagasta" as const,
                badge: "Jornadas Periódicas",
                title: "Antofagasta",
                desc: "Cupos limitados por viaje mensual. Tu solicitud queda priorizada para confirmar el bloque de la jornada.",
              },
            ].map((item) => {
              const active = sede === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSede(item.id)}
                  style={{
                    textAlign: "left",
                    padding: "1.4rem",
                    borderRadius: "1rem",
                    cursor: "pointer",
                    border: active ? "1.5px solid var(--rose-gold)" : "1px solid var(--rose-border)",
                    background: active ? "rgba(216, 155, 150, 0.14)" : "rgba(255,255,255,0.02)",
                    color: "#FFF",
                  }}
                >
                  <span className="pill-badge" style={{ marginBottom: "0.75rem" }}>{item.badge}</span>
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.45rem" }}>
                    {item.title}
                  </div>
                  <p style={{ fontSize: "0.82rem", color: "var(--white-65)", lineHeight: 1.65 }}>{item.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* PASO 3: FECHA Y BLOQUE HORARIO */}
      {step === 3 && (
        <div className="reveal-up">
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "0.4rem" }}>
            3. Fecha y Horario Preferido
          </h2>
          <p style={{ fontSize: "0.84rem", color: "var(--white-65)", marginBottom: "1.25rem" }}>
            Consulta en tiempo real los bloques disponibles en <strong>{sede}</strong>.
          </p>
          <div className="grid-2" style={{ gap: "1.5rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.45rem", color: "var(--rose-light)" }}>
                Fecha Deseada *
              </label>
              <input
                type="date"
                required
                className="input-luxury"
                value={date}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.45rem", color: "var(--rose-light)" }}>
                Bloque Horario Disponible *
              </label>
              <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap" }}>
                {TIME_SLOTS.map((slot) => {
                  const taken = bookedSlots.includes(slot);
                  const active = time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={taken}
                      onClick={() => setTime(slot)}
                      style={{
                        padding: "0.6rem 0.95rem",
                        borderRadius: "0.55rem",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        cursor: taken ? "not-allowed" : "pointer",
                        opacity: taken ? 0.35 : 1,
                        border: active ? "1.5px solid var(--rose-gold)" : "1px solid rgba(255,255,255,0.16)",
                        background: active ? "rgba(216, 155, 150, 0.2)" : "rgba(255,255,255,0.03)",
                        color: active ? "var(--rose-light)" : "#FFF",
                      }}
                    >
                      {slot} {taken ? "(Ocupado)" : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PASO 4: HISTORIAL Y FOTO DE REFERENCIA */}
      {step === 4 && (
        <div className="reveal-up">
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "0.4rem" }}>
            4. Evaluación Clínica Previa
          </h2>
          <p style={{ fontSize: "0.84rem", color: "var(--white-65)", marginBottom: "1.25rem" }}>
            Cuéntanos si ya tienes un trabajo previo y adjunta una foto nítida con luz natural de la zona.
          </p>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.65rem", fontSize: "0.88rem", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={hasPreviousProcedure}
                onChange={(e) => setHasPreviousProcedure(e.target.checked)}
              />
              <span>¿Tienes algún procedimiento de micropigmentación o microblading anterior?</span>
            </label>
            {hasPreviousProcedure && (
              <input
                type="text"
                className="input-luxury"
                style={{ marginTop: "0.75rem" }}
                placeholder="Cuéntanos hace cuánto tiempo, dónde y si tiene cambio de color..."
                value={previousDetails}
                onChange={(e) => setPreviousDetails(e.target.value)}
              />
            )}
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.45rem", color: "var(--rose-light)" }}>
              Foto de Referencia (cejas, labios u ojos actuales)
            </label>
            <input
              type="file"
              accept="image/*"
              className="input-luxury"
              onChange={(e) => handlePhotoChange(e.target.files?.[0] || null)}
            />
            {photoPreview && (
              <div style={{ marginTop: "0.85rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                <img
                  src={photoPreview}
                  alt="Vista previa de referencia"
                  style={{ width: "84px", height: "84px", objectFit: "cover", borderRadius: "0.6rem", border: "1px solid var(--rose-gold)" }}
                />
                <span style={{ fontSize: "0.78rem", color: "var(--rose-light)" }}>
                  ✔ Foto lista para revisión de Jacqueline
                </span>
              </div>
            )}
            <p style={{ fontSize: "0.72rem", color: "var(--white-65)", marginTop: "0.4rem" }}>
              Jacqueline revisará tu foto antes de aprobar tu hora y enviarte los datos de transferencia.
            </p>
          </div>
        </div>
      )}

      {/* PASO 5: DATOS PERSONALES + RESUMEN */}
      {step === 5 && (
        <div className="reveal-up">
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "0.4rem" }}>
            5. Tus Datos y Resumen de Solicitud
          </h2>
          <p style={{ fontSize: "0.84rem", color: "var(--white-65)", marginBottom: "1.25rem" }}>
            Completa tus datos para registrar la cita y generar el mensaje directo de WhatsApp.
          </p>

          <div
            style={{
              padding: "1rem 1.25rem",
              borderRadius: "0.85rem",
              background: "rgba(216, 155, 150, 0.08)",
              border: "1px solid var(--rose-border)",
              marginBottom: "1.5rem",
              fontSize: "0.82rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: "0.65rem",
            }}
          >
            <div>
              <span style={{ color: "var(--white-40)", display: "block", fontSize: "0.7rem" }}>Tratamiento</span>
              <strong>{selectedService.name}</strong>
            </div>
            <div>
              <span style={{ color: "var(--white-40)", display: "block", fontSize: "0.7rem" }}>Sede</span>
              <strong>{sede}</strong>
            </div>
            <div>
              <span style={{ color: "var(--white-40)", display: "block", fontSize: "0.7rem" }}>Fecha y Hora</span>
              <strong>{date} · {time} hrs</strong>
            </div>
            <div>
              <span style={{ color: "var(--white-40)", display: "block", fontSize: "0.7rem" }}>Abono Reserva</span>
              <strong>${new Intl.NumberFormat("es-CL").format(selectedService.depositClp)} CLP</strong>
            </div>
          </div>

          <div className="grid-2" style={{ gap: "1.1rem", marginBottom: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
                Nombre Completo *
              </label>
              <input
                type="text"
                required
                placeholder="Ej. María Paz González"
                className="input-luxury"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
                Teléfono / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="+56 9 1234 5678"
                className="input-luxury"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
                Correo Electrónico *
              </label>
              <input
                type="email"
                required
                placeholder="tu@correo.cl"
                className="input-luxury"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
                Fecha de Nacimiento (20% OFF cumpleaños) *
              </label>
              <input
                type="date"
                required
                className="input-luxury"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      {error && (
        <p style={{ color: "#ff7b7b", fontSize: "0.85rem", marginTop: "1rem", fontWeight: 600 }}>
          {error}
        </p>
      )}

      {/* NAVEGACIÓN ENTRE PASOS */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          marginTop: "2rem",
          paddingTop: "1.25rem",
          borderTop: "1px solid var(--rose-border)",
        }}
      >
        {step > 1 ? (
          <button
            type="button"
            className="btn-outline-gold"
            onClick={() => {
              setError("");
              setStep((s) => Math.max(1, s - 1));
            }}
          >
            ← Anterior
          </button>
        ) : (
          <div />
        )}

        {step < 5 ? (
          <button
            type="button"
            className="btn-gold"
            onClick={() => {
              setError("");
              setStep((s) => Math.min(5, s + 1));
            }}
          >
            Siguiente Paso →
          </button>
        ) : (
          <button type="submit" disabled={submitting} className="btn-gold">
            {submitting ? "Registrando solicitud..." : "Confirmar y Abrir WhatsApp →"}
          </button>
        )}
      </div>
    </form>
  );
}
