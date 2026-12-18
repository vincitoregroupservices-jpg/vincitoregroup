"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function DeleteButton({ endpoint, label }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const handleDelete = async () => {
    if (
      !window.confirm(
        `Delete "${label}"?\n\nThis removes it from the website and deletes its uploaded media. This cannot be undone.`
      )
    )
      return;
    setBusy(true);
    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Delete failed");
      toast.success(`Deleted "${label}"`);
      router.refresh();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={busy}
      title="Delete"
      className="material-symbols-outlined rounded-md p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-50 cursor-pointer"
    >
      {busy ? "hourglass_empty" : "delete"}
    </button>
  );
}
