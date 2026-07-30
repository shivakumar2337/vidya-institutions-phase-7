"use client";

import { useEffect, useState } from "react";

export default function SubmissionReview() {
  const [rows, setRows] = useState<any[]>([]);

  async function load() {
    const res = await fetch("/api/submissions");

    if (!res.ok) return;

    const data = await res.json();

    setRows(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function review(id: string, e: any) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    await fetch(`/api/submissions/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        score: form.get("score"),
        feedback: form.get("feedback"),
      }),
    });

    await load();
  }

  return (
    <div className="admin-content">
      <div className="page-head">
        <div>
          <div className="eyebrow">TRAINER / ADMIN</div>
          <h1>Submission Reviews</h1>
          <p>Score student work and provide feedback.</p>
        </div>
      </div>

      {rows.map((s) => (
        <div
          key={s.id}
          className="admin-card"
          style={{ marginBottom: 18 }}
        >
          <h3>{s.assignment.title}</h3>

          <p>
            <b>Student:</b> {s.enrollment.student.user.name}
            {" • "}
            <b>Status:</b> {s.status}
          </p>

          <p>{s.answerText || "No written answer."}</p>

          <form
            className="review-form"
            onSubmit={(e) => review(s.id, e)}
          >
            <input
              name="score"
              type="number"
              step="0.1"
              defaultValue={s.score ?? ""}
              placeholder="Score"
            />

            <input
              name="feedback"
              defaultValue={s.feedback ?? ""}
              placeholder="Feedback"
            />

            <button className="btn btn-primary">
              Save Review
            </button>
          </form>
        </div>
      ))}
    </div>
  );
}