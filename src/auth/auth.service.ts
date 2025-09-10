import { Injectable } from '@nestjs/common';
import {User,Prisma} from '@prisma/client'
import * as bcrypt from 'bcryptjs';
import { PrismaService } from "src/prisma.service";
import { JwtService } from '@nestjs/jwt';
import {Login} from './login.model';
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import {Upload} from '@aws-sdk/lib-storage';
import * as dotenv from 'dotenv';

@Injectable()
export class AuthService {

  private bucketName: string;
  private s3: S3Client;

  constructor(private prisma: PrismaService, private jwtService: JwtService) {
       this.bucketName = process.env.AWS_BUCKET_NAME!;
    this.s3 = new S3Client({
      region: process.env.AWS_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });
  }

   

  async create(data: User): Promise<any> {
    const hashedPassword: string = await bcrypt.hash(data.password,10);
    const createdUser : User = await this.prisma.user.create({
      data:{
        fname: data.fname,
        lname: data.lname,
        email: data.email,
        password: hashedPassword,
        profile: data.profile
       
      },
       include:{
        role:{
          select:{
            role_name:true
          }
        }
      }
    });
    // const token = this.jwtService.sign({userId:createdUser.id,email:createdUser.email});
    // return {data:createdUser, token};
    return {
      user:{
        ...createdUser,
      },
    };
  }

 async validateUser(email: string, password: string): Promise<any>{
  const user = await this.prisma.user.findUnique({
      where: {email: String(email)},
      include:{
        role:{
          select:{
            role_name:true
          }
        }
      }
     })
  if (!user) {
    return null; // user not found
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (isMatch) {
    return user; // password matches
  }else if(!isMatch){
    //const message="Password not matches"
    return "Password not matches";
  }
}


  async login(user:User): Promise<any>{
    const payload = {email:user.email, sub: user.id};
    const token = this.jwtService.sign(payload);
    // user.token = token;

    return {
      user:{
        ...user,
        token
      },
    };
  }

  async getAllUsers():Promise<any[]>{
    return this.prisma.user.findMany({
      select:{
        id:true,
        fname:true,
        lname:true,
        email:true,
        profile:true,
        role:{
          select:{
            role_name:true
          }
        }
      }
    });
  }

  async getOneUsers(id: number):Promise<any>{
     return this.prisma.user.findUnique({
      where:{
        id:Number(id)
      },
      select:{
        id:true,
        fname:true,
        lname:true,
        email:true,
        profile:true,
        role:{
          select:{
            role_name:true
          }
        }
      }
    });
  }

  async checkEmail(email: string):Promise<any>{
     return this.prisma.user.findUnique({
  where: { email: String(email) },
  select: {
    id: true,
    fname: true,
    lname: true,
    email: true,
    profile:true,
    role_id:true,
    role: {
      select: {
        role_name: true
      }
    }
  }
});

    
  }

    async removeOldImage(id: number): Promise<boolean> {
    // หา record ในฐานข้อมูล
    const equipment = await this.prisma.equipment.findUnique({ where: { id: Number(id) } });
  
    if (!equipment) {
      throw new Error('Record not found.');
    }
  
    const img_url = equipment.img_url;
    if (!img_url) return false;
  
    // แปลง URL เป็น key ของ S3
    const urlParts = img_url.split('/');
    // console.log(urlParts);
    const key = urlParts.slice(4).join("/"); // ปรับ slice ตาม structure ของ URL S3 ของคุณ
  
    console.log("S3 Key to delete:", key);
  
    // สร้างคำสั่งลบไฟล์
    const command = new DeleteObjectCommand({
      Bucket: this.bucketName, // ใช้ property ของ class
      Key: key,
    });
  
    // ส่งคำสั่งลบ
    await this.s3.send(command);
  
    return true;
  }

  async updateUser(id: number, data:User) :Promise<any>  {
     const {fname, lname, email, profile} = data; 
     const updateData: Partial<User> = {}; //type Equipment มา แต่ให้ทุก property เป็น optional (?)

      if(fname) updateData.fname = fname;
      if(lname) updateData.lname = lname;
      if(email) updateData.email = email;
      if(profile) updateData.profile = profile;

      if(profile){
        try{
          await this.removeOldImage(id);
        
          console.log("Old image removed successfully");
        }catch(error){
           console.error("Failed to remove old image:", error.message);
        }
      }

      try{
        const updated = await this.prisma.user.update({
          where:{id:Number(id)},
          data:updateData,
        })
        return updated
      }catch(error){
        console.error("Failed to update equipment:", error.message);
        throw error;
      }
  } 

  async deleteUser(id:number):Promise<any>{
    await this.removeOldImage(id);

    const getDisbursement = await this.prisma.disbursement.findMany({
      where: {user_id:Number(id)}
    })

    if(getDisbursement !== null){
        const getDisbursement = await this.prisma.disbursement.deleteMany({
              where: {user_id:Number(id)}
        });

    }

    return this.prisma.user.delete({
       where: { id: Number(id) }
    })

  }
}
