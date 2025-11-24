import { defineEnableDraftMode } from 'next-sanity/draft-mode'
import { client } from '~/features/sanity/client'
import { privateToken } from '~/features/sanity/env'

export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: privateToken }),
})
