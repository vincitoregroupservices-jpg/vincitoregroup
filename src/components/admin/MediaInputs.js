"use client";
import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { Btn, Input } from "./ui";
import { ACCEPT, uploadToCloudinary } from "./upload";

function Spinner() {
  return (
    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
  );
}

/** Single image or PDF: preview, upload, replace, clear, or paste a URL. */
export function SingleMediaInput({ value, onChange, kind = "image", folder = "misc" }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      onChange(await uploadToCloudinary(file, { kind, folder }));
      toast.success("Uploaded");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        {kind === "image" ? (
          <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-gold-light bg-gold-lighter flex items-center justify-center">
            {value ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-gold-dark">image</span>
            )}
          </div>
        ) : (
          <div className="h-20 w-28 shrink-0 rounded-lg border border-gold-light bg-gold-lighter flex flex-col items-center justify-center text-xs text-gold-dark">
            <span className="material-symbols-outlined">picture_as_pdf</span>
            {value ? (
              <a href={value} target="_blank" rel="noreferrer" className="underline">
                Open
              </a>
            ) : (
              "No file"
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <Btn type="button" variant="secondary" disabled={busy} onClick={() => fileRef.current?.click()}>
            {busy ? <Spinner /> : <span className="material-symbols-outlined text-base">upload</span>}
            {value ? "Replace" : "Upload"}
          </Btn>
          {value && (
            <Btn type="button" variant="ghost" disabled={busy} onClick={() => onChange("")}>
              Remove
            </Btn>
          )}
        </div>
        <input ref={fileRef} type="file" accept={ACCEPT[kind]} className="hidden" onChange={handleFile} />
      </div>
      <Input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder="…or paste a URL / path (e.g. /projects/x.jpg)"
        className="text-xs"
      />
    </div>
  );
}

/** Ordered image gallery with multi-upload, reorder and remove. */
export function GalleryInput({ value, onChange, folder = "projects" }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(0);
  const [url, setUrl] = useState("");

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    setBusy(files.length);
    const results = await Promise.allSettled(
      files.map((f) => uploadToCloudinary(f, { kind: "image", folder }))
    );
    const ok = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
    results
      .filter((r) => r.status === "rejected")
      .forEach((r) => toast.error(r.reason.message));
    if (ok.length) {
      onChange([...value, ...ok]);
      toast.success(`${ok.length} image(s) uploaded`);
    }
    setBusy(0);
  };

  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-3">
      {value.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {value.map((src, i) => (
            <div key={`${src}-${i}`} className="group relative overflow-hidden rounded-lg border border-gold-light bg-gold-lighter">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-28 w-full object-cover" />
              <span className="absolute top-1 left-1 rounded bg-black/60 px-1.5 text-xs text-white">{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/60 p-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                <button type="button" onClick={() => move(i, -1)} className="material-symbols-outlined text-white text-lg cursor-pointer" title="Move left">chevron_left</button>
                <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} className="material-symbols-outlined text-red-300 text-lg cursor-pointer" title="Remove">delete</button>
                <button type="button" onClick={() => move(i, 1)} className="material-symbols-outlined text-white text-lg cursor-pointer" title="Move right">chevron_right</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-black-3/60">No images yet.</p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Btn type="button" variant="secondary" disabled={busy > 0} onClick={() => fileRef.current?.click()}>
          {busy ? <Spinner /> : <span className="material-symbols-outlined text-base">add_photo_alternate</span>}
          {busy ? `Uploading ${busy}…` : "Upload images"}
        </Btn>
        <input ref={fileRef} type="file" accept={ACCEPT.image} multiple className="hidden" onChange={handleFiles} />
        <div className="flex flex-1 min-w-[220px] gap-2">
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="…or add image URL" className="text-xs" />
          <Btn
            type="button"
            variant="ghost"
            onClick={() => {
              if (url.trim()) onChange([...value, url.trim()]);
              setUrl("");
            }}
          >
            Add
          </Btn>
        </div>
      </div>
    </div>
  );
}
