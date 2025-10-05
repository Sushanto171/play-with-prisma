import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

async function main() {
  // const user = await prisma.user.create({
  //   data:{
  //     email: 'sushanto@gmai.com',
  //     name:'Sushanto',
  //   }
  // })
const allUsers = await prisma.user.findMany({
 
  })
  console.dir(allUsers);
}

main();
