"use client";

interface SubmitButtonProps {
  onSubmit: () => void;
  isSubmitting: boolean;
  isSuccess: boolean;
}

export default function SubmitButton({
  onSubmit,
  isSubmitting,
  isSuccess,
}: SubmitButtonProps) {
  if (isSuccess) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl bg-green-600/15 px-6 py-5 text-center md:py-8">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-10 w-10 text-green-500 md:h-12 md:w-12">
          <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
        </svg>
        <p className="text-lg font-bold text-green-500 md:text-xl">
          Evidencia recibida. Gracias por reportar.
        </p>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onSubmit}
      disabled={isSubmitting}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-4 text-lg font-bold text-white shadow-lg shadow-gold/30 transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 md:py-5 md:text-xl"
    >
      {isSubmitting && (
        <svg
          className="h-5 w-5 animate-spin text-white md:h-6 md:w-6"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {isSubmitting ? "Subiendo evidencia..." : "Enviar Reporte"}
    </button>
  );
}