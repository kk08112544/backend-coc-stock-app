import { Injectable } from '@nestjs/common';
import {Equipment,Prisma,Cart} from '@prisma/client'
import { PrismaService } from "src/prisma.service";

@Injectable()
export class CartService {

  constructor(private prisma: PrismaService) {}

  async create(data:Cart):Promise<any>  {

    const check = await this.prisma.equipment.findUnique({where:{id:Number(data.equip_id)}
  });
    if(!check){
      return { error: 'This equipment is not found' };
    }
    if(check.amount < data.amount_borrow){
      return { error: 'Amount Equipment is less than Amount borrow' };
    }

    const createCart = await this.prisma.cart.create({
      data:{
        ...data,
      },
      select:{
        id:true,
        user_id:true,
        amount_borrow:true,
        equip_id:true,
        
        equipment:{
          select:{
            equip_name:true,
            img_url:true,
          }
        }
      }
    });

    let total = check.amount - data.amount_borrow;

    const updateEquip = await this.prisma.equipment.update({
          where: {id:Number(data.equip_id)},
          data:{
            amount:total
          },
          select:{
            id:true,
            equip_name:true,
            img_url:true,
            amount:true  
          }
        });
    
        return {cart:createCart, equipment:updateEquip}
  }



  async findMyCart(user_id: number):Promise<any>  {
    return this.prisma.cart.findMany(
      {where:{user_id:Number(user_id)},
         select:{
        id:true,
        user_id:true,
        amount_borrow:true,
        equip_id:true,
        equipment:{
         select:{
          equip_name:true,
          img_url:true,
         }
        }
      }  
    },
      
      
    );
  }

  async updateCart(id: number, data: {amount_borrow:number}):Promise<any> {

    const equip = await this.prisma.cart.findUnique({where:{id:Number(id)}})

    if(!equip){
      return null
    }

    
    const check = await this.prisma.equipment.findUnique({where:{id:Number(equip.equip_id)}});
    if(!check){
      return { error: 'This equipment is not found' };
    }
    if(check.amount < data.amount_borrow){
      return { error: 'Amount Equipment is less than Amount borrow' };
    }


    if(equip.amount_borrow === data.amount_borrow){
      return { message: 'This Amount already exits' };
    }

 let total = (check.amount + equip.amount_borrow)- data.amount_borrow;

const updateCart = await this.prisma.cart.update({
       where: {id:Number(id)},
          data:{
            amount_borrow:data.amount_borrow
          },
          include:{
            equipment:{
              select:{
                equip_name:true,
                img_url:true,
              }
            }
          }
    });

   

    const updateEquip = await this.prisma.equipment.update({
          where: {id:Number(equip.equip_id)},
          data:{
            amount:total
          },
          select:{
            id:true,
            equip_name:true,
            img_url:true,
            amount:true,  
          }
        });
  //  equipment:updateEquip
    
       return {cart:updateCart, Equipment:updateEquip};


  }


async deleteManyCarts(ids: number[]): Promise<{ deletedCount: number; details: any[] }> {
  const details = [];
  let deletedCount = 0;

  for (const id of ids) {
    const cart = await this.prisma.cart.findUnique({ where: { id } });
    if (!cart) {
      // details.push({ id, status: 'Cart not found' });
      continue; // ไปต่อกับ cart ตัวถัดไป
    }

    const equip = await this.prisma.equipment.findUnique({ where: { id: cart.equip_id } });
    if (!equip) {
      // details.push({ id, status: 'Equipment not found' });
      continue;
    }

    // Update equipment amount
    await this.prisma.equipment.update({
      where: { id: cart.equip_id },
      data: { amount: equip.amount + cart.amount_borrow },
    });

    // Delete cart
    await this.prisma.cart.delete({ where: { id } });
    deletedCount++;
    // details.push({ id, status: 'Deleted successfully' });
  }

  return { deletedCount, details };
}


}
