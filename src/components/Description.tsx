"use client";

interface DescriptionProps {
  value: string;
  onChange: (value: string) => void;
}

export default function Description({ value, onChange }: DescriptionProps) {
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold text-text md:text-xl">Descripción</h2>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe brevemente lo que está sucediendo..."
        rows={4}
        className="w-full resize-none rounded-xl border border-nav-border bg-gray-custom px-4 py-3 text-text placeholder:text-text/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold md:text-base"
      />
    </div>
  );
}