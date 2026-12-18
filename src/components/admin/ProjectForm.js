"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { Btn, Card, Checkboxes, Field, Input, Select, Textarea, Toggle } from "./ui";
import { GalleryInput, SingleMediaInput } from "./MediaInputs";
import { AmenitiesInput, StringListInput } from "./ListInputs";
import {
  PROJECT_INTERESTS,
  PROJECT_STATUSES,
  PROJECT_TYPES,
} from "@/lib/validation";

const EMPTY_HIGHLIGHT = { spaces: "", units: "", sizeRange: "", priceFrom: "" };

function slugify(s) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function initialState(p) {
  return {
    name: p?.name ?? "",
    slug: p?.slug ?? "",
    status: p?.status ?? "Under Construction",
    published: p?.published ?? true,
    sortOrder: p?.sortOrder ?? 0,
    review: p?.review ?? "",
    thumbnail: p?.thumbnail ?? "",
    thumbnail1: p?.thumbnail1 ?? "",
    thumbnail2: p?.thumbnail2 ?? "",
    gallery: p?.gallery ?? [],
    videos: p?.videos ?? [],
    brochure: p?.brochure ?? "",
    contact: p?.contact?.length ? p.contact : ["+919512808909"],
    interest: p?.interest ?? ["Buy", "Invest", "Lease"],
    type: p?.type ?? [],
    typeSummary: p?.typeSummary ?? [],
    locationAdvantages: p?.locationAdvantages ?? [],
    whyChoose: p?.whyChoose ?? [],
    amenities: p?.amenities ?? [],
    taglineQuote: p?.taglineQuote ?? "",
    taglineHeading: p?.taglineHeading ?? "",
    taglineDescription: p?.taglineDescription ?? "",
    location: p?.location ?? "",
    locationSummary: p?.locationSummary ?? "",
    locationLink: p?.locationLink ?? "",
    locationEmbed: p?.locationEmbed ?? "",
    lat: p?.lat ?? "",
    lng: p?.lng ?? "",
    hasResidential: p ? !!p.residential : true,
    residential: { ...EMPTY_HIGHLIGHT, ...(p?.residential || {}) },
    hasCommercial: p ? !!p.commercial : false,
    commercial: { ...EMPTY_HIGHLIGHT, ...(p?.commercial || {}) },
    card1Title: p?.card1Title ?? "Flat",
    card1Price: p?.card1Price ?? "",
    card1Size: p?.card1Size ?? "",
    card2Title: p?.card2Title ?? "",
    card2Price: p?.card2Price ?? "",
    card2Size: p?.card2Size ?? "",
    reraNumber: p?.reraNumber ?? "",
    reraLink: p?.reraLink ?? "",
    reraQr: p?.reraQr ?? "",
  };
}

function HighlightFields({ value, onChange, errors, prefix }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value });
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <Field label="Spaces" error={errors[`${prefix}.spaces`]}>
        <Input value={value.spaces} onChange={set("spaces")} placeholder="4 & 3 BHK Luxury Apartments" />
      </Field>
      <Field label="Units" error={errors[`${prefix}.units`]}>
        <Input value={value.units} onChange={set("units")} placeholder="70 Luxury Units" />
      </Field>
      <Field label="Size range" error={errors[`${prefix}.sizeRange`]}>
        <Input value={value.sizeRange} onChange={set("sizeRange")} placeholder="294 to 416 sq. yards" />
      </Field>
      <Field label="Price from" error={errors[`${prefix}.priceFrom`]}>
        <Input value={value.priceFrom} onChange={set("priceFrom")} placeholder="₹1.03* Cr." />
      </Field>
    </div>
  );
}

