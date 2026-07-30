"use client";

import { FormEvent, useEffect, useState } from "react";

type Field = {
  name: string;
  label: string;
  source?: string;
  type?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
};

export default function SmartCrudPage({
  title,
  endpoint,
  fields,
  columns,
}: {
  title: string;
  endpoint: string;
  fields: Field[];
  columns: { key: string; label: string }[];
}) {
  const [rows, setRows] = useState<any[]>([]);
  const [opts, setOpts] = useState<any>({});
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});  

  function editRow(row: any) {
  setEditingId(row.id);

  const values: Record<string, any> = {};

  fields.forEach((field) => {
    values[field.name] = row[field.name] ?? "";
  });

  setFormData(values);
}

  async function load() {
    try {
      const [a, b] = await Promise.all([
        fetch(endpoint),
        fetch("/api/options"),
      ]);

      if (a.ok) {
        setRows(await a.json());
      }

      if (b.ok) {
        setOpts(await b.json());
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    load();
  }, [endpoint]);

  const val = (o: any, k: string) =>
    k.split(".").reduce((a, x) => a?.[x], o) ?? "—";

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const fd = new FormData(form);
    const body: any = {};

    fields.forEach((f) => {
      body[f.name] = fd.get(f.name);
    });

    setSaving(true);
    setMsg("");

    try {
      const r = await fetch(
  editingId ? `${endpoint}/${editingId}` : endpoint,
  {
    method: editingId ? "PUT" : "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(
      editingId ? formData : body
    ),
  }
);

      const d = await r.json();

      if (!r.ok) {
        setMsg(d.error || "Unable to save.");
        return;
      }

      setMsg("Saved successfully.");

      await load();

      form.reset();
    } catch (err) {
      console.error(err);
      setMsg("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const filteredRows = rows.filter((row) =>
  JSON.stringify(row).toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="admin-content">
      <div className="page-head">
  <div>
    <div className="eyebrow">SMART MANAGEMENT</div>
    <h1>{title}</h1>
    <p>Use readable selections instead of database IDs.</p>

    <input
      className="search-box"
      placeholder={`Search ${title}...`}
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>
</div>

      <div className="split-admin">
        <form className="admin-card form-grid" onSubmit={save}>
          <h3>Add {title.replace(/s$/, "")}</h3>

          {fields.map((f) => (
            <label key={f.name}>
              {f.label}

              {f.source || f.options ? (
                <select
  name={f.name}
  required={f.required}
  value={formData[f.name] ?? ""}
  onChange={(e) =>
    setFormData((prev) => ({
      ...prev,
      [f.name]: e.target.value,
    }))
  }
>
                  <option value="">Select</option>

                  {(f.source ? opts[f.source] || [] : f.options || []).map(
                    (o: any) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    )
                  )}
                </select>
              ) : (
<input
  name={f.name}
  type={f.type || "text"}
  required={f.required}
  value={formData[f.name] ?? ""}
  onChange={(e) =>
    setFormData((prev) => ({
      ...prev,
      [f.name]: e.target.value,
    }))
  }
/>
              )}
            </label>
          ))}

          {msg && <div className="form-message">{msg}</div>}

          <button
            className="btn btn-primary"
            type="submit"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </form>

        <div className="table-wrap">
          <table>
            <thead>
  <tr>
    {columns.map((c) => (
      <th key={c.key}>{c.label}</th>
    ))}

    <th>Actions</th>
  </tr>
</thead>
<tbody>
  {filteredRows.length > 0 ? (
    filteredRows.map((r, i) => (
      <tr key={r.id || i}>
        {columns.map((c) => (
          <td key={c.key}>{String(val(r, c.key))}</td>
        ))}

        <td>
          <button
            className="btn btn-secondary"
            onClick={() => editRow(r)}
          >
            Edit
          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td
        colSpan={columns.length + 1}
        style={{ textAlign: "center", padding: "20px" }}
      >
        No records found.
      </td>
    </tr>
  )}
</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
