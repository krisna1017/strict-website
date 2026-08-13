import { Resend } from 'resend'

interface ContactBody {
  name: string
  email: string
  phone: string
  address: string
  message: string
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)

  const body = await readBody<ContactBody>(event)

  const name = body?.name?.trim()
  const email = body?.email?.trim()
  const phone = body?.phone?.trim()
  const address = body?.address?.trim()
  const message = body?.message?.trim()

  // =========================
  // Validation
  // =========================

  if (!name) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Nama wajib diisi.',
    })
  }

  if (name.length < 3) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Nama minimal 3 karakter.',
    })
  }

  if (!email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email wajib diisi.',
    })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Format email tidak valid.',
    })
  }

  if (!phone) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Nomor telepon wajib diisi.',
    })
  }

  if (!/^[0-9+\-\s()]+$/.test(phone)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Nomor telepon tidak valid.',
    })
  }

  if (!address) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Alamat wajib diisi.',
    })
  }

  if (!message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Pesan wajib diisi.',
    })
  }

  if (message.length < 10) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Pesan minimal 10 karakter.',
    })
  }

  // =========================
  // Check environment
  // =========================

  if (!config.resendApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Resend API key belum dikonfigurasi.',
    })
  }

  if (!config.contactEmail) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Email tujuan belum dikonfigurasi.',
    })
  }

  if (!config.contactFrom) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Email pengirim belum dikonfigurasi.',
    })
  }

  // =========================
  // Send email
  // =========================

  const resend = new Resend(config.resendApiKey)

  const { data, error } = await resend.emails.send({
    from: config.contactFrom,
    to: [config.contactEmail],
    replyTo: email,
    subject: `New Contact Message from ${name}`,

    html: `
      <!DOCTYPE html>
      <html>
        <body
          style="
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
            font-family: Arial, Helvetica, sans-serif;
          "
        >
          <div
            style="
              max-width: 600px;
              margin: 40px auto;
              background: #ffffff;
              border-radius: 12px;
              overflow: hidden;
              border: 1px solid #e5e5e5;
            "
          >
            <div
              style="
                padding: 24px;
                background: #000000;
                color: #ffffff;
              "
            >
              <h1
                style="
                  margin: 0;
                  font-size: 22px;
                "
              >
                New Contact Message
              </h1>
            </div>

            <div style="padding: 24px;">
              <p style="margin-top: 0;">
                Someone has contacted you through your portfolio website.
              </p>

              <hr
                style="
                  border: 0;
                  border-top: 1px solid #eeeeee;
                  margin: 24px 0;
                "
              />

              <p>
                <strong>Name</strong><br />
                ${escapeHtml(name)}
              </p>

              <p>
                <strong>Email</strong><br />
                ${escapeHtml(email)}
              </p>

              <p>
                <strong>Phone</strong><br />
                ${escapeHtml(phone)}
              </p>

              <p>
                <strong>Address</strong><br />
                ${escapeHtml(address)}
              </p>

              <p>
                <strong>Message</strong><br />
                ${escapeHtml(message).replace(/\n/g, '<br />')}
              </p>
            </div>

            <div
              style="
                padding: 20px 24px;
                background: #f8f8f8;
                color: #666666;
                font-size: 12px;
              "
            >
              This message was sent from your portfolio contact form.
            </div>
          </div>
        </body>
      </html>
    `,
  })

  if (error) {
    console.error('Resend error:', error)

    throw createError({
      statusCode: 500,
      statusMessage: 'Gagal mengirim email.',
    })
  }

  return {
    success: true,
    message: 'Pesan berhasil dikirim.',
    id: data?.id,
  }
})

// =========================
// HTML Escape
// =========================

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