export default function ProjectForm({ project }) {
  const router = useRouter();
  const isEdit = Boolean(project?.id);
  const [form, setForm] = useState(() => initialState(project));
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const bind = (key) => ({
    value: form[key] ?? "",
    onChange: (e) => set(key, e.target.value),
  });

  const onNameChange = (e) => {
    const name = e.target.value;
    setForm((f) => ({ ...f, name, slug: slugTouched ? f.slug : slugify(name) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    const { hasResidential, hasCommercial, ...rest } = form;
    const payload = {
      ...rest,
      residential: hasResidential ? form.residential : null,
      commercial: hasCommercial ? form.commercial : null,
    };

    try {
      const res = await fetch(
        isEdit ? `/api/admin/projects/${project.id}` : "/api/admin/projects",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(data.fields || {});
        toast.error(data.error || "Save failed");
        if (data.fields) window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      toast.success(isEdit ? "Project updated" : "Project created");
      router.push("/admin/projects");
      router.refresh();
    } catch {
      toast.error("Network error — please try again");
    } finally {
      setSaving(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 pb-24">
      {errorCount > 0 && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Please fix {errorCount} field{errorCount > 1 ? "s" : ""}:
          <ul className="list-disc ml-5 mt-1">
            {Object.entries(errors).map(([k, v]) => (
              <li key={k}>
                <b>{k}</b>: {v}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Card title="Basics">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Project name *" error={errors.name}>
            <Input value={form.name} onChange={onNameChange} required placeholder="Vincitore Sky" />
          </Field>
          <Field label="URL slug *" hint={`/project/${form.slug || "…"}`} error={errors.slug}>
            <Input
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", e.target.value);
              }}
              required
              placeholder="vincitore-sky"
            />
          </Field>
          <Field label="Status" error={errors.status}>
            <Select {...bind("status")}>
              {PROJECT_STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Sort order" hint="Lower shows first" error={errors.sortOrder}>
              <Input type="number" min={0} {...bind("sortOrder")} />
            </Field>
            <Field label="Google review" error={errors.review}>
              <Input {...bind("review")} placeholder="4.8" />
            </Field>
          </div>
        </div>
        <Toggle
          checked={form.published}
          onChange={(v) => set("published", v)}
          label={form.published ? "Published — visible on the website" : "Draft — hidden from the website"}
        />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Interest">
            <Checkboxes options={PROJECT_INTERESTS} value={form.interest} onChange={(v) => set("interest", v)} />
          </Field>
          <Field label="Unit types" hint="Used by the type filter on /projects">
            <Checkboxes options={PROJECT_TYPES} value={form.type} onChange={(v) => set("type", v)} />
          </Field>
        </div>
        <Field label="Type summary lines" hint="Shown in the project hero, e.g. “4 BHK & 3 BHK Luxury Flats”">
          <StringListInput value={form.typeSummary} onChange={(v) => set("typeSummary", v)} addLabel="Add line" />
        </Field>
        <Field label="Contact numbers" hint="One number shows a call button, several open a picker">
          <StringListInput value={form.contact} onChange={(v) => set("contact", v)} placeholder="+919512808909" addLabel="Add number" />
        </Field>
      </Card>

      <Card title="Tagline">
        <Field label="Heading" error={errors.taglineHeading}>
          <Input {...bind("taglineHeading")} placeholder="Elevating Life Beyond the Skyline." />
        </Field>
        <Field label="Description" error={errors.taglineDescription}>
          <Textarea {...bind("taglineDescription")} />
        </Field>
        <Field label="Quote (CTA banner)" error={errors.taglineQuote}>
          <Input {...bind("taglineQuote")} />
        </Field>
      </Card>

      <Card title="Images & media" description="Uploads go to Cloudinary. Thumbnail is used on cards and the hero.">
        <div className="grid md:grid-cols-3 gap-6">
          <Field label="Main thumbnail" error={errors.thumbnail}>
            <SingleMediaInput value={form.thumbnail} onChange={(v) => set("thumbnail", v)} folder="projects" />
          </Field>
          <Field label="CTA background" error={errors.thumbnail1}>
            <SingleMediaInput value={form.thumbnail1} onChange={(v) => set("thumbnail1", v)} folder="projects" />
          </Field>
          <Field label="Location banner" error={errors.thumbnail2}>
            <SingleMediaInput value={form.thumbnail2} onChange={(v) => set("thumbnail2", v)} folder="projects" />
          </Field>
        </div>
        <Field label="Gallery" error={errors.gallery}>
          <GalleryInput value={form.gallery} onChange={(v) => set("gallery", v)} />
        </Field>
        <div className="grid md:grid-cols-2 gap-6">
          <Field label="Brochure (PDF)" error={errors.brochure}>
            <SingleMediaInput kind="pdf" value={form.brochure} onChange={(v) => set("brochure", v)} folder="brochures" />
          </Field>
          <Field label="YouTube videos" hint="Paste any YouTube link — it is converted to an embed URL" error={errors.videos}>
            <StringListInput value={form.videos} onChange={(v) => set("videos", v)} placeholder="https://youtu.be/…" addLabel="Add video" />
          </Field>
        </div>
      </Card>

      <Card title="Highlights" description="Residential / commercial details. The /projects category filter uses which ones are enabled.">
        <Toggle checked={form.hasResidential} onChange={(v) => set("hasResidential", v)} label="Residential" />
        {form.hasResidential && (
          <HighlightFields prefix="residential" errors={errors} value={form.residential} onChange={(v) => set("residential", v)} />
        )}
        <hr className="border-gold-light" />
        <Toggle checked={form.hasCommercial} onChange={(v) => set("hasCommercial", v)} label="Commercial" />
        {form.hasCommercial && (
          <HighlightFields prefix="commercial" errors={errors} value={form.commercial} onChange={(v) => set("commercial", v)} />
        )}
      </Card>

      <Card title="Listing card" description="Prices shown on the project card (home carousel and /projects). Leave price 2 empty to hide it.">
        <div className="grid sm:grid-cols-3 gap-4">
          <Field label="Category 1 title"><Input {...bind("card1Title")} placeholder="Flat" /></Field>
          <Field label="Category 1 price"><Input {...bind("card1Price")} placeholder="1.03* Cr." /></Field>
          <Field label="Category 1 size"><Input {...bind("card1Size")} placeholder="294 to 416 sq. yards" /></Field>
          <Field label="Category 2 title"><Input {...bind("card2Title")} placeholder="Shop" /></Field>
          <Field label="Category 2 price"><Input {...bind("card2Price")} placeholder="50* Lakh" /></Field>
          <Field label="Category 2 size"><Input {...bind("card2Size")} placeholder="736 to 2619 sq. ft" /></Field>
        </div>
      </Card>

      <Card title="Amenities">
        <AmenitiesInput value={form.amenities} onChange={(v) => set("amenities", v)} />
      </Card>

      <Card title="Location">
        <Field label="Full address" error={errors.location}>
          <Textarea rows={2} {...bind("location")} />
        </Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Area (short)" hint="Used for the location filter and cards" error={errors.locationSummary}>
            <Input {...bind("locationSummary")} placeholder="Hanspura" />
          </Field>
          <Field label="Google Maps link" error={errors.locationLink}>
            <Input {...bind("locationLink")} placeholder="https://maps.app.goo.gl/…" />
          </Field>
          <Field label="Latitude" hint="Pins the project on the home map" error={errors.lat}>
            <Input {...bind("lat")} inputMode="decimal" placeholder="23.0693" />
          </Field>
          <Field label="Longitude" error={errors.lng}>
            <Input {...bind("lng")} inputMode="decimal" placeholder="72.6804" />
          </Field>
        </div>
        <Field
          label="Google Maps embed URL"
          hint="Google Maps → Share → Embed a map → copy only the src=&quot;…&quot; URL"
          error={errors.locationEmbed}
        >
          <Input
            value={form.locationEmbed}
            onChange={(e) => {
              const v = e.target.value;
              const m = v.match(/src="([^"]+)"/);
              set("locationEmbed", m ? m[1] : v);
            }}
            placeholder="https://www.google.com/maps/embed?pb=…"
          />
        </Field>
        <Field label="Location advantages">
          <StringListInput value={form.locationAdvantages} onChange={(v) => set("locationAdvantages", v)} addLabel="Add advantage" />
        </Field>
        <Field label="Why choose this project?">
          <StringListInput value={form.whyChoose} onChange={(v) => set("whyChoose", v)} addLabel="Add reason" />
        </Field>
      </Card>

      <Card title="RERA" description="Leave the number empty to hide the RERA section.">
        <div className="grid md:grid-cols-3 gap-6">
          <Field label="RERA number" error={errors.reraNumber}>
            <Input {...bind("reraNumber")} placeholder="MAA10160" />
          </Field>
          <Field label="RERA link" error={errors.reraLink}>
            <Input {...bind("reraLink")} placeholder="https://gujrera.gujarat.gov.in/…" />
          </Field>
          <Field label="RERA QR code" error={errors.reraQr}>
            <SingleMediaInput value={form.reraQr} onChange={(v) => set("reraQr", v)} folder="rera" />
          </Field>
        </div>
      </Card>

      <div className="fixed bottom-0 left-0 right-0 lg:left-64 z-20 border-t border-gold-light bg-white/95 backdrop-blur px-6 py-3 flex justify-end gap-3">
        <Link href="/admin/projects">
          <Btn type="button" variant="ghost">Cancel</Btn>
        </Link>
        <Btn type="submit" disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save changes" : "Create project"}
        </Btn>
      </div>
    </form>
  );
}
