"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SERVICES } from "@/lib/site-data";

const TIME_SLOTS = ["09:30", "11:30", "14:30", "16:30", "18:00"];

export default function BookingWizard() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("servicio") || "microblading";
  const initialSede =
    searchParams.get("sede") === "Antofagasta" ? "Antofagasta" : "Providencia, Santiago";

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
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
      <div className="card-frosted text-center" style={{ maxWidth: "680px", margin: "0 auto", borderColor: "var(--gold-border)" }}>
        <span className="pill-badge" style={{ marginBottom: "1rem", color: "var(--champagne-gold)" }}>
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
    <form onSubmit={handleSubmit} className="card-frosted" style={{ maxWidth: "780px", margin: "0 auto" }}>
      <div className="grid-2" style={{ gap: "1.25rem", marginBottom: "1.25rem" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
            1. Sede de Atención
          </label>
          <select
            className="input-luxury"
            value={sede}
            onChange={(e) => setSede(e.target.value as "Providencia, Santiago" | "Antofagasta")}
          >
            <option value="Providencia, Santiago">Providencia, Santiago (Metro Pedro de Valdivia)</option>
            <option value="Antofagasta">Antofagasta (Jornadas Periódicas)</option>
          </select>
        </div>

        <div>
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
            2. Servicio
          </label>
          <select
            className="input-luxury"
            value={serviceSlug}
            onChange={(e) => setServiceSlug(e.target.value)}
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name} ({s.priceClp})
              </option>
            ))}
          </select>
          <p style={{ fontSize: "0.7rem", color: "var(--white-65)", marginTop: "0.3rem" }}>
            Retoque calculado al día {selectedService.retouchDays} · Abono reserva: $
            {new Intl.NumberFormat("es-CL").format(selectedService.depositClp)} CLP
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ gap: "1.25rem", marginBottom: "1.25rem" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
            3. Fecha Deseada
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
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
            4. Bloque Horario Disponible
          </label>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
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
                    padding: "0.55rem 0.85rem",
                    borderRadius: "0.45rem",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    cursor: taken ? "not-allowed" : "pointer",
                    opacity: taken ? 0.35 : 1,
                    border: active ? "1px solid var(--champagne-gold)" : "1px solid rgba(255,255,255,0.16)",
                    background: active ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.04)",
                    color: active ? "var(--champagne-gold)" : "#FFF",
                  }}
                >
                  {slot} {taken ? "(Ocupado)" : ""}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ gap: "1.25rem", marginBottom: "1.25rem" }}>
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
            Fecha de Nacimiento (para 20% OFF en tu cumpleaños) *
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

      <div style={{ marginBottom: "1.25rem" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.84rem", cursor: "pointer" }}>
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
            style={{ marginTop: "0.6rem" }}
            placeholder="Cuéntanos hace cuánto tiempo y en qué zona..."
            value={previousDetails}
            onChange={(e) => setPreviousDetails(e.target.value)}
          />
        )}
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--rose-light)" }}>
          Foto de Referencia (de tus cejas, labios u ojos actuales)
        </label>
        <input
          type="file"
          accept="image/*"
          className="input-luxury"
          onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
        />
        <p style={{ fontSize: "0.7rem", color: "var(--white-65)", marginTop: "0.3rem" }}>
          Jacqueline revisará tu foto antes de aprobar tu hora y enviarte los datos de transferencia.
        </p>
      </div>

      {error && (
        <p style={{ color: "#ff7b7b", fontSize: "0.85rem", marginBottom: "1rem", fontWeight: 600 }}>
          {error}
        </p>
      )}

      <button type="submit" disabled={submitting} className="btn-gold" style={{ width: "100%" }}>
        {submitting ? "Registrando solicitud..." : "Reservar Hora y Generar WhatsApp →"}
      </button>
    </form>
  );
}
