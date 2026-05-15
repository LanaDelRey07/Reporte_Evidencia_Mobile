"use client";

import { useReducer, useState } from "react";
import PrivacyToggle from "./PrivacyToggle";
import EvidenceCapture from "./EvidenceCapture";
import Description from "./Description";
import ActorIdentification from "./ActorIdentification";
import SubmitButton from "./SubmitButton";

interface FormState {
  isAnonymous: boolean;
  alias: string;
  fullName: string;
  ci: string;
  phone: string;
  email: string;
  files: { id: string; file: File; preview: string }[];
  description: string;
  canIdentify: boolean | null;
  identificationDetails: string;
}

type FormAction =
  | { type: "SET_ANONYMOUS"; value: boolean }
  | { type: "SET_ALIAS"; value: string }
  | { type: "SET_FULL_NAME"; value: string }
  | { type: "SET_CI"; value: string }
  | { type: "SET_PHONE"; value: string }
  | { type: "SET_EMAIL"; value: string }
  | { type: "SET_FILES"; value: { id: string; file: File; preview: string }[] }
  | { type: "SET_DESCRIPTION"; value: string }
  | { type: "SET_CAN_IDENTIFY"; value: boolean | null }
  | { type: "SET_IDENTIFICATION_DETAILS"; value: string }
  | { type: "RESET" };

const initialState: FormState = {
  isAnonymous: true,
  alias: "",
  fullName: "",
  ci: "",
  phone: "",
  email: "",
  files: [],
  description: "",
  canIdentify: null,
  identificationDetails: "",
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_ANONYMOUS":
      return { ...state, isAnonymous: action.value };
    case "SET_ALIAS":
      return { ...state, alias: action.value };
    case "SET_FULL_NAME":
      return { ...state, fullName: action.value };
    case "SET_CI":
      return { ...state, ci: action.value };
    case "SET_PHONE":
      return { ...state, phone: action.value };
    case "SET_EMAIL":
      return { ...state, email: action.value };
    case "SET_FILES":
      return { ...state, files: action.value };
    case "SET_DESCRIPTION":
      return { ...state, description: action.value };
    case "SET_CAN_IDENTIFY":
      return {
        ...state,
        canIdentify: action.value,
        identificationDetails: action.value === false ? "" : state.identificationDetails,
      };
    case "SET_IDENTIFICATION_DETAILS":
      return { ...state, identificationDetails: action.value };
    case "RESET":
      return { ...initialState, files: [] };
    default:
      return state;
  }
}

export default function ReportForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = () => {
    if (state.files.length === 0 || !state.description.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="animate-fade-in-up">
        <SubmitButton
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          isSuccess={isSuccess}
        />
        <button
          type="button"
          onClick={() => {
            setIsSuccess(false);
            dispatch({ type: "RESET" });
          }}
          className="mt-4 w-full rounded-xl border border-nav-border py-3 text-sm font-medium text-text/70 transition-all hover:border-gold hover:text-gold"
        >
          Realizar otro reporte
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PrivacyToggle
        isAnonymous={state.isAnonymous}
        onToggle={(value) => dispatch({ type: "SET_ANONYMOUS", value })}
        alias={state.alias}
        fullName={state.fullName}
        ci={state.ci}
        phone={state.phone}
        email={state.email}
        onAliasChange={(value) => dispatch({ type: "SET_ALIAS", value })}
        onFullNameChange={(value) => dispatch({ type: "SET_FULL_NAME", value })}
        onCiChange={(value) => dispatch({ type: "SET_CI", value })}
        onPhoneChange={(value) => dispatch({ type: "SET_PHONE", value })}
        onEmailChange={(value) => dispatch({ type: "SET_EMAIL", value })}
      />

      <div className="h-px bg-nav-border" />

      <EvidenceCapture
        files={state.files}
        onFilesChange={(files) => dispatch({ type: "SET_FILES", value: files })}
      />

      <div className="h-px bg-nav-border" />

      <Description
        value={state.description}
        onChange={(value) => dispatch({ type: "SET_DESCRIPTION", value })}
      />

      <div className="h-px bg-nav-border" />

      <ActorIdentification
        canIdentify={state.canIdentify}
        onCanIdentifyChange={(value) => dispatch({ type: "SET_CAN_IDENTIFY", value })}
        details={state.identificationDetails}
        onDetailsChange={(value) => dispatch({ type: "SET_IDENTIFICATION_DETAILS", value })}
      />

      <div className="h-px bg-nav-border" />

      <SubmitButton
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        isSuccess={isSuccess}
      />

      {state.files.length === 0 && state.description.trim() === "" && (
        <p className="text-center text-xs text-text/40">
          Debes adjuntar al menos un archivo y escribir una descripción
        </p>
      )}
    </div>
  );
}