"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { AcademyCourse } from "@/lib/academy-data";
import type { StudentCertificate, StudentRecord } from "@/lib/academy-store";

export default function StudentPortalPage() {
  const [email, setEmail] = useState("");
  const [accessKey, setAccessKey] = useState("");
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [student, setStudent] = useState<StudentRecord | null>(null);
  const [courses, setCourses] = useState<AcademyCourse[]>([]);
  const [selectedCourseSlug, setSelectedCourseSlug] = useState<string>("");
  const [activeLessonId, setActiveLessonId] = useState<string>("");

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<{
    score: number;
    passed: boolean;
    passingScore: number;
    certificate?: StudentCertificate;
  } | null>(null);
  const [quizError, setQuizError] = useState("");

  const selectedCourse = courses.find((c) => c.slug === selectedCourseSlug);
  const activeLesson = selectedCourse?.lessons.find((l) => l.id === activeLessonId) || selectedCourse?.lessons[0];

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/academy/auth");
      if (res.ok) {
        const data = await res.json();
        setStudent(data.student);
        setCourses(data.courses);
        if (data.courses.length > 0) {
          setSelectedCourseSlug(data.courses[0].slug);
          if (data.courses[0].lessons.length > 0) {
            setActiveLessonId(data.courses[0].lessons[0].id);
          }
        }
      } else {
        setStudent(null);
      }
    } catch {
      setStudent(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setAuthError("");
    try {
      const res = await fetch("/api/academy/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, accessKey }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Error al ingresar.");
      } else {
        await checkAuth();
      }
    } catch {
      setAuthError("Error de conexión al iniciar sesión.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/academy/auth", { method: "DELETE" });
    setStudent(null);
    setCourses([]);
  };

  const markLessonComplete = async (courseSlug: string, lessonId: string) => {
    try {
      const res = await fetch("/api/academy/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug, lessonId }),
      });
      if (res.ok) {
        const data = await res.json();
        if (student) {
          setStudent({
            ...student,
            completedLessons: {
              ...student.completedLessons,
              [courseSlug]: data.completedLessons,
            },
          });
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleQuizSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) return;
    setQuizError("");
    try {
      const res = await fetch("/api/academy/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug: selectedCourse.slug,
          answers: quizAnswers,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setQuizError(data.error || "Error al evaluar el test.");
      } else {
        setQuizResult(data);
        if (student && data.certificate) {
          setStudent({
            ...student,
            certificates: [...student.certificates, data.certificate],
          });
        }
      }
    } catch {
      setQuizError("Error de conexión al enviar el test.");
    }
  };

  if (loading) {
    return (
      <section className="section-padding" style={{ paddingTop: "6rem", textAlign: "center" }}>
        <p className="text-dim">Cargando Portal de Alumnas...</p>
      </section>
    );
  }

  // Not logged in: Show Login Form
  if (!student) {
    return (
      <section className="section-padding" style={{ paddingTop: "5rem" }}>
        <div className="container" style={{ maxWidth: "460px" }}>
          <form onSubmit={handleLogin} className="minimal-card text-center" style={{ padding: "2.5rem 2rem" }}>
            <span className="tag-luxury">Portal Exclusivo · JB Academy</span>
            <h1 className="h2-editorial" style={{ marginBottom: "0.75rem", fontSize: "1.8rem" }}>
              Acceso a Alumnas
            </h1>
            <p style={{ fontSize: "0.85rem", color: "var(--white-65)", marginBottom: "1.75rem" }}>
              Ingresa con el correo y la clave personal única que te enviamos al inscribirte.
            </p>

            <div style={{ textAlign: "left", marginBottom: "1.2rem" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--rose-light)", marginBottom: "0.4rem" }}>
                Correo Electrónico
              </label>
              <input
                type="email"
                required
                placeholder="tu@correo.cl"
                className="input-luxury"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div style={{ textAlign: "left", marginBottom: "1.5rem" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--rose-light)", marginBottom: "0.4rem" }}>
                Clave Personal Única
              </label>
              <input
                type="password"
                required
                placeholder="Ej: JB-ALUMNA-2026"
                className="input-luxury"
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
              />
            </div>

            {authError && (
              <p style={{ color: "#f87171", fontSize: "0.82rem", marginBottom: "1.2rem", fontWeight: 600 }}>
                {authError}
              </p>
            )}

            <button type="submit" disabled={submitting} className="btn-gold" style={{ width: "100%", marginBottom: "1.2rem" }}>
              {submitting ? "Verificando..." : "Entrar a Mis Cursos"}
            </button>

            <div style={{ fontSize: "0.76rem", color: "var(--white-40)", borderTop: "1px solid var(--rose-border)", paddingTop: "1rem" }}>
              <p>Demo Alumna de prueba:</p>
              <p>Correo: <code>alumna@ejemplo.cl</code> | Clave: <code>JB-ALUMNA-2026</code></p>
            </div>
          </form>
        </div>
      </section>
    );
  }

  const completedList = selectedCourseSlug ? student.completedLessons[selectedCourseSlug] || [] : [];
  const totalLessons = selectedCourse?.lessons.length || 0;
  const progressPercent = totalLessons > 0 ? Math.round((completedList.length / totalLessons) * 100) : 0;
  const hasCertificate = student.certificates.find((c) => c.courseSlug === selectedCourseSlug);

  return (
    <section className="section-padding" style={{ paddingTop: "3rem" }}>
      <div className="container">
        {/* TOP BAR ALUMNA */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem", borderBottom: "1px solid var(--rose-border)", paddingBottom: "1.2rem" }}>
          <div>
            <span className="tag-luxury" style={{ marginBottom: "0.2rem" }}>Campus Virtual JB Academy</span>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "#FFF" }}>
              Bienvenida, {student.name}
            </h1>
            <p style={{ fontSize: "0.78rem", color: "var(--white-65)" }}>{student.email}</p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <Link href="/jb-academy" className="btn-outline-gold" style={{ fontSize: "0.75rem", padding: "0.5rem 1rem" }}>
              Ver Catálogo Completo
            </Link>
            <button onClick={handleLogout} className="btn-outline-gold" style={{ fontSize: "0.75rem", padding: "0.5rem 1rem", borderColor: "rgba(255,255,255,0.15)" }}>
              Cerrar Sesión
            </button>
          </div>
        </div>

        {courses.length === 0 ? (
          <div className="minimal-card text-center" style={{ padding: "3rem 1rem" }}>
            <p style={{ color: "var(--rose-light)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>
              No tienes cursos activos asignados.
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--white-65)", marginBottom: "1.5rem" }}>
              Contáctanos por WhatsApp para activar tus accesos de JB Academy.
            </p>
            <Link href="/jb-academy" className="btn-gold">
              Explorar Cursos
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "2rem" }}>
            {/* SIDEBAR: CURSOS Y CLASES */}
            <div>
              {/* SELECTOR DE CURSO */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: "var(--rose-light)", marginBottom: "0.4rem" }}>
                  Tus Cursos Matriculados:
                </label>
                <select
                  className="input-luxury"
                  value={selectedCourseSlug}
                  onChange={(e) => {
                    setSelectedCourseSlug(e.target.value);
                    const c = courses.find((item) => item.slug === e.target.value);
                    if (c && c.lessons.length > 0) setActiveLessonId(c.lessons[0].id);
                    setQuizResult(null);
                  }}
                >
                  {courses.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {selectedCourse && (
                <div className="minimal-card" style={{ padding: "1.2rem" }}>
                  <div style={{ marginBottom: "1.2rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", marginBottom: "0.3rem" }}>
                      <span style={{ color: "var(--white-90)" }}>Progreso del curso:</span>
                      <strong style={{ color: "var(--rose-light)" }}>{progressPercent}%</strong>
                    </div>
                    <div style={{ width: "100%", height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "999px", overflow: "hidden" }}>
                      <div
                        style={{
                          width: `${progressPercent}%`,
                          height: "100%",
                          background: "linear-gradient(90deg, var(--rose-gold), var(--rose-light))",
                          transition: "width 0.3s ease",
                        }}
                      />
                    </div>
                  </div>

                  <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--rose-light)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>
                    Clases en Video ({completedList.length}/{totalLessons})
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    {selectedCourse.lessons.map((lesson, idx) => {
                      const isDone = completedList.includes(lesson.id);
                      const isActive = activeLesson?.id === lesson.id;
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => setActiveLessonId(lesson.id)}
                          style={{
                            textAlign: "left",
                            padding: "0.6rem 0.75rem",
                            borderRadius: "0.45rem",
                            fontSize: "0.78rem",
                            border: isActive ? "1px solid var(--rose-border)" : "1px solid transparent",
                            background: isActive ? "var(--rose-gold-subtle)" : "transparent",
                            color: isActive ? "#FFF" : "var(--white-65)",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: "0.5rem" }}>
                            {idx + 1}. {lesson.title.replace(/Clase \d+:\s*/, "")}
                          </span>
                          <span style={{ fontSize: "0.75rem" }}>{isDone ? "✅" : "⏳"}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* MATERIAL PDF */}
                  <div style={{ marginTop: "1.5rem", borderTop: "1px solid var(--rose-border)", paddingTop: "1rem" }}>
                    <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--rose-light)", textTransform: "uppercase", marginBottom: "0.6rem" }}>
                      Material de Estudio PDF
                    </p>
                    {selectedCourse.pdfs.map((pdf) => (
                      <div key={pdf.id} style={{ fontSize: "0.76rem", color: "var(--white-90)", marginBottom: "0.5rem" }}>
                        📄 {pdf.title} <span style={{ color: "var(--white-40)" }}>({pdf.pages} págs)</span>
                      </div>
                    ))}
                  </div>

                  {/* CERTIFICADO EMITIDO SI YA ESTÁ APROBADO */}
                  {hasCertificate && (
                    <div style={{ marginTop: "1.5rem", borderTop: "1px solid var(--rose-border)", paddingTop: "1rem" }}>
                      <Link
                        href={`/verificar/${hasCertificate.code}`}
                        target="_blank"
                        className="btn-gold"
                        style={{ width: "100%", fontSize: "0.72rem", padding: "0.6rem 0.5rem" }}
                      >
                        🎓 Ver Certificado Oficial
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* MAIN VIEWER: VIDEO + PDF + TEST */}
            <div>
              {selectedCourse && activeLesson && (
                <>
                  <div className="minimal-card" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                      <div>
                        <span className="tag-luxury" style={{ marginBottom: "0.2rem" }}>{selectedCourse.title}</span>
                        <h2 style={{ fontSize: "1.25rem", color: "#FFF", fontWeight: 700 }}>
                          {activeLesson.title}
                        </h2>
                      </div>
                      <button
                        onClick={() => markLessonComplete(selectedCourse.slug, activeLesson.id)}
                        className={completedList.includes(activeLesson.id) ? "btn-outline-gold" : "btn-gold"}
                        style={{ fontSize: "0.75rem", padding: "0.5rem 1.1rem" }}
                      >
                        {completedList.includes(activeLesson.id) ? "✔ Clase Completada" : "Marcar como Vista"}
                      </button>
                    </div>

                    {/* REPRODUCTOR CON MARCA DE AGUA ANTI-ROBO */}
                    <div
                      onContextMenu={(e) => e.preventDefault()}
                      style={{
                        position: "relative",
                        paddingBottom: "56.25%",
                        height: 0,
                        borderRadius: "0.65rem",
                        overflow: "hidden",
                        background: "#000",
                        marginBottom: "1.25rem",
                        userSelect: "none",
                      }}
                    >
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${activeLesson.youtubeId}?rel=0&modestbranding=1`}
                        title={activeLesson.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
                      />

                      {/* Marca de agua dinámica de alumna */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: "12px",
                          right: "16px",
                          pointerEvents: "none",
                          fontSize: "0.7rem",
                          color: "rgba(255,255,255,0.45)",
                          background: "rgba(0,0,0,0.6)",
                          padding: "0.2rem 0.5rem",
                          borderRadius: "4px",
                          letterSpacing: "0.05em",
                        }}
                      >
                        JB Academy · Alumna: {student.name} ({student.email})
                      </div>
                    </div>

                    <p style={{ fontSize: "0.85rem", color: "var(--white-65)", lineHeight: 1.7 }}>
                      {activeLesson.summary}
                    </p>
                  </div>

                  {/* VISOR DE CONTENIDO DEL MATERIAL DE ESTUDIO */}
                  {selectedCourse.pdfs.length > 0 && (
                    <div className="minimal-card" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
                      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--rose-light)", marginBottom: "0.8rem" }}>
                        📖 Contenido Destacado del Material de Estudio
                      </h3>
                      {selectedCourse.pdfs.map((pdf) => (
                        <div key={pdf.id} style={{ background: "rgba(255,255,255,0.02)", padding: "1rem", borderRadius: "0.5rem", marginBottom: "0.75rem", border: "1px solid rgba(255,255,255,0.05)" }}>
                          <p style={{ fontWeight: 600, fontSize: "0.86rem", color: "#FFF", marginBottom: "0.5rem" }}>
                            {pdf.title}
                          </p>
                          <ul style={{ listStyle: "circle", paddingLeft: "1.25rem", fontSize: "0.8rem", color: "var(--white-65)", lineHeight: 1.8 }}>
                            {pdf.contentLines.map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* TEST ONLINE Y EMISIÓN DE CERTIFICADO */}
                  <div className="minimal-card" style={{ padding: "1.75rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
                      <div>
                        <span className="tag-luxury" style={{ marginBottom: "0.2rem" }}>Evaluación de Certificación</span>
                        <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#FFF" }}>
                          Test Final de {selectedCourse.title}
                        </h3>
                      </div>
                      <span className="pill-badge">
                        Aprobación con {selectedCourse.passingScore}%
                      </span>
                    </div>

                    {completedList.length < totalLessons ? (
                      <div style={{ background: "rgba(255,255,255,0.02)", padding: "1.25rem", borderRadius: "0.5rem", border: "1px solid var(--rose-border)", textAlign: "center" }}>
                        <p style={{ fontSize: "0.88rem", color: "var(--rose-light)", fontWeight: 600, marginBottom: "0.3rem" }}>
                          🔒 Test Bloqueado
                        </p>
                        <p style={{ fontSize: "0.8rem", color: "var(--white-65)" }}>
                          Debes marcar como completadas las {totalLessons} clases en video para habilitar el examen final y obtener tu certificado. (Llevas {completedList.length}/{totalLessons}).
                        </p>
                      </div>
                    ) : (
                      <>
                        {quizResult && (
                          <div
                            style={{
                              padding: "1.25rem",
                              borderRadius: "0.5rem",
                              marginBottom: "1.5rem",
                              background: quizResult.passed ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)",
                              border: `1px solid ${quizResult.passed ? "#10b981" : "#ef4444"}`,
                            }}
                          >
                            <p style={{ fontWeight: 700, fontSize: "1rem", color: quizResult.passed ? "#10b981" : "#ef4444", marginBottom: "0.4rem" }}>
                              {quizResult.passed ? "🎉 ¡Felicitaciones! Has aprobado el test" : "Aún no alcanzas el puntaje de aprobación"}
                            </p>
                            <p style={{ fontSize: "0.82rem", color: "var(--white-90)" }}>
                              Obtuviste un <strong>{quizResult.score}%</strong> (Mínimo requerido: {quizResult.passingScore}%).
                            </p>
                            {quizResult.certificate && (
                              <div style={{ marginTop: "1rem" }}>
                                <Link
                                  href={`/verificar/${quizResult.certificate.code}`}
                                  target="_blank"
                                  className="btn-gold"
                                  style={{ fontSize: "0.8rem", padding: "0.6rem 1.25rem" }}
                                >
                                  🎓 Descargar / Ver Certificado Oficial (Código: {quizResult.certificate.code})
                                </Link>
                              </div>
                            )}
                          </div>
                        )}

                        <form onSubmit={handleQuizSubmit}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "1.5rem" }}>
                            {selectedCourse.quiz.map((q, qIndex) => (
                              <div key={q.id} style={{ background: "rgba(255,255,255,0.02)", padding: "1rem", borderRadius: "0.5rem", border: "1px solid rgba(255,255,255,0.06)" }}>
                                <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "#FFF", marginBottom: "0.75rem" }}>
                                  {qIndex + 1}. {q.question}
                                </p>
                                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                                  {q.options.map((opt, optIndex) => (
                                    <label
                                      key={optIndex}
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.6rem",
                                        fontSize: "0.82rem",
                                        color: "var(--white-90)",
                                        cursor: "pointer",
                                        padding: "0.4rem 0.6rem",
                                        borderRadius: "0.35rem",
                                        background: quizAnswers[q.id] === optIndex ? "var(--rose-gold-subtle)" : "transparent",
                                      }}
                                    >
                                      <input
                                        type="radio"
                                        name={q.id}
                                        required
                                        checked={quizAnswers[q.id] === optIndex}
                                        onChange={() =>
                                          setQuizAnswers({ ...quizAnswers, [q.id]: optIndex })
                                        }
                                      />
                                      <span>{opt}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>

                          {quizError && (
                            <p style={{ color: "#f87171", fontSize: "0.82rem", marginBottom: "1rem", fontWeight: 600 }}>
                              {quizError}
                            </p>
                          )}

                          <button type="submit" className="btn-gold" style={{ width: "100%" }}>
                            Enviar Examen y Calificar
                          </button>
                        </form>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
