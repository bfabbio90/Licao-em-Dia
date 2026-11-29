import { useCallback, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import DialogoConfirmacao from '../components/DialogoConfirmacao'
import Toasts from '../components/Toasts'
import type { Toast } from '../components/Toasts'
import { AvisosContext } from './avisos'
import type { OpcoesConfirmacao, TipoAviso } from './avisos'

const DURACAO_TOAST_MS = 3500

interface ConfirmacaoAberta {
  opcoes: OpcoesConfirmacao
  responder: (confirmou: boolean) => void
}

export default function AvisosProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const [confirmacao, setConfirmacao] = useState<ConfirmacaoAberta | null>(null)
  const proximoId = useRef(1)

  const fecharToast = useCallback((id: number) => {
    setToasts((atuais) => atuais.filter((t) => t.id !== id))
  }, [])

  const avisar = useCallback(
    (mensagem: string, tipo: TipoAviso = 'sucesso') => {
      const id = proximoId.current++
      setToasts((atuais) => [...atuais, { id, mensagem, tipo }])
      setTimeout(() => fecharToast(id), DURACAO_TOAST_MS)
    },
    [fecharToast],
  )

  const confirmar = useCallback(
    (opcoes: OpcoesConfirmacao) =>
      new Promise<boolean>((resolve) => {
        setConfirmacao({
          opcoes,
          responder: (confirmou) => {
            setConfirmacao(null)
            resolve(confirmou)
          },
        })
      }),
    [],
  )

  const valor = useMemo(() => ({ avisar, confirmar }), [avisar, confirmar])

  return (
    <AvisosContext.Provider value={valor}>
      {children}
      <Toasts toasts={toasts} onFechar={fecharToast} />
      {confirmacao && (
        <DialogoConfirmacao opcoes={confirmacao.opcoes} onResponder={confirmacao.responder} />
      )}
    </AvisosContext.Provider>
  )
}
