"use client";

interface PrivacyToggleProps {
  isAnonymous: boolean;
  onToggle: (value: boolean) => void;
  alias: string;
  fullName: string;
  ci: string;
  phone: string;
  email: string;
  onAliasChange: (value: string) => void;
  onFullNameChange: (value: string) => void;
  onCiChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onEmailChange: (value: string) => void;
}

const inputClass =
  "w-full rounded-xl border border-nav-border bg-gray-custom px-4 py-3 text-text placeholder:text-text/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

export default function PrivacyToggle({
  isAnonymous,
  onToggle,
  alias,
  fullName,
  ci,
  phone,
  email,
  onAliasChange,
  onFullNameChange,
  onCiChange,
  onPhoneChange,
  onEmailChange,
}: PrivacyToggleProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-text md:text-xl">
          ¿Deseas mantener tu identidad en reserva?
        </h2>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <button
          type="button"
          onClick={() => onToggle(true)}
          className={`flex-1 rounded-xl py-3.5 text-center text-sm font-semibold transition-all duration-200 md:text-base ${
            isAnonymous
              ? "bg-gold text-white shadow-md shadow-gold/30"
              : "border border-nav-border bg-gray-custom text-text/60"
          }`}
        >
          Sí
        </button>
        <button
          type="button"
          onClick={() => onToggle(false)}
          className={`flex-1 rounded-xl py-3.5 text-center text-sm font-semibold transition-all duration-200 md:text-base ${
            !isAnonymous
              ? "bg-gold text-white shadow-md shadow-gold/30"
              : "border border-nav-border bg-gray-custom text-text/60"
          }`}
        >
          No
        </button>
      </div>

      <div className="min-h-[80px]">
        {isAnonymous ? (
          <div className="space-y-2">
            <label htmlFor="alias" className="block text-sm text-text/70">
              Alias o medio de contacto alternativo (opcional)
            </label>
            <input
              id="alias"
              type="text"
              value={alias}
              onChange={(e) => onAliasChange(e.target.value)}
              placeholder="Ej: CiudadanoAnónimo"
              className={inputClass}
            />
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="fullName" className="block text-sm text-text/70">
                  Nombre Completo
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => onFullNameChange(e.target.value)}
                  placeholder="Tu nombre completo"
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="ci" className="block text-sm text-text/70">
                  Cédula de Identidad
                </label>
                <input
                  id="ci"
                  type="text"
                  value={ci}
                  onChange={(e) => onCiChange(e.target.value)}
                  placeholder="Ej: 8901234"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm text-text/70">
                  Teléfono de contacto
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => onPhoneChange(e.target.value)}
                  placeholder="Ej: +591 70000000"
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm text-text/70">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => onEmailChange(e.target.value)}
                  placeholder="Ej: correo@ejemplo.com"
                  className={inputClass}
                />
              </div>
            </div>
            <p className="text-xs text-text/50">
              Tus datos están encriptados y no serán públicos
            </p>
          </div>
        )}
      </div>
    </div>
  );
}