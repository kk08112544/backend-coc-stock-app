import { Injectable } from '@nestjs/common';
import { Disbursement,Prisma } from '@prisma/client';
import { PrismaService } from "src/prisma.service";

@Injectable()
export class DisbursementService {

  constructor(private prisma: PrismaService) {}

  async create(data:Disbursement[]) {
      const createDisbursement = await this.prisma.disbursement.createMany({
          data: data.map(d => ({
            cart_id:d.cart_id,
            user_id:d.user_id,
            equip_id:d.equip_id,
            amount_borrow:d.amount_borrow,
          })),
          skipDuplicates:true,
         });

     for (const d of data ){
       await this.prisma.cart.delete({where: {id:Number(d.cart_id)}});
     }

      const cartIds = data.map(d => d.cart_id);
       const insertedDisbursements = await this.prisma.disbursement.findMany({
    where: { cart_id: { in: cartIds } },
    select: {
      id: true,
      cart_id: true,
      amount_borrow: true,
      equipment: { select: { equip_name: true } },
    },
  });
   return insertedDisbursements;
  }

  async getAllDisbursement():Promise<any[]> {
     return this.prisma.disbursement.findMany({
      select:{
        id:true,
      cart_id:true,
      user_id:true,
      amount_borrow:true,
      equip_id:true,
      user:{
        select:{
          fname:true,
          lname:true,
        }
      },
      equipment:{
        select:{
          equip_name:true,
          img_url:true
        }
      },
      status:{
        select:{
          status_name:true,
        }
      }
      }
     });
  }

