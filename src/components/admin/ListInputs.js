"use client";
import { Btn, Input } from "./ui";

/** Editable ordered list of strings. */
export function StringListInput({ value, onChange, placeholder, addLabel = "Add item" }) {
  const update = (i, v) => onChange(value.map((x, k) => (k === i ? v : x)));
  const remove = (i) => onChange(value.filter((_, k) => k !== i));
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-2">
      {value.map((item, i) => (
        <div key={i} className="flex gap-2 items-center">
          <Input value={item} onChange={(e) => update(i, e.target.value)} placeholder={placeholder} />
          <IconBtn icon="arrow_upward" title="Move up" onClick={() => move(i, -1)} />
          <IconBtn icon="arrow_downward" title="Move down" onClick={() => move(i, 1)} />
          <IconBtn icon="close" title="Remove" danger onClick={() => remove(i)} />
        </div>
      ))}
      <div>
        <Btn type="button" variant="ghost" onClick={() => onChange([...value, ""])}>
          <span className="material-symbols-outlined text-base">add</span>
          {addLabel}
        </Btn>
      </div>
    </div>
  );
}

const COMMON_ICONS = [
  "fitness_center", "house", "sports_esports", "elderly", "park", "local_parking",
  "security", "business", "solar_power", "videocam", "battery_full", "child_friendly",
  "ev_station", "opacity", "door_front", "apartment", "plumbing", "elevator",
  "outdoor_grill", "fire_extinguisher", "wc", "celebration", "directions_run",
  "self_improvement", "child_care", "temple_buddhist", "pool", "gas_meter",
  "flash_on", "deck", "water", "sports_cricket", "menu_book", "kitchen",
  "theater_comedy", "local_car_wash", "school", "store", "light", "two_wheeler",
  "mail", "road", "stairs", "sports", "accessible", "directions_walk", "roller_skating",
];

/** Amenities: label + Material Symbols icon name with live preview. */
export function AmenitiesInput({ value, onChange }) {
  const update = (i, patch) => onChange(value.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const remove = (i) => onChange(value.filter((_, k) => k !== i));

  return (
    <div className="flex flex-col gap-2">
      <datalist id="amenity-icons">
        {COMMON_ICONS.map((i) => (
          <option key={i} value={i} />
        ))}
      </datalist>
      {value.map((a, i) => (
        <div key={i} className="flex gap-2 items-center">
          <span className="material-symbols-outlined w-8 text-center text-gold-dark" title={a.icon}>
            {a.icon || "help"}
          </span>
          <Input value={a.label} onChange={(e) => update(i, { label: e.target.value })} placeholder="Amenity (e.g. Gym)" />
          <Input
            value={a.icon}
            list="amenity-icons"
            onChange={(e) => update(i, { icon: e.target.value.trim() })}
            placeholder="icon (e.g. fitness_center)"
            className="max-w-[200px]"
          />
          <IconBtn icon="close" title="Remove" danger onClick={() => remove(i)} />
        </div>
      ))}
      <div className="flex items-center gap-3">
        <Btn type="button" variant="ghost" onClick={() => onChange([...value, { label: "", icon: "" }])}>
          <span className="material-symbols-outlined text-base">add</span>
          Add amenity
        </Btn>
        <a
          href="https://fonts.google.com/icons?icon.set=Material+Symbols"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-gold-dark underline"
        >
          Browse icon names
        </a>
      </div>
    </div>
  );
}

function IconBtn({ icon, title, onClick, danger }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`material-symbols-outlined shrink-0 rounded-md p-1.5 text-lg cursor-pointer ${
        danger ? "text-red-600 hover:bg-red-50" : "text-black-3 hover:bg-gold-lighter"
      }`}
    >
      {icon}
    </button>
  );
}
