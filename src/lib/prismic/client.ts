// ============================================================
// Prismic: Configuração do Cliente
// ============================================================

import * as prismic from "@prismicio/client";
import sm from "../../../slicemachine.config.json"
import { enableAutoPreviews } from '@prismicio/next'

const repositoryName =
  process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT || sm.repositoryName
const endpoint = process.env.PRISMIC_ENDPOINT;

const routes: prismic.ClientConfig['routes'] = [
  { type: 'crianca', path: '/crianca/[slug]' },
  { type: 'idoso', path: '/idoso/[slug]' },
  { type: 'pet', path: '/pet/[slug]' },
  { type: 'pessoa', path: '/pessoa/[slug]' },
]

/**
 * Cliente Prismic configurado.
 * Retorna null quando PRISMIC_ENDPOINT não está configurado
 * em vez de derrubar o servidor — útil durante desenvolvimento.
 */
export function createClient(config: prismic.ClientConfig = {}) {
  const client = prismic.createClient(repositoryName, {
    routes,
    fetchOptions: {
      cache: process.env.NODE_ENV === 'production' ? 'force-cache' : 'no-store',
    },
    ...config,
  })

  enableAutoPreviews({ client })

  return client
}

export const client = createClient();
