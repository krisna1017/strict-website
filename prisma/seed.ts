import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DIRECT_URL,
})

const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({
  adapter,
})

async function main() {
  const password = await bcrypt.hash('Admin123!', 12)

  const admin = await prisma.user.upsert({
    where: {
      email: 'admin@strict.creative.agency.com',
    },

    update: {
      name: 'STRICT Agency Admin',
      password,
      role: 'ADMIN',
    },

    create: {
      name: 'STRICT Agency Admin',
      email: 'admin@strict.creative.agency.com',
      password,
      role: 'ADMIN',
    },
  })

  console.log('Admin created:', admin.email)
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
