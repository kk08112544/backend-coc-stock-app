import { Prisma } from "@prisma/client";

export class Disbursement{
    id:number;
    cart_id:number;
    user_id:number;
    equip_id:number;
    amount_borrow:number;
    status_id:number;
    created_at:Date;
}