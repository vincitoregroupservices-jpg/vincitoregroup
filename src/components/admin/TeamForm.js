"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { Btn, Card, Field, Input, Toggle } from "./ui";
import { SingleMediaInput } from "./MediaInputs";

export default function TeamForm({ member }) {
  const router = useRouter();
  const isEdit = Boolean(member?.id);
  const [form, setForm] = useState({
    name: member?.name ?? "",
    role: member?.role ?? "",
    image: member?.image ?? "",
    sortOrder: member?.sortOrder ?? 0,
    published: member?.published ?? true,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    try {
      const res = await fetch(isEdit ? `/api/admin/team/${member.id}` : "/api/admin/team", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(data.fields || {});
        toast.error(data.error || "Save failed");
        return;
      }
      toast.success(isEdit ? "Team member updated" : "Team member added");
      router.push("/admin/team");
      router.refresh();
    } catch {
      toast.error("Network error — please try again");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl flex flex-col gap-6">
      <Card title="Team member">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Name *" error={errors.name}>
            <Input value={form.name} onChange={(e) => set("name", e.target.value)} required placeholder="Mr. Jems Patoliya" />
          </Field>
          <Field label="Role *" error={errors.role}>
            <Input value={form.role} onChange={(e) => set("role", e.target.value)} required placeholder="Director" />
          </Field>
          <Field label="Sort order" hint="Lower shows first" error={errors.sortOrder}>
            <Input type="number" min={0} value={form.sortOrder} onChange={(e) => set("sortOrder", e.target.value)} />
          </Field>
        </div>
        <Field label="Photo" hint="Square images look best" error={errors.image}>
          <SingleMediaInput value={form.image} onChange={(v) => set("image", v)} folder="team" />
        </Field>
        <Toggle
          checked={form.published}
          onChange={(v) => set("published", v)}
          label={form.published ? "Visible on the About page" : "Hidden"}
        />
      </Card>
      <div className="flex justify-end gap-3">
        <Link href="/admin/team">
          <Btn type="button" variant="ghost">Cancel</Btn>
        </Link>
        <Btn type="submit" disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save changes" : "Add member"}
        </Btn>
      </div>
    </form>
  );
}
