import { z } from 'zod'

export const envSchema = z.object({
  LINKEDIN_CLIENT_ID: z.string().optional().default('test_client_id'),
  LINKEDIN_CLIENT_SECRET: z.string().optional().default('test_client_secret')
})