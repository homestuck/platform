import type { User } from '#payload.types'
import type { Payload } from 'payload'

export const seed = async (
  payload: Payload,
  {
    env,
    initialUser,
  }: { env: string; initialUser: Omit<User, 'id' | 'updatedAt' | 'createdAt' | 'collection'> },
) => {
  payload.logger.info(`-- Starting PayloadCMS in NODE_ENV="${env}" --`)

  if (!env) return

  payload.logger.info('Seeding DB with initial data . . .')

  const { totalDocs: existingUsers } = await payload.find({
    collection: 'users',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    select: {},
  })

  if (!existingUsers) {
    payload.logger.info(`No User(s) found in DB. Creating initial global admin user . . .`)
    const devUser = await payload.create({
      collection: 'users',
      data: initialUser,
      overrideAccess: true,
    })
    payload.logger.info(`Created initial global admin user "${devUser.email}".`)
  }

  const { totalDocs: existingHomePage } = await payload.find({
    collection: 'pages',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    select: {},
    where: {
      slug: {
        equals: 'home',
      },
    },
  })

  if (!existingHomePage) {
    payload.logger.info(`No homepage found in DB. Creating initial homepage . . .`)
    const initHomePage = await payload.create({
      collection: 'pages',
      data: {
        slug: 'home',
        title: 'Home',
      },
      // draft: false,
      overrideAccess: true,
    })
    payload.logger.info(`Created initial homepage "${initHomePage.slug}".`)
  }

  payload.logger.info('DB seeded successfully.')
}
