import { Prisma } from "@prisma/client";

export class Equipment {
    id: number
    equip_name: string;
    img_url: string;
    amount: number; // Make description required
    description: string;
}
