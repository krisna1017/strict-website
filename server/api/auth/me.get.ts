import { getSessionUser, SESSION_COOKIE } from '~~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const token = getCookie(event, SESSION_COOKIE)

  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
    })
  }

  const result = await getSessionUser(token)

  if (!result) {
    deleteCookie(event, SESSION_COOKIE, {
      path: '/',
    })

    throw createError({
      statusCode: 401,
      statusMessage: 'Session expired',
    })
  }

  if (result.user.role !== 'ADMIN') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Access denied',
    })
  }

  return {
    user: {
      id: result.user.id,
      name: result.user.name,
      email: result.user.email,
      role: result.user.role,
    },
  }
})
