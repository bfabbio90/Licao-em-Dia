import { createContext, useContext } from 'react'

export type TipoAviso = 'sucesso' | 'erro'

export interface OpcoesConfirmacao {
  titulo: string
  mensagem?: string
  textoConfirmar?: string
  perigo?: boolean
}

export interface AvisosValor {
  avisar: (mensagem: string, tipo?: TipoAviso) => void
  confirmar: (opcoes: OpcoesConfirmacao) => Promise<boolean>
}

export const AvisosContext = createContext<AvisosValor | null>(null)

export function useAvisos(): AvisosValor {
  const valor = useContext(AvisosContext)
  if (!valor) {
    throw new Error('useAvisos precisa estar dentro do <AvisosProvider>.')
  }
  return valor
}
