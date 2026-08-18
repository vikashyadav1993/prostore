'use server'
// import { PrismaClient } from "../generated/prisma/client"
import {prisma} from '@/db/prisma'
import { PrismaNeon } from "@prisma/adapter-neon"
import {LATEST_PRODUCTS_LIMIT} from "../constants"
import {convertToPainObject} from '../utils'

export async function getLatestProducts(){
        //  const adapter=new PrismaNeon({connectionString:process.env.DATABASE_URL})
        //  const prisma=new PrismaClient({adapter})
         const data=await prisma.product.findMany({take:LATEST_PRODUCTS_LIMIT,orderBy:{createdAt:'desc'}})
         return convertToPainObject(data);
}

export async function getProductBySlug(slug:string){
    return await prisma.product.findFirst({where:{slug:slug}})
}