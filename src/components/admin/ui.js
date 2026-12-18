"use client";

export function Card({ title, description, children, actions }) {
  return (
    <section className="bg-white rounded-xl border border-gold-light shadow-sm">
      {(title || actions) && (
        <header className="flex items-start justify-between gap-4 px-5 pt-5">
          <div>
            {title && <h2 className="text-lg font-semibold text-black-2">{title}</h2>}
            {description && (
              <p className="text-sm text-black-3/70 mt-0.5">{description}</p>
            )}
          </div>
          {actions}
        </header>
      )}
      <div className="p-5 flex flex-col gap-4">{children}</div>
    </section>
  );
}

export function Field({ label, hint, error, children, className = "" }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label && <span className="text-sm font-medium text-black-2">{label}</span>}
      {children}
      {hint && !error && <span className="text-xs text-black-3/60">{hint}</span>}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

const inputCls =
  "w-full rounded-lg border border-gold-light bg-gold-lighter/40 px-3 py-2 text-black-2 outline-none focus:border-gold-dark focus:ring-2 focus:ring-gold/40 disabled:opacity-60";

export function Input({ className = "", ...props }) {
  return <input className={`${inputCls} ${className}`} {...props} />;
}

export function Textarea({ className = "", rows = 3, ...props }) {
  return <textarea rows={rows} className={`${inputCls} ${className}`} {...props} />;
}

export function Select({ className = "", children, ...props }) {
  return (
    <select className={`${inputCls} ${className}`} {...props}>
      {children}
    </select>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <label className="inline-flex items-center gap-3 cursor-pointer select-none">
      <span
        className={`relative h-6 w-11 rounded-full transition-colors ${
          checked ? "bg-gold-dark" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="text-sm text-black-2">{label}</span>
    </label>
  );
}

export function Btn({ variant = "primary", className = "", children, ...props }) {
  const styles = {
    primary: "bg-gold-dark text-white hover:bg-gold-darker",
    secondary: "bg-gold-light text-black-2 hover:bg-gold",
    ghost: "bg-transparent text-black-2 hover:bg-gold-lighter",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Checkboxes({ options, value, onChange }) {
  const toggle = (opt) =>
    onChange(value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt]);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const on = value.includes(opt);
        return (
          <button
            type="button"
            key={opt}
            onClick={() => toggle(opt)}
            className={`px-3 py-1.5 rounded-full text-sm border transition-colors cursor-pointer ${
              on
                ? "bg-gold-dark border-gold-dark text-white"
                : "bg-white border-gold-light text-black-2 hover:bg-gold-lighter"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
