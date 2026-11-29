import type { TipoAviso } from '../contexts/avisos'

export interface Toast {
  id: number
  mensagem: string
  tipo: TipoAviso
}

interface Props {
  toasts: Toast[]
  onFechar: (id: number) => void
}

export default function Toasts({ toasts, onFechar }: Props) {
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.tipo}`}>
          <span>{toast.mensagem}</span>
          <button
            type="button"
            className="toast-fechar"
            aria-label="Fechar aviso"
            onClick={() => onFechar(toast.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