  async getAllDisbursementToday():Promise<{disbursement_all_today:string}>{
         const startofToday = new Date();
     startofToday.setHours(0,0,0,0)
     console.log("Today : " ,startofToday.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}));

     const startofTomorrow = new Date(startofToday);
     startofTomorrow.setDate(startofToday.getDate()+1)
     console.log("Yesterday : " , startofTomorrow.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}))
     const disbursement_all_today = await this.prisma.disbursement.findMany({
      where: {created_at:{
        gte:startofToday,
        lt:startofTomorrow,
      }
     }
     });
     return {disbursement_all_today: disbursement_all_today.toString()};
  }

  async getAcceptedAll():Promise<any[]>{
     return this.prisma.disbursement.findMany({
      where:{
        status_id:3
      },
      select:{
        id:true,
      cart_id:true,
      user_id:true,
      amount_borrow:true,
      equip_id:true,
      status_id:true,
      user:{
        select:{
          fname:true,
          lname:true,
        }
      },
      equipment:{
        select:{
          equip_name:true,
          img_url:true
        }
      },
      status:{
        select:{
          status_name:true,
        }
      }
      }
     });
  }

  async getAcceptedToday():Promise<any[]>{

     const startofToday = new Date();
        startofToday.setHours(0,0,0,0)
        console.log("Today : " ,startofToday.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}));

        const startofTomorrow = new Date(startofToday);
        startofTomorrow.setDate(startofToday.getDate()+1)
        console.log("Yesterday : " , startofTomorrow.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}))
      return this.prisma.disbursement.findMany({
      where:{
        status_id:3,
        created_at:{
           gte:startofToday,
           lt:startofTomorrow,
        }
      },
      select:{
        id:true,
      cart_id:true,
      user_id:true,
      amount_borrow:true,
      equip_id:true,
      status_id:true,
      user:{
        select:{
          fname:true,
          lname:true,
        }
      },
      equipment:{
        select:{
          equip_name:true,
          img_url:true
        }
      },
      status:{
        select:{
          status_name:true,
        }
      }
      }
     });
  }

    async getRejectedAll():Promise<any[]>{
     return this.prisma.disbursement.findMany({
      where:{
        status_id:2
      },
      select:{
      id:true,
      cart_id:true,
      user_id:true,
      amount_borrow:true,
      equip_id:true,
      status_id:true,
      user:{
        select:{
          fname:true,
          lname:true,
        }
      },
      equipment:{
        select:{
          equip_name:true,
          img_url:true
        }
      },
      status:{
        select:{
          status_name:true,
        }
      }
      }
     });
  }

  async getRejectedToday():Promise<any[]>{

     const startofToday = new Date();
        startofToday.setHours(0,0,0,0)
        console.log("Today : " ,startofToday.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}));

        const startofTomorrow = new Date(startofToday);
        startofTomorrow.setDate(startofToday.getDate()+1)
        console.log("Yesterday : " , startofTomorrow.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}))
      return this.prisma.disbursement.findMany({
      where:{
        status_id:2,
        created_at:{
           gte:startofToday,
           lt:startofTomorrow,
        }
      },
      select:{
        id:true,
      cart_id:true,
      user_id:true,
      amount_borrow:true,
      equip_id:true,
      status_id:true,
      user:{
        select:{
          fname:true,
          lname:true,
        }
      },
      equipment:{
        select:{
          equip_name:true,
          img_url:true
        }
      },
      status:{
        select:{
          status_name:true,
        }
      }
      }
     });
  }

  
  async getTotalAllDisbursementToday():Promise<{total_disbursement_all_today:number}> {
     const startofToday = new Date();
     startofToday.setHours(0,0,0,0)
     console.log("Today : " ,startofToday.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}));

     const startofTomorrow = new Date(startofToday);
     startofTomorrow.setDate(startofToday.getDate()+1)
     console.log("Yesterday : " , startofTomorrow.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}))
     const total_disbursement_all_today = await this.prisma.disbursement.count({
      where: {created_at:{
        gte:startofToday,
        lt:startofTomorrow,
      }
     }
     });
     return {total_disbursement_all_today:total_disbursement_all_today};
  }

    async getTotalAllDisbursement():Promise<{total_disbursement_all:number}> {
       const totalAll = await this.prisma.disbursement.count();
       return {total_disbursement_all:totalAll};
    }


    async getTotalAllAcceptToday():Promise<{total_accpet_today:number}>{

        const startofToday = new Date();
        startofToday.setHours(0,0,0,0)
        console.log("Today : " ,startofToday.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}));

        const startofTomorrow = new Date(startofToday);
        startofTomorrow.setDate(startofToday.getDate()+1)
        console.log("Yesterday : " , startofTomorrow.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}))
        const totalAcceptedToday = await this.prisma.disbursement.count({
          where: { status_id: 3, created_at: {
            gte:startofToday,
            lt:startofTomorrow,
          } }
        });
        return {total_accpet_today:totalAcceptedToday}
    }   

  async getTotalAllAccept():Promise<{total_accpet:number}>{
    const totalAccepted = await this.prisma.disbursement.count({
       where: { status_id: 3 },
    });
    return {total_accpet:totalAccepted}
  }

  async getTotalAllRejectedToday():Promise<{total_rejected_today:number}>{
       const startofToday = new Date();
        startofToday.setHours(0,0,0,0)
        console.log("Today : " ,startofToday.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}));

        const startofTomorrow = new Date(startofToday);
        startofTomorrow.setDate(startofToday.getDate()+1)
        console.log("Yesterday : " , startofTomorrow.toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}))
    const totalRejectedToday = await this.prisma.disbursement.count({
       where: { status_id: 2,created_at:{
        gte:startofToday,
            lt:startofTomorrow,
       } },
    });
    return {total_rejected_today:totalRejectedToday }
  }

    async getTotalAllRejected():Promise<{total_rejected:number}>{
    const totalRejected = await this.prisma.disbursement.count({
       where: { status_id: 2 },
    });
    return {total_rejected:totalRejected }
  }



  async getNewDisbursement():Promise<any[]>{
    return this.prisma.disbursement.findMany({
      where:{
      status_id:1,
    },
    select:{
      id:true,
      cart_id:true,
      user_id:true,
      amount_borrow:true,
      equip_id:true,
      user:{
        select:{
          fname:true,
          lname:true,
        }
      },
      equipment:{
        select:{
          equip_name:true,
          img_url:true
        }
      },
      status:{
        select:{
          status_name:true,
        }
      }
    }
  });
  }

  async findMyNewdisbursement(user_id: number):Promise<any> {
    return this.prisma.disbursement.findMany({where:{user_id:Number(user_id),
      status_id:1
    },
     select:{
      id:true,
      cart_id:true,
      user_id:true,
      amount_borrow:true,
      equip_id:true,
      user:{
        select:{
          fname:true,
          lname:true,
        }
      },
      equipment:{
        select:{
          equip_name:true,
          img_url:true
        }
      },
      status:{
        select:{
          status_name:true,
        }
      }
    }
    });
  }

    async findMyEditStatusdisbursement(user_id: number):Promise<any> {
    return this.prisma.disbursement.findMany({where:{user_id:Number(user_id),
      status_id:{
        not:1
      }
    },
     select:{
      id:true,
      cart_id:true,
      user_id:true,
      amount_borrow:true,
      equip_id:true,
      user:{
        select:{
          fname:true,
          lname:true,
        }
      },
      equipment:{
        select:{
          equip_name:true,
          img_url:true
        }
      },
      status:{
        select:{
          status_name:true,
        }
      }
    }
    });
  }

  async updateManyDisbursement(ids:number[],status_id:number):Promise<any[]>{
    const updated: any[] = [];

    for(const id of ids){
      const disbursement = await this.prisma.disbursement.findUnique({
        where: {id:Number(id)},
      });

      if(!disbursement) continue;

       const updateData  = await this.prisma.disbursement.update({
        where: {id:Number(id)},
        data: {status_id},
        select:{
          id:true,
          cart_id:true,
          user_id:true,
          amount_borrow:true,
          equip_id:true,
          user:{
            select:{
              fname:true,
              lname:true,
            }
          },
          equipment:{
            select:{
              equip_name:true,
              img_url:true,
            }
          },
          status:{
            select:{
              status_name:true,
            }
          },
        }
       });

       updated.push(updateData);

       if(status_id === 2) {
          const equipAmount = await this.prisma.equipment.findUnique({
            where: {id: Number(disbursement.equip_id)}
          });

          if(equipAmount){
            await this.prisma.equipment.update({
              where: {id:Number(equipAmount.id)},
              data:{
                amount: equipAmount.amount + disbursement.amount_borrow,
              }
            })
          }
       }
    }
    return updated;
  }


  async searchStatus(status_id: number):Promise<any> {
     return this.prisma.disbursement.findMany({where:{status_id:Number(status_id)}});
  }
}
