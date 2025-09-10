import { Injectable } from '@nestjs/common';
import {Equipment,Prisma} from '@prisma/client'
import { PrismaService } from "src/prisma.service";
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import {Upload} from '@aws-sdk/lib-storage';
import * as dotenv from 'dotenv';

@Injectable()
export class EquipService {


   private bucketName: string;
  private s3: S3Client;

  constructor(private prisma: PrismaService) {
    this.bucketName = process.env.AWS_BUCKET_NAME!;
    this.s3 = new S3Client({
      region: process.env.AWS_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });
  }

  async create(data:Equipment):Promise<any> {
    const createProduct : Equipment = await this.prisma.equipment.create({
      data:{
        ...data,
      }
    })
    return createProduct;
  }

  async getAllEquip():Promise<any[]> {
   return this.prisma.equipment.findMany();
  }

    async getEquipDisburse():Promise<any[]> {
   return this.prisma.equipment.findMany({where:{
    amount:{
      not:0
    }
   }});
  }


  async findEquipOne(id: number):Promise<any> {
    return this.prisma.equipment.findUnique({where:{id:Number(id)}});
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

  async updateEquip(id: number, data:Equipment):Promise<Equipment> {
    const {equip_name, img_url, amount, description} = data;
  
      const updateData: Partial<Equipment> = {}; //type Equipment มา แต่ให้ทุก property เป็น optional (?)
  

      if(equip_name) updateData.equip_name = equip_name;
      if(img_url) updateData.img_url = img_url;
      if(amount) updateData.amount = amount;
       if(description) updateData.description = description;

       if(img_url){
        try{
          await this.removeOldImage(id);
        
          console.log("Old image removed successfully");
        }catch(error){
           console.error("Failed to remove old image:", error.message);
        }
       }
       try{
        const updated = await this.prisma.equipment.update({
          where: {id:Number(id)},
          data:updateData,
        });
        return updated;
       }catch(error: any){
        console.error("Failed to update equipment:", error.message);
        throw error;
       }
  }

  async deleteEquip(id:number):Promise<any>{
    await this.removeOldImage(id)

    const getDisbursement = await this.prisma.disbursement.findMany({
      where: {equip_id:Number(id)}
    })

    if(getDisbursement !== null){
        const deleteDisbursement = await this.prisma.disbursement.deleteMany({
              where: {equip_id:Number(id)}
        });

    }

    return this.prisma.equipment.delete({
       where: { id: Number(id) }
    })

  }
}
