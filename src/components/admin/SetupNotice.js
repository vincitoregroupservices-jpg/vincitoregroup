export default function SetupNotice({ db, cloudinary }) {
  if (db && cloudinary) return null;
  return (
    <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
      <p className="font-semibold mb-1">Setup incomplete</p>
      <ul className="list-disc ml-5">
        {!db && <li><code>DATABASE_URL</code> is missing — saving is disabled.</li>}
        {!cloudinary && (
          <li>
            <code>CLOUDINARY_CLOUD_NAME</code> / <code>CLOUDINARY_API_KEY</code> /{" "}
            <code>CLOUDINARY_API_SECRET</code> are missing — uploads are disabled.
          </li>
        )}
      </ul>
    </div>
  );
}
