import { Controller,Post, Req, Res, Param, UseInterceptors } from '@nestjs/common';
import { AwsService } from './aws.service';
import { FileInterceptor } from "@nestjs/platform-express";
import type  { Request, Response } from "express";

interface MulterRequest extends Request {
  file: Express.Multer.File;
}


@Controller('api/aws')
export class AwsController {
  constructor(private readonly awsService: AwsService) {}
  

  @Post("upload")
  @UseInterceptors(FileInterceptor("file")) // ชื่อฟิลด์ 'file' ตรงกับ client
  async uploadFile(@Req() req: MulterRequest,@Res() res: Response):Promise<any> {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  const result = await this.awsService.UploadedFile(req.file);

    if (result.status === 200) {
      return res.status(200).json(result);
    } else {
      return res.status(500).json(result);
    }
}
}
