import { Prisma } from "@prisma/client";

export class Cart{
    id:number;
    user_id:number;
    equip_id:number;
    amount_borrow:number;
}