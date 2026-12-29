import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 sm:bottom-6 left-4 sm:left-6 z-[60] max-w-sm bg-navy-900 text-white rounded-xl border border-white/10 shadow-lg px-4 py-3 flex items-center gap-3"
    >
      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
      <p className="text-sm leading-snug flex-1">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Cerrar notificación"
        className="text-white/70 hover:text-white p-0.5 cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
