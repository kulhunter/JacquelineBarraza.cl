"use client";

import { useCallback, useEffect, useState } from "react";
import type { AppointmentRecord, AppointmentStatus, AutomationLog, SedeType } from "@/lib/crm-store";
import type { StudentRecord } from "@/lib/academy-store";
import { ACADEMY_COURSES } from "@/lib/academy-data";
import { SERVICES } from "@/lib/site-data";

const STATUS_LABELS: Record<AppointmentStatus, { label: string; color: string }> = {
  PENDIENTE_APROBACION: { label: "1. Pendiente Revisión", color: "#f59e0b" },
  ESPERANDO_ABONO: { label: "2. Esperando Abono", color: "#38bdf8" },
  CONFIRMADA: { label: "3. Hora Confirmada", color: "#10b981" },
  COMPLETADA: { label: "4. Atendida (En Retoque)", color: "#c88a84" },
  CANCELADA: { label: "Cancelada", color: "#ef4444" },
};

export default function AdminCrmPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<"citas" | "alumnas">("citas");

  // Citas & Logs
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [logs, setLogs] = useState<AutomationLog[]>([]);
  const [filterSede, setFilterSede] = useState<string>("ALL");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");

  // Alumnas LMS
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    accessKey: "",
    enrolledCourses: ["visagismo-compas-aureo"],
  });
  const [studentSavedMsg, setStudentSavedMsg] = useState("");

  const [lastActionFeedback, setLastActionFeedback] = useState<{
    title: string;
    whatsappUrl?: string | null;
    googleCalendarUrl?: string | null;
    icsUrl?: string | null;
    message?: string | null;
  } | null>(null);

  const [automationActions, setAutomationActions] = useState<
    Array<{
      appointmentId: string;
      clientName: string;
      type: string;
      whatsappUrl: string;
      message: string;
    }>
  >([]);

  // Nueva cita manual
  const [showNewForm, setShowNewForm] = useState(false);
  const [newAppt, setNewAppt] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    birthDate: "1992-01-01",
    sede: "Providencia, Santiago" as SedeType,
    serviceSlug: "microblading",
    date: new Date().toISOString().slice(0, 10),
    time: "10:00",
    status: "CONFIRMADA" as AppointmentStatus,
  });

  const loadData = useCallback(async (pwd: string) => {
    try {
      const res = await fetch("/api/appointments", {
        headers: { "x-admin-password": pwd },
      });
      if (!res.ok) {
        setAuthed(false);
        setAuthError("Contraseña incorrecta.");
        return;
      }
      const data = await res.json();
      setAppointments(data.appointments || []);
      setLogs(data.automationLogs || []);

      // Cargar alumnas
      const aluRes = await fetch("/api/academy/students", {
        headers: { "x-admin-password": pwd },
      });
      if (aluRes.ok) {
        const aluData = await aluRes.json();
        setStudents(aluData.students || []);
      }

      setAuthed(true);
      setAuthError("");
    } catch {
      setAuthError("Error de conexión al cargar datos.");
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("jb_crm_pwd");
    if (saved) {
      setPassword(saved);
      loadData(saved);
    }
  }, [loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem("jb_crm_pwd", password);
    await loadData(password);
  };

  const updateStatus = async (id: string, status: AppointmentStatus) => {
    const res = await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (res.ok) {
      await loadData(password);
      setLastActionFeedback({
        title:
          status === "ESPERANDO_ABONO"
            ? `Hora pre-aprobada para ${data.appointment.clientName} — Datos de transferencia listos`
            : status === "CONFIRMADA"
            ? `Hora CONFIRMADA para ${data.appointment.clientName} — Calendario y ubicación generados`
            : `Estado actualizado a ${status}`,
        whatsappUrl: data.whatsappClientUrl,
        googleCalendarUrl: data.googleCalendarUrl,
        icsUrl: data.icsUrl,
        message: data.notificationMessage,
      });
    }
  };

  const runAutomations = async () => {
    const res = await fetch("/api/automations/run", {
      method: "POST",
      headers: { "x-admin-password": password },
    });
    const data = await res.json();
    if (res.ok) {
      setAutomationActions(data.whatsappActions || []);
      await loadData(password);
    }
  };

  const createManualAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify(newAppt),
    });
    if (res.ok) {
      setShowNewForm(false);
      await loadData(password);
    }
  };

  const saveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentSavedMsg("");
    try {
      const res = await fetch("/api/academy/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify(newStudent),
      });
      if (res.ok) {
        setStudentSavedMsg("✅ Alumna guardada correctamente.");
        setNewStudent({
          name: "",
          email: "",
          accessKey: "",
          enrolledCourses: ["visagismo-compas-aureo"],
        });
        await loadData(password);
      }
    } catch {
      setStudentSavedMsg("Error al guardar alumna.");
    }
  };

  if (!authed) {
    return (
      <section className="section-padding" style={{ paddingTop: "5rem" }}>
        <div className="container" style={{ maxWidth: "440px" }}>
          <form onSubmit={handleLogin} className="minimal-card text-center" style={{ padding: "2.5rem 2rem" }}>
            <span className="tag-luxury">Panel Interno · Jacqueline Barraza</span>
            <h1 className="h2-editorial" style={{ marginBottom: "0.8rem", fontSize: "1.7rem" }}>
              CRM & Academia Studio
            </h1>
            <p style={{ fontSize: "0.8rem", color: "var(--white-65)", marginBottom: "1.5rem" }}>
              Clave maestra: <code>jb2026master</code>
            </p>
            <input
              type="password"
              className="input-luxury"
              placeholder="Contraseña Maestra"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ marginBottom: "1rem" }}
            />
            {authError && <p style={{ color: "#f87171", fontSize: "0.8rem", marginBottom: "0.8rem" }}>{authError}</p>}
            <button type="submit" className="btn-gold" style={{ width: "100%" }}>
              Ingresar al Panel
            </button>
          </form>
        </div>
      </section>
    );
  }

  const filtered = appointments.filter((a) => {
    if (filterSede !== "ALL" && a.sede !== filterSede) return false;
    if (filterStatus !== "ALL" && a.status !== filterStatus) return false;
    return true;
  });

  return (
    <section className="section-padding" style={{ paddingTop: "2.5rem" }}>
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
          <div>
            <span className="tag-luxury">Panel de Control General</span>
            <h1 className="h2-editorial" style={{ fontSize: "1.8rem" }}>
              {tab === "citas" ? "Citas, Clientes & Automatizaciones" : "Gestión de Alumnas · JB Academy"}
            </h1>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button
              onClick={() => setTab("citas")}
              className={tab === "citas" ? "btn-gold" : "btn-outline-gold"}
              style={{ fontSize: "0.75rem", padding: "0.5rem 1.1rem" }}
            >
              📅 Citas & CRM ({appointments.length})
            </button>
            <button
              onClick={() => setTab("alumnas")}
              className={tab === "alumnas" ? "btn-gold" : "btn-outline-gold"}
              style={{ fontSize: "0.75rem", padding: "0.5rem 1.1rem" }}
            >
              🎓 Alumnas & Claves ({students.length})
            </button>
          </div>
        </div>

        {/* FEEDBACK DE ACCIÓN */}
        {lastActionFeedback && (
          <div className="minimal-card" style={{ marginBottom: "1.5rem", borderColor: "var(--rose-border)" }}>
            <p style={{ fontWeight: 700, color: "var(--rose-light)", marginBottom: "0.6rem" }}>
              ✅ {lastActionFeedback.title}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {lastActionFeedback.whatsappUrl && (
                <a href={lastActionFeedback.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ fontSize: "0.75rem" }}>
                  📲 Enviar Mensaje por WhatsApp
                </a>
              )}
              {lastActionFeedback.googleCalendarUrl && (
                <a href={lastActionFeedback.googleCalendarUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold" style={{ fontSize: "0.75rem" }}>
                  📅 Abrir Google Calendar
                </a>
              )}
              {lastActionFeedback.icsUrl && (
                <a href={lastActionFeedback.icsUrl} className="btn-outline-gold" style={{ fontSize: "0.75rem" }}>
                  ⬇️ Descargar .ICS
                </a>
              )}
            </div>
          </div>
        )}

        {/* TAB 1: CITAS Y CRM */}
        {tab === "citas" && (
          <>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              <button onClick={() => setShowNewForm(!showNewForm)} className="btn-outline-gold" style={{ fontSize: "0.75rem" }}>
                + Agendar Clienta Manualmente
              </button>
              <button onClick={runAutomations} className="btn-gold" style={{ fontSize: "0.75rem" }}>
                ⚡ Ejecutar Recordatorios (Retoques + Cumpleaños 20% OFF)
              </button>
            </div>

            {automationActions.length > 0 && (
              <div className="minimal-card" style={{ marginBottom: "1.5rem", borderColor: "#10b981" }}>
                <p style={{ fontWeight: 700, color: "#10b981", marginBottom: "0.75rem" }}>
                  🤖 Automatizaciones Disparadas Hoy ({automationActions.length})
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {automationActions.map((act) => (
                    <div
                      key={`${act.appointmentId}-${act.type}`}
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "0.75rem",
                        background: "rgba(255,255,255,0.02)",
                        padding: "0.75rem 1rem",
                        borderRadius: "0.5rem",
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: "0.85rem" }}>
                          {act.clientName} — {act.type === "CUMPLEANOS_20_OFF" ? "🎂 Cumpleaños 20% OFF" : "🔄 Recordatorio Retoque"}
                        </strong>
                        <p style={{ fontSize: "0.75rem", color: "var(--white-65)" }}>{act.message.slice(0, 120)}...</p>
                      </div>
                      <a href={act.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ padding: "0.45rem 0.9rem", fontSize: "0.72rem" }}>
                        📲 Enviar WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showNewForm && (
              <form onSubmit={createManualAppointment} className="minimal-card" style={{ marginBottom: "1.5rem" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", marginBottom: "1rem", fontSize: "1.1rem" }}>Nueva Cita Manual</h3>
                <div className="grid-3" style={{ gap: "0.85rem", marginBottom: "1rem" }}>
                  <input className="input-luxury" placeholder="Nombre clienta" required value={newAppt.clientName} onChange={(e) => setNewAppt({ ...newAppt, clientName: e.target.value })} />
                  <input className="input-luxury" placeholder="Teléfono (+569...)" required value={newAppt.clientPhone} onChange={(e) => setNewAppt({ ...newAppt, clientPhone: e.target.value })} />
                  <input className="input-luxury" type="email" placeholder="Correo" required value={newAppt.clientEmail} onChange={(e) => setNewAppt({ ...newAppt, clientEmail: e.target.value })} />
                  <input className="input-luxury" type="date" value={newAppt.birthDate} onChange={(e) => setNewAppt({ ...newAppt, birthDate: e.target.value })} title="Fecha de nacimiento" />
                  <select className="input-luxury" value={newAppt.sede} onChange={(e) => setNewAppt({ ...newAppt, sede: e.target.value as SedeType })}>
                    <option value="Providencia, Santiago">Providencia, Santiago</option>
                    <option value="Antofagasta">Antofagasta</option>
                  </select>
                  <select className="input-luxury" value={newAppt.serviceSlug} onChange={(e) => setNewAppt({ ...newAppt, serviceSlug: e.target.value })}>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.slug}>{s.name}</option>
                    ))}
                  </select>
                  <input className="input-luxury" type="date" required value={newAppt.date} onChange={(e) => setNewAppt({ ...newAppt, date: e.target.value })} />
                  <input className="input-luxury" type="time" required value={newAppt.time} onChange={(e) => setNewAppt({ ...newAppt, time: e.target.value })} />
                </div>
                <button type="submit" className="btn-gold" style={{ fontSize: "0.75rem" }}>Guardar Cita</button>
              </form>
            )}

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              <select className="input-luxury" style={{ maxWidth: "220px" }} value={filterSede} onChange={(e) => setFilterSede(e.target.value)}>
                <option value="ALL">Todas las Sedes</option>
                <option value="Providencia, Santiago">Providencia, Santiago</option>
                <option value="Antofagasta">Antofagasta</option>
              </select>
              <select className="input-luxury" style={{ maxWidth: "240px" }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="ALL">Todos los Estados</option>
                {Object.entries(STATUS_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {filtered.map((appt) => {
                const st = STATUS_LABELS[appt.status];
                return (
                  <article
                    key={appt.id}
                    className="minimal-card"
                    style={{ display: "grid", gridTemplateColumns: "80px 1fr auto", gap: "1.25rem", alignItems: "center" }}
                  >
                    <a href={appt.referencePhotoUrl} target="_blank" rel="noopener noreferrer">
                      <img
                        src={appt.referencePhotoUrl}
                        alt={`Referencia ${appt.clientName}`}
                        style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "0.5rem", border: "1px solid var(--rose-border)" }}
                      />
                    </a>

                    <div>
                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap", marginBottom: "0.25rem" }}>
                        <span style={{ fontSize: "0.68rem", fontWeight: 700, color: st.color, border: `1px solid ${st.color}`, padding: "0.15rem 0.5rem", borderRadius: "999px" }}>
                          {st.label}
                        </span>
                        <span style={{ fontSize: "0.72rem", color: "var(--white-65)" }}>ID {appt.id} · {appt.sede}</span>
                      </div>
                      <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#FFF" }}>
                        {appt.clientName} — <span className="text-rose">{appt.serviceName}</span>
                      </h3>
                      <p style={{ fontSize: "0.78rem", color: "var(--white-90)" }}>
                        📅 {appt.date} ({appt.time} hrs) · 📱 {appt.clientPhone} · 📧 {appt.clientEmail}
                      </p>
                      <p style={{ fontSize: "0.72rem", color: "var(--white-65)", marginTop: "0.2rem" }}>
                        🔄 Retoque programado: <strong>{appt.retouchDueDate}</strong> (Aviso en 10d: {appt.retouchReminderDate})
                      </p>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", minWidth: "200px" }}>
                      {appt.status === "PENDIENTE_APROBACION" && (
                        <button onClick={() => updateStatus(appt.id, "ESPERANDO_ABONO")} className="btn-gold" style={{ padding: "0.5rem 0.8rem", fontSize: "0.7rem" }}>
                          ✔ Aprobar y Enviar Abono
                        </button>
                      )}
                      {appt.status === "ESPERANDO_ABONO" && (
                        <button onClick={() => updateStatus(appt.id, "CONFIRMADA")} className="btn-gold" style={{ padding: "0.5rem 0.8rem", fontSize: "0.7rem" }}>
                          💳 Confirmar Pago y Enviar Agenda
                        </button>
                      )}
                      {appt.status === "CONFIRMADA" && (
                        <button onClick={() => updateStatus(appt.id, "COMPLETADA")} className="btn-outline-gold" style={{ padding: "0.45rem 0.8rem", fontSize: "0.7rem" }}>
                          ✨ Marcar Atendida (Activar Retoque)
                        </button>
                      )}
                      {appt.status !== "CANCELADA" && (
                        <button
                          onClick={() => updateStatus(appt.id, "CANCELADA")}
                          style={{
                            background: "transparent",
                            border: "1px solid rgba(239,68,68,0.3)",
                            color: "#f87171",
                            padding: "0.35rem 0.65rem",
                            borderRadius: "0.35rem",
                            fontSize: "0.68rem",
                            cursor: "pointer",
                          }}
                        >
                          Cancelar Cita
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {/* TAB 2: GESTIÓN DE ALUMNAS LMS */}
        {tab === "alumnas" && (
          <div>
            {/* FORM CREAR ALUMNA / ASIGNAR CLAVE */}
            <div className="minimal-card" style={{ marginBottom: "2rem" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", color: "var(--rose-light)", marginBottom: "0.4rem" }}>
                Matricular Nueva Alumna / Asignar Clave Personal
              </h3>
              <p style={{ fontSize: "0.8rem", color: "var(--white-65)", marginBottom: "1.2rem" }}>
                Ingresa el correo de la alumna, crea su clave personal única y selecciona los cursos a los que tendrá acceso en el Portal de Alumnas.
              </p>

              <form onSubmit={saveStudent}>
                <div className="grid-3" style={{ gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                      Nombre de la Alumna:
                    </label>
                    <input
                      required
                      placeholder="Ej: Carolina Morales"
                      className="input-luxury"
                      value={newStudent.name}
                      onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                      Correo Electrónico:
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="carolina@ejemplo.cl"
                      className="input-luxury"
                      value={newStudent.email}
                      onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                      Clave Personal Única:
                    </label>
                    <input
                      required
                      placeholder="Ej: JB-CAROLINA-2026"
                      className="input-luxury"
                      value={newStudent.accessKey}
                      onChange={(e) => setNewStudent({ ...newStudent, accessKey: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "1.2rem" }}>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.4rem" }}>
                    Cursos Habilitados para esta Alumna:
                  </label>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "0.5rem" }}>
                    {ACADEMY_COURSES.map((c) => {
                      const checked = newStudent.enrolledCourses.includes(c.slug);
                      return (
                        <label
                          key={c.slug}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            fontSize: "0.78rem",
                            color: "#FFF",
                            background: checked ? "var(--rose-gold-subtle)" : "rgba(255,255,255,0.02)",
                            padding: "0.45rem 0.65rem",
                            borderRadius: "0.4rem",
                            border: "1px solid var(--rose-border)",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewStudent({
                                  ...newStudent,
                                  enrolledCourses: [...newStudent.enrolledCourses, c.slug],
                                });
                              } else {
                                setNewStudent({
                                  ...newStudent,
                                  enrolledCourses: newStudent.enrolledCourses.filter((s) => s !== c.slug),
                                });
                              }
                            }}
                          />
                          <span>{c.title} ({c.priceClp})</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {studentSavedMsg && (
                  <p style={{ color: "#10b981", fontSize: "0.82rem", marginBottom: "0.75rem", fontWeight: 600 }}>
                    {studentSavedMsg}
                  </p>
                )}

                <button type="submit" className="btn-gold" style={{ fontSize: "0.75rem" }}>
                  Guardar Alumna y Habilitar Acceso
                </button>
              </form>
            </div>

            {/* LISTADO DE ALUMNAS */}
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", marginBottom: "1rem" }}>
              Alumnas Registradas ({students.length})
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {students.map((st) => (
                <article key={st.id} className="minimal-card" style={{ padding: "1.25rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <div>
                      <strong style={{ fontSize: "1rem", color: "#FFF" }}>{st.name}</strong>
                      <span style={{ fontSize: "0.75rem", color: "var(--white-65)", marginLeft: "0.6rem" }}>({st.email})</span>
                      <p style={{ fontSize: "0.75rem", color: "var(--rose-light)", marginTop: "0.2rem" }}>
                        Clave de acceso: <code>{st.accessKey}</code>
                      </p>
                    </div>
                    <span className="pill-badge">{st.enrolledCourses.length} cursos activos</span>
                  </div>

                  <div style={{ fontSize: "0.75rem", color: "var(--white-65)", marginTop: "0.5rem" }}>
                    <strong>Cursos:</strong>{" "}
                    {st.enrolledCourses.map((slug) => {
                      const c = ACADEMY_COURSES.find((item) => item.slug === slug);
                      const completedCount = st.completedLessons[slug]?.length || 0;
                      const hasCert = st.certificates.find((cert) => cert.courseSlug === slug);
                      return (
                        <span key={slug} style={{ display: "inline-block", background: "rgba(255,255,255,0.03)", padding: "0.2rem 0.5rem", borderRadius: "4px", margin: "0.2rem" }}>
                          {c?.title || slug} ({completedCount} clases vistas) {hasCert ? `🎓 Certificado: ${hasCert.code}` : ""}
                        </span>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
