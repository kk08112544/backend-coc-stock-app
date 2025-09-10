import { Prisma } from "@prisma/client";

export class User{
    id: number
    fname: string;
    lname: string;
    email: string; // Make description required
    password: string;
    cpassword: string;
    profile: string;
}
