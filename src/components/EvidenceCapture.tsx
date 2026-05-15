"use client";

import { useRef } from "react";

interface EvidenceCaptureProps {
  files: { id: string; file: File; preview: string }[];
  onFilesChange: (files: { id: string; file: File; preview: string }[]) => void;
  maxFiles?: number;
}

export default function EvidenceCapture({
  files,
  onFilesChange,
  maxFiles = 5,
}: EvidenceCaptureProps) {
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    const remaining = maxFiles - files.length;
    const filesToAdd = Array.from(selectedFiles).slice(0, remaining);

    const newFiles = filesToAdd.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file,
      preview: URL.createObjectURL(file),
    }));

    onFilesChange([...files, ...newFiles]);

    e.target.value = "";
  };

  const removeFile = (id: string) => {
    const updated = files.filter((f) => f.id !== id);
    const removed = files.find((f) => f.id === id);
    if (removed) {
      URL.revokeObjectURL(removed.preview);
    }
    onFilesChange(updated);
  };

  const isVideo = (file: File) => file.type.startsWith("video/");

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-text md:text-xl">Captura de Evidencia</h2>

      <div className="grid grid-cols-3 gap-2 md:gap-3">
        <button
          type="button"
          onClick={() => cameraInputRef.current?.click()}
          disabled={files.length >= maxFiles}
          className="flex flex-col items-center gap-2 rounded-xl border border-nav-border bg-gray-custom px-2 py-4 text-sm font-medium text-text transition-all duration-200 hover:border-gold hover:bg-gold/10 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 md:px-3 md:py-5 md:text-base"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-gold md:h-7 md:w-7">
            <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z" />
            <path fillRule="evenodd" d="M9.344 3.071a49.52 49.52 0 015.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.243.39.65.639 1.096.639h.064c.843 0 1.647.15 2.39.432l.246.094a2.25 2.25 0 011.424 2.088v6.869c0 .898-.533 1.716-1.37 2.088l-.246.094a6.754 6.754 0 01-2.39.432h-.064c-.446 0-.853.249-1.096.639l-.821 1.317a2.87 2.87 0 01-2.332 1.39 49.52 49.52 0 01-5.312 0 2.87 2.87 0 01-2.332-1.39l-.821-1.317a1.498 1.498 0 00-1.096-.639h-.064a6.754 6.754 0 01-2.39-.432l-.246-.094a2.25 2.25 0 01-1.424-2.088V9.531c0-.898.533-1.716 1.37-2.088l.246-.094a6.754 6.754 0 012.39-.432h.064c.446 0 .853-.249 1.096-.639l.821-1.317a2.87 2.87 0 012.332-1.39zM6 12a6 6 0 1112 0 6 6 0 01-12 0z" clipRule="evenodd" />
          </svg>
          Cámara
        </button>

        <button
          type="button"
          onClick={() => videoInputRef.current?.click()}
          disabled={files.length >= maxFiles}
          className="flex flex-col items-center gap-2 rounded-xl border border-nav-border bg-gray-custom px-2 py-4 text-sm font-medium text-text transition-all duration-200 hover:border-gold hover:bg-gold/10 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 md:px-3 md:py-5 md:text-base"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-gold md:h-7 md:w-7">
            <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
          </svg>
          Video
        </button>

        <button
          type="button"
          onClick={() => galleryInputRef.current?.click()}
          disabled={files.length >= maxFiles}
          className="flex flex-col items-center gap-2 rounded-xl border border-nav-border bg-gray-custom px-2 py-4 text-sm font-medium text-text transition-all duration-200 hover:border-gold hover:bg-gold/10 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 md:px-3 md:py-5 md:text-base"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-gold md:h-7 md:w-7">
            <path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.5V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.5l-2.21-2.21a.75.75 0 00-1.06 0l-1.726 1.726-4.294-4.293a.75.75 0 00-1.06 0L3 16.5zM10.5 7.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" clipRule="evenodd" />
          </svg>
          Galería
        </button>
      </div>

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileSelect}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        capture="environment"
        className="hidden"
        onChange={handleFileSelect}
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        className="hidden"
        onChange={handleFileSelect}
      />

      {files.length > 0 && (
        <div className="grid grid-cols-3 gap-2 md:gap-3 lg:grid-cols-5">
          {files.map((f) => (
            <div key={f.id} className="relative aspect-square overflow-hidden rounded-xl border border-nav-border bg-gray-custom">
              {isVideo(f.file) ? (
                <div className="flex h-full w-full items-center justify-center bg-text/10">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-10 w-10 text-gold">
                    <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
                  </svg>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={f.preview}
                  alt="Evidencia"
                  className="h-full w-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => removeFile(f.id)}
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow-md transition-all hover:bg-red-700 active:scale-90 md:right-2 md:top-2 md:h-7 md:w-7"
                aria-label="Eliminar archivo"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {files.length > 0 && (
        <p className="text-xs text-text/50 md:text-sm">
          {files.length} de {maxFiles} archivos adjuntos
        </p>
      )}
    </div>
  );
}