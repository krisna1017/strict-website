import { createHash, randomBytes } from 'node:crypto'
import { prisma } from './prisma'

const SESSION_COOKIE = 'strict_admin_session'
const SESSION_DURATION = 60 * 60 * 24 * 7 // 7 days

export function hashSessionToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

export function generateSessionToken() {
  return randomBytes(32).toString('hex')
}

export async function createSession(userId: string) {
  const token = generateSessionToken()

  const tokenHash = hashSessionToken(token)

  const expiresAt = new Date(Date.now() + SESSION_DURATION * 1000)

  await prisma.session.create({
    data: {
      tokenHash,
      userId,
      expiresAt,
    },
  })

  return {
    token,
    expiresAt,
  }
}

export async function getSessionUser(token: string) {
  const tokenHash = hashSessionToken(token)

  const session = await prisma.session.findUnique({
    where: {
      tokenHash,
    },
    include: {
      user: true,
    },
  })

  if (!session) {
    return null
  }

  if (session.expiresAt < new Date()) {
    await prisma.session.delete({
      where: {
        id: session.id,
      },
    })

    return null
  }

  return {
    session,
    user: session.user,
  }
}

export async function deleteSession(token: string) {
  const tokenHash = hashSessionToken(token)

  await prisma.session.deleteMany({
    where: {
      tokenHash,
    },
  })
}

export { SESSION_COOKIE }
