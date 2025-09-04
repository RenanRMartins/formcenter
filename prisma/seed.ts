import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Criar usuário de teste
  const testUser = await prisma.user.upsert({
    where: { email: 'admin@formcenter.com' },
    update: {},
    create: {
      email: 'admin@formcenter.com',
      name: 'Admin FormCenter',
    },
  })

  console.log('Usuário de teste criado:', testUser)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
