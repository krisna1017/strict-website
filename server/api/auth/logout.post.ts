import { deleteSession, SESSION_COOKIE } from '~~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const token = getCookie(event, SESSION_COOKIE)

  if (token) {
    await deleteSession(token)
  }

  deleteCookie(event, SESSION_COOKIE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })

  return {
    success: true,
  }
})
