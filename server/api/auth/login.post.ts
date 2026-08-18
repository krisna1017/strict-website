import bcrypt from 'bcryptjs'
import { prisma } from '~~/server/utils/prisma'
import { createSession, SESSION_COOKIE } from '~~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody<{
    email?: string
    password?: string
  }>(event)

  const email = body.email?.trim().toLowerCase()
  const password = body.password

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and password are required',
    })
  }

  // 1. Cari user berdasarkan email
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  })

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password',
    })
  }

  // 2. Pastikan user adalah ADMIN
  if (user.role !== 'ADMIN') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Access denied',
    })
  }

  // 3. Verifikasi password menggunakan bcrypt
  const passwordValid = await bcrypt.compare(password, user.password)

  if (!passwordValid) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password',
    })
  }

  // 4. Buat session
  const { token, expiresAt } = await createSession(user.id)

  // 5. Simpan session token ke HttpOnly Cookie
  setCookie(event, SESSION_COOKIE, token, {
    httpOnly: true,

    secure: process.env.NODE_ENV === 'production',

    sameSite: 'lax',

    expires: expiresAt,

    path: '/',
  })

  // 6. Jangan pernah mengembalikan password
  return {
    success: true,

    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  }
})
