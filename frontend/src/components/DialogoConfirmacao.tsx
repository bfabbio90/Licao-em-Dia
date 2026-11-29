import { useEffect, useRef } from 'react'
import type { OpcoesConfirmacao } from '../contexts/avisos'

interface Props {
  opcoes: OpcoesConfirmacao
  onResponder: (confirmou: boolean) => void
}

export default function DialogoConfirmacao({ opcoes, onResponder }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    dialogo.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialogo}
      className="dialogo"
      aria-labelledby="dialogo-titulo"
      onCancel={(evento) => {
        evento.preventDefault()
        onResponder(false)
      }}
      onClick={(evento) => {
        if (evento.target === dialogo.current) onResponder(false)
      }}
    >
      <div className="dialogo-caixa">
        <h2 id="dialogo-titulo">{opcoes.titulo}</h2>
        {opcoes.mensagem && <p>{opcoes.mensagem}</p>}

        <div className="dialogo-acoes">
          <button type="button" className="botao-secundario" onClick={() => onResponder(false)}>
            Cancelar
          </button>
          <button
            type="button"
            className={opcoes.perigo ? 'botao-perigo' : undefined}
            onClick={() => onResponder(true)}
            autoFocus
          >
            {opcoes.textoConfirmar ?? 'Confirmar'}
          </button>
        </div>
      </div>
    </dialog>
  )
}
