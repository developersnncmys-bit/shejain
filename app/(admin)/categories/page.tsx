"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { categories as seed, ServiceCategory } from "@/lib/mockData";
import {
  Edit3,
  Plus,
  Trash2,
  X,
  Wrench,
  Zap,
  Snowflake,
  Fan,
  Droplets,
  ShowerHead,
  Hammer,
  Paintbrush,
  Bug,
  Sparkles,
  Bath,
  Sofa,
  Scissors,
  Palette,
  HandHeart,
  Shirt,
  Car,
  ChefHat,
  Brush,
  CarFront,
  Plug,
  BookOpen,
  Package,
} from "lucide-react";

const iconRegistry: Record<string, React.ElementType> = {
  Wrench,
  Zap,
  Snowflake,
  Fan,
  Droplets,
  ShowerHead,
  Hammer,
  Paintbrush,
  Bug,
  Sparkles,
  Bath,
  Sofa,
  Scissors,
  Palette,
  HandHeart,
  Shirt,
  Car,
  ChefHat,
  Brush,
  CarFront,
  Plug,
  BookOpen,
  Package,
};

const iconChoices = Object.keys(iconRegistry);

const idToIconName: Record<string, string> = {
  "SC-1": "Wrench",
  "SC-2": "Zap",
  "SC-3": "Snowflake",
  "SC-4": "Fan",
  "SC-5": "Droplets",
  "SC-6": "ShowerHead",
  "SC-7": "Hammer",
  "SC-8": "Paintbrush",
  "SC-9": "Bug",
  "SC-10": "Sparkles",
  "SC-11": "Bath",
  "SC-12": "Sofa",
  "SC-13": "Scissors",
  "SC-14": "Palette",
  "SC-15": "HandHeart",
  "SC-16": "Shirt",
  "SC-17": "Car",
  "SC-18": "ChefHat",
  "SC-19": "Brush",
  "SC-20": "CarFront",
  "SC-21": "Plug",
  "SC-22": "BookOpen",
};

function resolveIcon(c: { id: string; icon: string }): React.ElementType {
  return (
    iconRegistry[c.icon] ?? iconRegistry[idToIconName[c.id]] ?? Package
  );
}

function resolveIconName(c: { id: string; icon: string }): string {
  if (iconRegistry[c.icon]) return c.icon;
  return idToIconName[c.id] ?? "Package";
}

type Draft = {
  id?: string;
  name: string;
  icon: string;
  description: string;
  minPrice: number;
  maxPrice: number;
  active: boolean;
};

const empty: Draft = {
  name: "",
  icon: "Wrench",
  description: "",
  minPrice: 0,
  maxPrice: 0,
  active: true,
};

