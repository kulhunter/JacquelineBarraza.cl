"use client";

import { useCallback, useEffect, useState } from "react";
import type { AppointmentRecord, AppointmentStatus, AutomationLog, SedeType } from "@/lib/crm-store";
import type { StudentRecord } from "@/lib/academy-store";
import type { AcademyCourse } from "@/lib/academy-data";
import { SERVICES } from "@/lib/site-data";

const STATUS_LABELS: Record<AppointmentStatus, { label: string; color: string }> = {
  PENDIENTE_APROBACION: { label: "1. Pendiente Revisión", color: "#f59e0b" },
  ESPERANDO_ABONO: { label: "2. Esperando Abono", color: "#38bdf8" },
  CONFIRMADA: { label: "3. Hora Confirmada", color: "#10b981" },
  COMPLETADA: { label: "4. Atendida (En Retoque)", color: "#c88a84" },
  CANCELADA: { label: "Cancelada", color: "#ef4444" },
};

export default function AdminCrmPage() {
  const [currentUser, setCurrentUser] = useState<{ id: string; name: string; username: string; role: "ADMIN" | "SPECIALIST" } | null>(null);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(true);

  // Tabs
  const [activeTab, setActiveTab] = useState<"citas" | "alumnas" | "cursos" | "config">("citas");

  // Data
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [logs, setLogs] = useState<AutomationLog[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [courses, setCourses] = useState<AcademyCourse[]>([]);
  const [crmConfig, setCrmConfig] = useState({
    bankName: "",
    accountType: "",
    accountNumber: "",
    rut: "",
    holder: "",
    email: "",
    defaultDepositClp: 30000,
  });

  // Filtros
  const [filterSede, setFilterSede] = useState<string>("ALL");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");

  // Edit Cita Modal / State
  const [editingAppt, setEditingAppt] = useState<AppointmentRecord | null>(null);

  // Edit Alumna Modal / State
  const [editingStudent, setEditingStudent] = useState<StudentRecord | null>(null);
  const [isNewStudentModal, setIsNewStudentModal] = useState(false);

  // Nuevo / Editar Curso State (Solo ADMIN)
  const [editingCourse, setEditingCourse] = useState<Partial<AcademyCourse> | null>(null);

  // Nueva Cita Manual
  const [showNewApptModal, setShowNewApptModal] = useState(false);
  const [newAppt, setNewAppt] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    birthDate: "1994-05-15",
    sede: "Providencia, Santiago" as SedeType,
    serviceSlug: "microblading",
    date: new Date().toISOString().slice(0, 10),
    time: "11:30",
    status: "CONFIRMADA" as AppointmentStatus,
  });

  const [notificationBanner, setNotificationBanner] = useState<{
    title: string;
    whatsappUrl?: string | null;
    googleCalendarUrl?: string | null;
  } | null>(null);

  // Comprobar sesión HTTP-Only
  const checkSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session");
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        await loadAllData();
      } else {
        setCurrentUser(null);
      }
    } catch {
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadAllData = async () => {
    try {
      const [apptsRes, aluRes, crsRes, cfgRes] = await Promise.all([
        fetch("/api/appointments"),
        fetch("/api/academy/students"),
        fetch("/api/admin/courses"),
        fetch("/api/admin/config"),
      ]);
      if (apptsRes.ok) {
        const d = await apptsRes.json();
        setAppointments(d.appointments || []);
        setLogs(d.automationLogs || []);
      }
      if (aluRes.ok) {
        const d = await aluRes.json();
        setStudents(d.students || []);
      }
      if (crsRes.ok) {
        const d = await crsRes.json();
        setCourses(d.courses || []);
      }
      if (cfgRes.ok) {
        const d = await cfgRes.json();
        setCrmConfig(d.config || {});
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Credenciales incorrectas.");
      } else {
        setCurrentUser(data.user);
        await loadAllData();
      }
    } catch {
      setLoginError("Error de conexión al iniciar sesión.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/session", { method: "DELETE" });
    setCurrentUser(null);
  };

  // Modificar Cita
  const saveAppointmentChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAppt) return;
    try {
      const res = await fetch(`/api/appointments/${editingAppt.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingAppt),
      });
      const data = await res.json();
      if (res.ok) {
        setEditingAppt(null);
        await loadAllData();
        setNotificationBanner({
          title: `Cita de ${data.appointment.clientName} actualizada con éxito.`,
          whatsappUrl: data.whatsappClientUrl,
          googleCalendarUrl: data.googleCalendarUrl,
        });
      }
    } catch {
      alert("Error al guardar cambios de la cita.");
    }
  };

  const deleteAppointment = async (id: string) => {
    if (!confirm("¿Segura que deseas eliminar esta cita permanentemente?")) return;
    const res = await fetch(`/api/appointments/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadAllData();
    } else {
      const d = await res.json();
      alert(d.error || "No se pudo eliminar.");
    }
  };

  // Guardar Alumna (Nueva o Modificada)
  const saveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;
    const url = isNewStudentModal
      ? "/api/academy/students"
      : `/api/academy/students/${editingStudent.id}`;
    const method = isNewStudentModal ? "POST" : "PATCH";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingStudent),
    });
    if (res.ok) {
      setEditingStudent(null);
      setIsNewStudentModal(false);
      await loadAllData();
    } else {
      const d = await res.json();
      alert(d.error || "Error al guardar alumna.");
    }
  };

  const deleteStudent = async (id: string) => {
    if (!confirm("¿Eliminar a esta alumna del sistema? Perderá sus accesos.")) return;
    const res = await fetch(`/api/academy/students/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadAllData();
    } else {
      const d = await res.json();
      alert(d.error || "No se pudo eliminar.");
    }
  };

  // Guardar Configuración (Solo ADMIN)
  const saveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(crmConfig),
    });
    if (res.ok) {
      alert("Configuración actualizada.");
      await loadAllData();
    }
  };

  // Guardar Curso (Solo ADMIN)
  const saveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse) return;
    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingCourse),
    });
    if (res.ok) {
      setEditingCourse(null);
      await loadAllData();
    } else {
      const d = await res.json();
      alert(d.error || "Error al guardar curso.");
    }
  };

  if (loading) {
    return (
      <section className="section-padding text-center" style={{ paddingTop: "6rem" }}>
        <p className="text-dim">Cargando Centro de Control...</p>
      </section>
    );
  }

  // PANTALLA LOGIN CON RBAC
  if (!currentUser) {
    return (
      <section className="section-padding" style={{ paddingTop: "5rem" }}>
        <div className="container" style={{ maxWidth: "440px" }}>
          <form onSubmit={handleLogin} className="minimal-card text-center" style={{ padding: "2.5rem 2rem" }}>
            <span className="tag-luxury">Seguridad &amp; Acceso Exclusivo</span>
            <h1 className="h2-editorial" style={{ marginBottom: "0.5rem", fontSize: "1.7rem" }}>
              Panel Profesional
            </h1>
            <p style={{ fontSize: "0.82rem", color: "var(--white-65)", marginBottom: "1.5rem" }}>
              Acceso diferenciado para Jacqueline Barraza (Especialista) y Administración General.
            </p>

            <div style={{ textAlign: "left", marginBottom: "1.1rem" }}>
              <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", fontWeight: 600, marginBottom: "0.3rem" }}>
                Usuario
              </label>
              <input
                required
                className="input-luxury"
                placeholder="jacqueline o admin"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              />
            </div>

            <div style={{ textAlign: "left", marginBottom: "1.4rem" }}>
              <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", fontWeight: 600, marginBottom: "0.3rem" }}>
                Contraseña
              </label>
              <input
                required
                type="password"
                className="input-luxury"
                placeholder="Tu contraseña personal"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
            </div>

            {loginError && (
              <p style={{ color: "#f87171", fontSize: "0.8rem", marginBottom: "1rem", fontWeight: 600 }}>
                {loginError}
              </p>
            )}

            <button type="submit" className="btn-gold" style={{ width: "100%" }}>
              Iniciar Sesión
            </button>
          </form>
        </div>
      </section>
    );
  }

  const isAdmin = currentUser.role === "ADMIN";
  const filteredAppts = appointments.filter((a) => {
    if (filterSede !== "ALL" && a.sede !== filterSede) return false;
    if (filterStatus !== "ALL" && a.status !== filterStatus) return false;
    return true;
  });

  return (
    <section className="section-padding" style={{ paddingTop: "2.5rem" }}>
      <div className="container">
        {/* TOP STATUS BAR CON IDENTIDAD DE USUARIO */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1.5rem",
            borderBottom: "1px solid var(--rose-border)",
            paddingBottom: "1.2rem",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "#FFF" }}>
                {isAdmin ? "Panel de Administración General" : "Espacio Jacqueline Barraza"}
              </h1>
              <span
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  color: isAdmin ? "#38bdf8" : "var(--rose-light)",
                  border: `1px solid ${isAdmin ? "#38bdf8" : "var(--rose-border)"}`,
                  padding: "0.15rem 0.6rem",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                {isAdmin ? "ADMIN MASTER" : "ESPECIALISTA PMU"}
              </span>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--white-65)", marginTop: "0.2rem" }}>
              Sesión activa: <strong>{currentUser.name}</strong> (@{currentUser.username})
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
            <button
              onClick={handleLogout}
              className="btn-outline-gold"
              style={{ fontSize: "0.75rem", padding: "0.45rem 1rem", borderColor: "rgba(255,255,255,0.15)" }}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        {/* NAVEGACIÓN POR PESTAÑAS SEGÚN ROL */}
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginBottom: "2rem" }}>
          <button
            onClick={() => setActiveTab("citas")}
            className={activeTab === "citas" ? "btn-gold" : "btn-outline-gold"}
            style={{ fontSize: "0.76rem", padding: "0.55rem 1.15rem" }}
          >
            📅 Agenda & Citas ({appointments.length})
          </button>
          <button
            onClick={() => setActiveTab("alumnas")}
            className={activeTab === "alumnas" ? "btn-gold" : "btn-outline-gold"}
            style={{ fontSize: "0.76rem", padding: "0.55rem 1.15rem" }}
          >
            🎓 Alumnas JB Academy ({students.length})
          </button>

          {/* Opciones exclusivas de ADMIN */}
          {isAdmin && (
            <>
              <button
                onClick={() => setActiveTab("cursos")}
                className={activeTab === "cursos" ? "btn-gold" : "btn-outline-gold"}
                style={{ fontSize: "0.76rem", padding: "0.55rem 1.15rem" }}
              >
                📚 Gestor de Cursos ({courses.length})
              </button>
              <button
                onClick={() => setActiveTab("config")}
                className={activeTab === "config" ? "btn-gold" : "btn-outline-gold"}
                style={{ fontSize: "0.76rem", padding: "0.55rem 1.15rem" }}
              >
                ⚙️ Configuración &amp; Pagos
              </button>
            </>
          )}
        </div>

        {/* NOTIFICACIÓN CON ENLACES A WHATSAPP / CALENDAR */}
        {notificationBanner && (
          <div className="minimal-card" style={{ marginBottom: "1.5rem", borderColor: "var(--rose-border)" }}>
            <p style={{ fontWeight: 700, color: "var(--rose-light)", marginBottom: "0.6rem" }}>
              {notificationBanner.title}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {notificationBanner.whatsappUrl && (
                <a
                  href={notificationBanner.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  style={{ fontSize: "0.75rem" }}
                >
                  📲 Enviar Mensaje a Clienta por WhatsApp
                </a>
              )}
              {notificationBanner.googleCalendarUrl && (
                <a
                  href={notificationBanner.googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                  style={{ fontSize: "0.75rem" }}
                >
                  📅 Abrir en Google Calendar
                </a>
              )}
            </div>
          </div>
        )}

        {/* ── TAB 1: CITAS & AGENDA (JACQUELINE + ADMIN) ────────────────── */}
        {activeTab === "citas" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1.25rem" }}>
              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                <select className="input-luxury" style={{ maxWidth: "210px" }} value={filterSede} onChange={(e) => setFilterSede(e.target.value)}>
                  <option value="ALL">Todas las Sedes</option>
                  <option value="Providencia, Santiago">Providencia, Santiago</option>
                  <option value="Antofagasta">Antofagasta</option>
                </select>
                <select className="input-luxury" style={{ maxWidth: "230px" }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                  <option value="ALL">Todos los Estados</option>
                  {Object.entries(STATUS_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>

              <button onClick={() => setShowNewApptModal(true)} className="btn-gold" style={{ fontSize: "0.75rem" }}>
                + Agendar Clienta Manualmente
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {filteredAppts.map((appt) => {
                const st = STATUS_LABELS[appt.status];
                return (
                  <article
                    key={appt.id}
                    className="minimal-card"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "85px 1fr auto",
                      gap: "1.25rem",
                      alignItems: "center",
                      padding: "1.25rem",
                    }}
                  >
                    <a href={appt.referencePhotoUrl} target="_blank" rel="noopener noreferrer">
                      <img
                        src={appt.referencePhotoUrl}
                        alt={`Foto de ${appt.clientName}`}
                        style={{ width: "85px", height: "85px", objectFit: "cover", borderRadius: "0.5rem", border: "1px solid var(--rose-border)" }}
                      />
                    </a>

                    <div>
                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap", marginBottom: "0.25rem" }}>
                        <span style={{ fontSize: "0.68rem", fontWeight: 700, color: st.color, border: `1px solid ${st.color}`, padding: "0.15rem 0.5rem", borderRadius: "999px" }}>
                          {st.label}
                        </span>
                        <span style={{ fontSize: "0.72rem", color: "var(--white-65)" }}>ID: {appt.id} · {appt.sede}</span>
                      </div>
                      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#FFF" }}>
                        {appt.clientName} — <span className="text-rose">{appt.serviceName}</span>
                      </h3>
                      <p style={{ fontSize: "0.8rem", color: "var(--white-90)" }}>
                        📅 <strong>{appt.date}</strong> ({appt.time} hrs) · 📱 {appt.clientPhone} · 📧 {appt.clientEmail}
                      </p>
                      <p style={{ fontSize: "0.72rem", color: "var(--white-65)", marginTop: "0.25rem" }}>
                        🔄 Retoque: {appt.retouchDueDate} · Abono: ${new Intl.NumberFormat("es-CL").format(appt.depositAmount)} CLP
                      </p>
                      {appt.notes && (
                        <p style={{ fontSize: "0.72rem", color: "var(--rose-light)", fontStyle: "italic", marginTop: "0.2rem" }}>
                          Nota: {appt.notes}
                        </p>
                      )}
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", minWidth: "190px" }}>
                      {/* Botón Modificar siempre visible para Jacqueline y Admin */}
                      <button
                        onClick={() => setEditingAppt({ ...appt })}
                        className="btn-outline-gold"
                        style={{ padding: "0.45rem 0.75rem", fontSize: "0.7rem" }}
                      >
                        ✏️ Modificar Datos / Hora
                      </button>

                      {appt.status === "PENDIENTE_APROBACION" && (
                        <button
                          onClick={async () => {
                            const res = await fetch(`/api/appointments/${appt.id}`, {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ status: "ESPERANDO_ABONO" }),
                            });
                            const data = await res.json();
                            await loadAllData();
                            setNotificationBanner({
                              title: `Hora aprobada para ${appt.clientName}. Mensaje con datos de transferencia listo:`,
                              whatsappUrl: data.whatsappClientUrl,
                            });
                          }}
                          className="btn-gold"
                          style={{ padding: "0.45rem 0.75rem", fontSize: "0.7rem" }}
                        >
                          ✔ Aprobar y Pedir Abono
                        </button>
                      )}

                      {appt.status === "ESPERANDO_ABONO" && (
                        <button
                          onClick={async () => {
                            const res = await fetch(`/api/appointments/${appt.id}`, {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ status: "CONFIRMADA" }),
                            });
                            const data = await res.json();
                            await loadAllData();
                            setNotificationBanner({
                              title: `¡Pago confirmado para ${appt.clientName}! Agenda y Google Calendar listos:`,
                              whatsappUrl: data.whatsappClientUrl,
                              googleCalendarUrl: data.googleCalendarUrl,
                            });
                          }}
                          className="btn-gold"
                          style={{ padding: "0.45rem 0.75rem", fontSize: "0.7rem" }}
                        >
                          💳 Confirmar Pago y Enviar Agenda
                        </button>
                      )}

                      {isAdmin && (
                        <button
                          onClick={() => deleteAppointment(appt.id)}
                          style={{
                            background: "transparent",
                            border: "1px solid rgba(239, 68, 68, 0.3)",
                            color: "#f87171",
                            padding: "0.3rem 0.6rem",
                            borderRadius: "0.35rem",
                            fontSize: "0.65rem",
                            cursor: "pointer",
                          }}
                        >
                          Eliminar Cita
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* ── TAB 2: ALUMNAS JB ACADEMY (JACQUELINE + ADMIN) ────────────── */}
        {activeTab === "alumnas" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "#FFF" }}>
                  Alumnas Registradas ({students.length})
                </h2>
                <p style={{ fontSize: "0.78rem", color: "var(--white-65)" }}>
                  Puedes editar nombres, correos, claves personales o habilitar cursos adicionales en cualquier momento.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingStudent({
                    id: "",
                    name: "",
                    email: "",
                    accessKey: `JB-${Math.floor(1000 + Math.random() * 9000)}`,
                    enrolledCourses: [courses[0]?.slug || "visagismo-compas-aureo"],
                    completedLessons: {},
                    quizAttempts: {},
                    certificates: [],
                    createdAt: new Date().toISOString(),
                  });
                  setIsNewStudentModal(true);
                }}
                className="btn-gold"
                style={{ fontSize: "0.75rem" }}
              >
                + Matricular Nueva Alumna
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {students.map((st) => (
                <article key={st.id} className="minimal-card" style={{ padding: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <strong style={{ fontSize: "1rem", color: "#FFF" }}>{st.name}</strong>
                      <span style={{ fontSize: "0.75rem", color: "var(--white-65)" }}>({st.email})</span>
                    </div>
                    <p style={{ fontSize: "0.78rem", color: "var(--rose-light)", marginTop: "0.2rem" }}>
                      Clave personal de acceso: <code>{st.accessKey}</code>
                    </p>
                    <div style={{ fontSize: "0.74rem", color: "var(--white-65)", marginTop: "0.4rem" }}>
                      <strong>Cursos activos ({st.enrolledCourses.length}):</strong>{" "}
                      {st.enrolledCourses.map((slug) => {
                        const c = courses.find((item) => item.slug === slug);
                        return (
                          <span key={slug} style={{ display: "inline-block", background: "rgba(255,255,255,0.03)", padding: "0.15rem 0.45rem", borderRadius: "4px", margin: "0.15rem", border: "1px solid rgba(255,255,255,0.08)" }}>
                            {c?.title || slug}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      onClick={() => {
                        setEditingStudent({ ...st });
                        setIsNewStudentModal(false);
                      }}
                      className="btn-outline-gold"
                      style={{ fontSize: "0.72rem", padding: "0.45rem 0.85rem" }}
                    >
                      ✏️ Modificar Alumna / Cursos
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => deleteStudent(st.id)}
                        style={{
                          background: "transparent",
                          border: "1px solid rgba(239,68,68,0.3)",
                          color: "#f87171",
                          padding: "0.45rem 0.75rem",
                          borderRadius: "0.4rem",
                          fontSize: "0.72rem",
                          cursor: "pointer",
                        }}
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 3: GESTOR DE CURSOS (SOLO ADMIN) ───────────────────────── */}
        {activeTab === "cursos" && isAdmin && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "#FFF" }}>
                  Catálogo Dinámico de Cursos ({courses.length})
                </h2>
                <p style={{ fontSize: "0.78rem", color: "var(--white-65)" }}>
                  Crea nuevos cursos o edita precios y planes de estudio. Los cambios se reflejan de inmediato en la web.
                </p>
              </div>
              <button
                onClick={() =>
                  setEditingCourse({
                    slug: `curso-${Date.now()}`,
                    title: "",
                    subtitle: "",
                    priceClp: "$150.000 CLP",
                    priceNum: 150000,
                    level: "Profesional",
                    durationLabel: "4 clases en video + PDF",
                    description: "",
                    passingScore: 75,
                    lessons: [],
                    pdfs: [],
                    quiz: [],
                  })
                }
                className="btn-gold"
                style={{ fontSize: "0.75rem" }}
              >
                + Crear Nuevo Curso
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
              {courses.map((c) => (
                <div key={c.slug} className="minimal-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <span className="tag-luxury">{c.level}</span>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#FFF", marginBottom: "0.3rem" }}>
                      {c.title}
                    </h3>
                    <p style={{ fontSize: "0.8rem", color: "var(--white-65)", marginBottom: "0.75rem" }}>{c.subtitle}</p>
                    <p style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--rose-light)", marginBottom: "0.5rem" }}>
                      {c.priceClp}
                    </p>
                    <p style={{ fontSize: "0.72rem", color: "var(--white-40)" }}>
                      Slug: <code>{c.slug}</code> · {c.lessons?.length || 0} lecciones
                    </p>
                  </div>
                  <div style={{ marginTop: "1rem" }}>
                    <button
                      onClick={() => setEditingCourse({ ...c })}
                      className="btn-outline-gold"
                      style={{ width: "100%", fontSize: "0.72rem", padding: "0.5rem" }}
                    >
                      ✏️ Editar Curso &amp; Precios
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 4: CONFIGURACIÓN & PAGOS (SOLO ADMIN) ─────────────────── */}
        {activeTab === "config" && isAdmin && (
          <div className="minimal-card" style={{ maxWidth: "680px" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "var(--rose-light)", marginBottom: "0.4rem" }}>
              Datos Bancarios para Abonos de Transferencia
            </h2>
            <p style={{ fontSize: "0.78rem", color: "var(--white-65)", marginBottom: "1.5rem" }}>
              Estos son los datos que el sistema envía automáticamente por WhatsApp y Correo cuando Jacqueline aprueba una cita.
            </p>

            <form onSubmit={saveConfig}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.2rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                    Banco:
                  </label>
                  <input
                    className="input-luxury"
                    value={crmConfig.bankName}
                    onChange={(e) => setCrmConfig({ ...crmConfig, bankName: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                    Tipo de Cuenta:
                  </label>
                  <input
                    className="input-luxury"
                    value={crmConfig.accountType}
                    onChange={(e) => setCrmConfig({ ...crmConfig, accountType: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                    N° de Cuenta:
                  </label>
                  <input
                    className="input-luxury"
                    value={crmConfig.accountNumber}
                    onChange={(e) => setCrmConfig({ ...crmConfig, accountNumber: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                    RUT Titular:
                  </label>
                  <input
                    className="input-luxury"
                    value={crmConfig.rut}
                    onChange={(e) => setCrmConfig({ ...crmConfig, rut: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                    Nombre del Titular:
                  </label>
                  <input
                    className="input-luxury"
                    value={crmConfig.holder}
                    onChange={(e) => setCrmConfig({ ...crmConfig, holder: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.3rem" }}>
                    Correo de Notificaciones:
                  </label>
                  <input
                    type="email"
                    className="input-luxury"
                    value={crmConfig.email}
                    onChange={(e) => setCrmConfig({ ...crmConfig, email: e.target.value })}
                  />
                </div>
              </div>

              <button type="submit" className="btn-gold" style={{ fontSize: "0.75rem" }}>
                Guardar Configuración
              </button>
            </form>
          </div>
        )}

        {/* ── MODAL 1: MODIFICAR CITA ──────────────────────────────────── */}
        {editingAppt && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "1rem" }}>
            <form onSubmit={saveAppointmentChanges} className="minimal-card" style={{ maxWidth: "560px", width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "#FFF" }}>
                  Modificar Cita (ID {editingAppt.id})
                </h3>
                <button type="button" onClick={() => setEditingAppt(null)} style={{ background: "none", border: 0, color: "#FFF", fontSize: "1.2rem", cursor: "pointer" }}>&times;</button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem", marginBottom: "1rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Nombre Clienta:</label>
                  <input required className="input-luxury" value={editingAppt.clientName} onChange={(e) => setEditingAppt({ ...editingAppt, clientName: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Teléfono / WhatsApp:</label>
                  <input required className="input-luxury" value={editingAppt.clientPhone} onChange={(e) => setEditingAppt({ ...editingAppt, clientPhone: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Correo:</label>
                  <input type="email" required className="input-luxury" value={editingAppt.clientEmail} onChange={(e) => setEditingAppt({ ...editingAppt, clientEmail: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Sede:</label>
                  <select className="input-luxury" value={editingAppt.sede} onChange={(e) => setEditingAppt({ ...editingAppt, sede: e.target.value as SedeType })}>
                    <option value="Providencia, Santiago">Providencia, Santiago</option>
                    <option value="Antofagasta">Antofagasta</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Fecha:</label>
                  <input type="date" required className="input-luxury" value={editingAppt.date} onChange={(e) => setEditingAppt({ ...editingAppt, date: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Hora:</label>
                  <input type="time" required className="input-luxury" value={editingAppt.time} onChange={(e) => setEditingAppt({ ...editingAppt, time: e.target.value })} />
                </div>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Estado de la Cita:</label>
                <select className="input-luxury" value={editingAppt.status} onChange={(e) => setEditingAppt({ ...editingAppt, status: e.target.value as AppointmentStatus })}>
                  {Object.entries(STATUS_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Notas Internas (para Jacqueline):</label>
                <textarea className="input-luxury" rows={2} value={editingAppt.notes || ""} onChange={(e) => setEditingAppt({ ...editingAppt, notes: e.target.value })} />
              </div>

              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button type="submit" className="btn-gold" style={{ flex: 1, fontSize: "0.75rem" }}>Guardar Cambios</button>
                <button type="button" onClick={() => setEditingAppt(null)} className="btn-outline-gold" style={{ fontSize: "0.75rem" }}>Cancelar</button>
              </div>
            </form>
          </div>
        )}

        {/* ── MODAL 2: MODIFICAR / CREAR ALUMNA ───────────────────────── */}
        {editingStudent && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "1rem" }}>
            <form onSubmit={saveStudent} className="minimal-card" style={{ maxWidth: "540px", width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "#FFF" }}>
                  {isNewStudentModal ? "Matricular Nueva Alumna" : `Modificar Alumna (${editingStudent.name})`}
                </h3>
                <button type="button" onClick={() => setEditingStudent(null)} style={{ background: "none", border: 0, color: "#FFF", fontSize: "1.2rem", cursor: "pointer" }}>&times;</button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "1rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Nombre Completo:</label>
                  <input required className="input-luxury" value={editingStudent.name} onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Correo Electrónico:</label>
                  <input type="email" required className="input-luxury" value={editingStudent.email} onChange={(e) => setEditingStudent({ ...editingStudent, email: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Clave Personal de Acceso:</label>
                  <input required className="input-luxury" value={editingStudent.accessKey} onChange={(e) => setEditingStudent({ ...editingStudent, accessKey: e.target.value })} />
                </div>
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.4rem" }}>Cursos Habilitados:</label>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", maxHeight: "180px", overflowY: "auto" }}>
                  {courses.map((c) => {
                    const checked = editingStudent.enrolledCourses.includes(c.slug);
                    return (
                      <label key={c.slug} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.78rem", color: "#FFF", background: "rgba(255,255,255,0.02)", padding: "0.4rem", borderRadius: "4px", cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setEditingStudent({ ...editingStudent, enrolledCourses: [...editingStudent.enrolledCourses, c.slug] });
                            } else {
                              setEditingStudent({ ...editingStudent, enrolledCourses: editingStudent.enrolledCourses.filter((s) => s !== c.slug) });
                            }
                          }}
                        />
                        <span>{c.title} ({c.priceClp})</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button type="submit" className="btn-gold" style={{ flex: 1, fontSize: "0.75rem" }}>Guardar Alumna</button>
                <button type="button" onClick={() => setEditingStudent(null)} className="btn-outline-gold" style={{ fontSize: "0.75rem" }}>Cancelar</button>
              </div>
            </form>
          </div>
        )}

        {/* ── MODAL 3: CREAR / EDITAR CURSO (SOLO ADMIN) ─────────────── */}
        {editingCourse && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "1rem" }}>
            <form onSubmit={saveCourse} className="minimal-card" style={{ maxWidth: "560px", width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "#FFF" }}>
                  Editor de Curso (JB Academy)
                </h3>
                <button type="button" onClick={() => setEditingCourse(null)} style={{ background: "none", border: 0, color: "#FFF", fontSize: "1.2rem", cursor: "pointer" }}>&times;</button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "1.25rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Título del Curso:</label>
                  <input required className="input-luxury" value={editingCourse.title || ""} onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Subtítulo:</label>
                  <input className="input-luxury" value={editingCourse.subtitle || ""} onChange={(e) => setEditingCourse({ ...editingCourse, subtitle: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Slug URL (identificador único sin espacios):</label>
                  <input required className="input-luxury" value={editingCourse.slug || ""} onChange={(e) => setEditingCourse({ ...editingCourse, slug: e.target.value })} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Precio visible (CLP):</label>
                    <input required className="input-luxury" value={editingCourse.priceClp || ""} onChange={(e) => setEditingCourse({ ...editingCourse, priceClp: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Nivel:</label>
                    <input className="input-luxury" value={editingCourse.level || "Profesional"} onChange={(e) => setEditingCourse({ ...editingCourse, level: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", color: "var(--rose-light)", marginBottom: "0.2rem" }}>Descripción breve:</label>
                  <textarea className="input-luxury" rows={2} value={editingCourse.description || ""} onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })} />
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button type="submit" className="btn-gold" style={{ flex: 1, fontSize: "0.75rem" }}>Guardar Curso</button>
                <button type="button" onClick={() => setEditingCourse(null)} className="btn-outline-gold" style={{ fontSize: "0.75rem" }}>Cancelar</button>
              </div>
            </form>
          </div>
        )}

        {/* ── MODAL 4: NUEVA CITA MANUAL ───────────────────────────────── */}
        {showNewApptModal && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "1rem" }}>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await fetch("/api/appointments", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(newAppt),
                });
                if (res.ok) {
                  setShowNewApptModal(false);
                  await loadAllData();
                } else {
                  const d = await res.json();
                  alert(d.error || "No se pudo crear la cita.");
                }
              }}
              className="minimal-card"
              style={{ maxWidth: "540px", width: "100%", maxHeight: "90vh", overflowY: "auto" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "#FFF" }}>
                  Agendar Nueva Clienta Manualmente
                </h3>
                <button type="button" onClick={() => setShowNewApptModal(false)} style={{ background: "none", border: 0, color: "#FFF", fontSize: "1.2rem", cursor: "pointer" }}>&times;</button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem", marginBottom: "1rem" }}>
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

              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button type="submit" className="btn-gold" style={{ flex: 1, fontSize: "0.75rem" }}>Confirmar y Guardar</button>
                <button type="button" onClick={() => setShowNewApptModal(false)} className="btn-outline-gold" style={{ fontSize: "0.75rem" }}>Cancelar</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
