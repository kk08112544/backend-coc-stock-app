import { Injectable } from "@nestjs/common";
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import {Upload} from '@aws-sdk/lib-storage';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class AwsService{

  private readonly s3:S3Client;
  private readonly bucketName:string;

  constructor(){
  this.bucketName = process.env.AWS_BUCKET_NAME!;
  this.s3 = new S3Client({
    region:process.env.AWS_REGION!,
    credentials:{
      accessKeyId:process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey:process.env.AWS_SECRET_ACCESS_KEY!,
    },
  });
}

async UploadedFile(file: Express.Multer.File){
  try{
    // const key = `Fileupload-${Date.now()}-${file.originalname}`;
    const extArray = file.mimetype.split("/"); //ตัดสริงออกมาเป็น array image/jpeg -> ['image','jpeg']
    const extension = extArray[extArray.length - 1]; //ดึงค่าสุดท้ายจาก array ที่ split มา  ['image','png'] -> png

    // ตั้งชื่อไฟล์
    const key = `Fileupload-${Date.now()}.${extension}`; //timestamp now ms .file name

    const upload = new Upload({
      client: this.s3,
      params: {
        // Bucket: this.bucketName,
        Bucket:  process.env.AWS_BUCKET_NAME,
        Key: key,
        Body: file.buffer, //file in binary data
        ContentType: file.mimetype, 
      },
    });

    await upload.done(); // ทำการอัปโหลด

    return  {
      status: 200,
      message: 'Upload success',
      url: `https://s3.${process.env.AWS_REGION}.amazonaws.com/${this.bucketName}/${key}`,
    };
  }catch(error){
     console.error('Upload failed:', error);
    return {
       status: 500,
      message: 'Upload failed',
      error: error,
    };
  }
}
}

