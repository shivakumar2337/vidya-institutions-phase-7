"use client";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type Field={name:string;label:string;type?:string;required?:boolean;options?:{value:string;label:string}[]};
export default function CrudPage({
  title,
  subtitle,
  endpoint,
  fields,
  columns,
}: {
  title: string;
  subtitle: string;
  endpoint: string;
  fields: Field[];
  columns: { key: string; label: string }[];
}) {

const [rows, setRows] = useState<any[]>([]);
const [search, setSearch] = useState("");
const [open, setOpen] = useState(false);
const [message, setMessage] = useState("");
const [saving, setSaving] = useState(false);
const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});
const [passwordStrength, setPasswordStrength] = useState("");
const [capsLock, setCapsLock] = useState(false);
  async function load() {
  try {
    const r = await fetch(endpoint);

    if (!r.ok) {
      console.error("Failed to load:", endpoint);
      return;
    }

    const data = await r.json();
    setRows(data);
  } catch (err) {
    console.error(err);
    setMessage("Network error.");
  }
}
  useEffect(()=>{load()},[endpoint]);
  const shown=useMemo(()=>rows.filter(r=>JSON.stringify(r).toLowerCase().includes(search.toLowerCase())),[rows,search]);
  const value=(obj:any,key:string)=>key.split(".").reduce((a,k)=>a?.[k],obj) ?? "—";
 async function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  setMessage("");

  const form = e.currentTarget;

  const fd = new FormData(form);
  const body: any = {};

  fields.forEach((f) => {
    body[f.name] = fd.get(f.name);
  });

  setSaving(true);

  try {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await r.json();

    if (!r.ok) {
      setMessage(data.error || "Unable to save.");
      return;
    }

    setMessage("Saved successfully.");

await load();

setTimeout(() => {
  form.reset();
  setOpen(false);
  setMessage("");
}, 800);
  } catch (err) {
    console.error(err);
    setMessage("Network error. Please try again.");
  } finally {
    setSaving(false);
  }
}
 return (
  <div className="admin-content">
    <div className="page-head">
      <div>
        <div className="eyebrow">ADMIN MANAGEMENT</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <button
        className="btn btn-primary"
        onClick={() => setOpen(true)}
      >
        + Add {title.replace(/s$/, "")}
      </button>
    </div>

    <div className="toolbar">
     <input
  value={search}
  onChange={(e) => setSearch(e.target.value)}

        placeholder={`Search ${title.toLowerCase()}...`}
        />
      <span>{shown.length} records</span>
    </div>

    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {shown.map((r, i) => (
            <tr key={r.id || i}>
              {columns.map((c) => (
                <td key={c.key}>
                  {value(r, c.key)}
                </td>
              ))}
            </tr>
          ))}

          {!shown.length && (
            <tr>
              <td
                colSpan={columns.length}
                className="empty"
              >
                No records found. Add your first record.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {open && (
      <div
        className="modal-backdrop"
        onMouseDown={() => setOpen(false)}
      >
        <div
          className="modal"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <button
            className="close"
            onClick={() => setOpen(false)}
          >
            ×
          </button>

          <h2>
            Add {title.replace(/s$/, "")}
          </h2>

          <form
            onSubmit={submit}
            className="form-grid"
          >

{ fields.map((f) => (
  <label key={f.name}>
    {f.label}

    {f.options ? (
      <select name={f.name} required={f.required}>
        <option value="">Select</option>

        {f.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    ) : f.type === "password" ? (
      <div className="password-field">
       <input
  name={f.name}
  type={showPassword[f.name] ? "text" : "password"}
  required={f.required}
  onKeyUp={(e) =>
    setCapsLock(e.getModifierState("CapsLock"))
  }
  onChange={(e) => {
    const pwd = e.target.value;

    if (pwd.length < 6) {
      setPasswordStrength("Weak");
    } else if (pwd.length < 10) {
      setPasswordStrength("Medium");
    } else {
      setPasswordStrength("Strong");
    }
  }}
/>
{passwordStrength && (
  <div className="password-strength">
    Strength: {passwordStrength}
  </div>
)}

    <button
  type="button"
  className="password-toggle"
  aria-label={
    showPassword[f.name]
      ? "Hide password"
      : "Show password"
  }
  onClick={() =>
    setShowPassword((prev) => ({
      ...prev,
      [f.name]: !prev[f.name],
    }))
  }
>
  {showPassword[f.name] ? (
    <FaEyeSlash />
  ) : (
    <FaEye />
  )}
</button>
      </div>
    ) : (
      <input
        name={f.name}
        type={f.type || "text"}
        required={f.required}
      />
    )}
  </label>
))}
     
    {message && (
  <div className="form-message">{message}</div>
)}

<button
  className="btn btn-primary"
  type="submit"
  disabled={saving}
>
  {saving ? "Saving..." : "Save Record"}
</button>
</form>
</div>
</div>
)}
</div>
)}