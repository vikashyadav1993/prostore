
import 'dotenv/config';
import  {PrismaClient} from '@/lib/generated/prisma/client'
import {PrismaNeon} from '@prisma/adapter-neon'
import sampleData from './sample-data'

//DATABASE_URL="postgresql://neondb_owner:npg_tZIYaqJC4cA7@ep-damp-leaf-auxpppb6-pooler.c-10.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require"
async function main(){
    // const pool=new Pool({connectionString: process.env.DATABASE_URL})
    const adapter=new PrismaNeon({connectionString: process.env.DATABASE_URL})
    const prisma = new PrismaClient({
  adapter
})
    await prisma.product.deleteMany();
    await prisma.account.deleteMany();
    await prisma.session.deleteMany();
    await prisma.verificationToken.deleteMany();
    await prisma.user.deleteMany();

    await prisma.product.createMany({data:sampleData.products});
    await prisma.user.createMany({data:sampleData.users});
  }
main();