"use client";

interface ActorIdentificationProps {
  canIdentify: boolean | null;
  onCanIdentifyChange: (value: boolean | null) => void;
  details: string;
  onDetailsChange: (value: string) => void;
}

export default function ActorIdentification({
  canIdentify,
  onCanIdentifyChange,
  details,
  onDetailsChange,
}: ActorIdentificationProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-text md:text-xl">
          ¿Pudiste identificar a los involucrados?
        </h2>
        <p className="text-sm text-text/60">(Opcional)</p>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <button
          type="button"
          onClick={() => onCanIdentifyChange(canIdentify === true ? null : true)}
          className={`flex-1 rounded-xl py-3.5 text-center text-sm font-semibold transition-all duration-200 md:text-base ${
            canIdentify === true
              ? "bg-gold text-white shadow-md shadow-gold/30"
              : "border border-nav-border bg-gray-custom text-text/60"
          }`}
        >
          Sí
        </button>
        <button
          type="button"
          onClick={() => onCanIdentifyChange(canIdentify === false ? null : false)}
          className={`flex-1 rounded-xl py-3.5 text-center text-sm font-semibold transition-all duration-200 md:text-base ${
            canIdentify === false
              ? "bg-gold text-white shadow-md shadow-gold/30"
              : "border border-nav-border bg-gray-custom text-text/60"
          }`}
        >
          No
        </button>
      </div>

      {canIdentify === true && (
        <div className="space-y-2 animate-fade-in-up">
          <label htmlFor="identificationDetails" className="block text-sm text-text/70">
            Detalles de identificación (ej. matrículas, insignias, nombres)
          </label>
          <input
            id="identificationDetails"
            type="text"
            value={details}
            onChange={(e) => onDetailsChange(e.target.value)}
            placeholder="Describe los detalles que pudiste observar..."
            className="w-full rounded-xl border border-nav-border bg-gray-custom px-4 py-3 text-sm text-text placeholder:text-text/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold md:text-base"
          />
        </div>
      )}
    </div>
  );
}