export default function CategoriesPage() {
  const [list, setList] = useState<ServiceCategory[]>(seed);
  const [editing, setEditing] = useState<Draft | null>(null);

  const toggleActive = (id: string) => {
    setList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  const handleSave = () => {
    if (!editing) return;
    if (!editing.name.trim()) return;
    if (editing.maxPrice > 0 && editing.minPrice > editing.maxPrice) return;
    if (editing.id) {
      setList((prev) =>
        prev.map((c) =>
          c.id === editing.id
            ? { ...c, ...editing, id: editing.id! }
            : c
        )
      );
    } else {
      const newId = `SC-${list.length + 1}`;
      setList((prev) => [
        ...prev,
        { ...editing, id: newId, vendorCount: 0, bookingCount: 0 },
      ]);
    }
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this service category? Customers will no longer see it.")) return;
    setList((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div>
      <PageHeader
        title="Service Categories"
        subtitle={`${list.length} categories. Customers see active categories in the app.`}
        action={
          <button onClick={() => setEditing({ ...empty })} className="btn-primary">
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {list.map((c) => {
          const Icon = resolveIcon(c);
          return (
          <div key={c.id} className="card p-5 flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-brand-50 text-brand-600 inline-grid place-items-center">
                <Icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={c.active}
                  onChange={() => toggleActive(c.id)}
                  className="sr-only peer"
                />
                <div className="relative w-9 h-5 bg-gray-200 peer-checked:bg-brand-600 rounded-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition peer-checked:after:translate-x-4" />
              </label>
            </div>
            <h3 className="text-sm font-semibold text-gray-900">{c.name}</h3>
            <p className="text-xs text-gray-500 mt-1 flex-1">{c.description}</p>
            <div className="text-xs text-gray-600 mt-3">
              ₹{c.minPrice.toLocaleString("en-IN")} – ₹{c.maxPrice.toLocaleString("en-IN")}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-gray-500">
              <div>
                <div className="font-medium text-gray-900">{c.bookingCount}</div>
                <div>bookings</div>
              </div>
              <div>
                <div className="font-medium text-gray-900">{c.vendorCount}</div>
                <div>vendors</div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() =>
                  setEditing({
                    id: c.id,
                    name: c.name,
                    icon: resolveIconName(c),
                    description: c.description,
                    minPrice: c.minPrice,
                    maxPrice: c.maxPrice,
                    active: c.active,
                  })
                }
                className="btn-secondary flex-1 text-xs px-3 py-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(c.id)}
                className="btn-secondary text-xs px-3 py-1.5 hover:!bg-red-50 hover:!text-red-700 hover:!border-red-200"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          );
        })}
      </div>

      {editing && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-black/40 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md flex flex-col max-h-[92vh]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 shrink-0">
              <h3 className="text-sm font-semibold text-gray-900">
                {editing.id ? "Edit Category" : "Add Category"}
              </h3>
              <button onClick={() => setEditing(null)} className="p-1 rounded hover:bg-gray-100">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <div className="p-4 space-y-3 overflow-y-auto">
              <div>
                <label className="label !mb-1 text-xs">Name</label>
                <input
                  type="text"
                  className="input py-2 text-sm"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  placeholder="e.g. AC Repair"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="label !mb-0 text-xs">Icon</label>
                  <span className="text-[11px] text-gray-500">
                    {editing.icon}
                  </span>
                </div>
                <div className="grid grid-cols-10 gap-1 p-1.5 rounded-lg border border-gray-200 bg-gray-50">
                  {iconChoices.map((name) => {
                    const IconCmp = iconRegistry[name];
                    const selected = editing.icon === name;
                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setEditing({ ...editing, icon: name })}
                        title={name}
                        className={
                          "w-7 h-7 grid place-items-center rounded-md transition " +
                          (selected
                            ? "bg-brand-600 text-white shadow-sm shadow-brand-600/30"
                            : "bg-white text-gray-600 border border-gray-100 hover:bg-brand-50 hover:text-brand-700")
                        }
                      >
                        <IconCmp className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="label !mb-1 text-xs">Description</label>
                <textarea
                  rows={2}
                  className="input py-2 text-sm resize-none"
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  placeholder="Short summary customers see"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="label !mb-1 text-xs">Min Price (₹)</label>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={50}
                    placeholder="0"
                    className="input py-2 text-sm"
                    value={editing.minPrice === 0 ? "" : editing.minPrice}
                    onWheel={(e) => e.currentTarget.blur()}
                    onChange={(e) => {
                      const v = e.target.value;
                      setEditing({
                        ...editing,
                        minPrice: v === "" ? 0 : Math.max(0, Number(v)),
                      });
                    }}
                  />
                </div>
                <div>
                  <label className="label !mb-1 text-xs">Max Price (₹)</label>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={50}
                    placeholder="0"
                    className="input py-2 text-sm"
                    value={editing.maxPrice === 0 ? "" : editing.maxPrice}
                    onWheel={(e) => e.currentTarget.blur()}
                    onChange={(e) => {
                      const v = e.target.value;
                      setEditing({
                        ...editing,
                        maxPrice: v === "" ? 0 : Math.max(0, Number(v)),
                      });
                    }}
                  />
                </div>
              </div>
              {editing.maxPrice > 0 &&
                editing.minPrice > editing.maxPrice && (
                  <p className="text-[11px] text-red-600 -mt-1">
                    Max price must be ≥ min price.
                  </p>
                )}
              <label className="flex items-center gap-2 text-xs text-gray-700 pt-1">
                <input
                  type="checkbox"
                  checked={editing.active}
                  onChange={(e) =>
                    setEditing({ ...editing, active: e.target.checked })
                  }
                />
                Active (visible to customers)
              </label>
            </div>
            <div className="flex justify-end gap-2 px-4 py-3 border-t border-gray-200 shrink-0">
              <button
                onClick={() => setEditing(null)}
                className="btn-secondary !py-1.5 !px-3 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={
                  !editing.name.trim() ||
                  (editing.maxPrice > 0 && editing.minPrice > editing.maxPrice)
                }
                className="btn-primary !py-1.5 !px-3 text-xs"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
