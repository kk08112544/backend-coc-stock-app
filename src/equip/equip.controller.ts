import { Controller, Get, Post, Body, Put, Param, Delete, Res,UseGuards } from '@nestjs/common';
import { EquipService } from './equip.service';
import type { Response } from 'express';
import {Equipment} from './equip.model'
import { LocalAuthGuard } from "src/token/local/local-auth.guard";
import { JwtAuthGuard } from "src/token/jwt/jwt-auth.guard";

 @UseGuards(JwtAuthGuard)
@Controller('api/equip')
export class EquipController {
  constructor(private readonly equipService: EquipService) {}

  @Post('createNewEquip')
  async createNewEquip(@Body() postData: Equipment, @Res() res: Response) : Promise<any>{
     if(!postData.equip_name || !postData.img_url || !postData.amount || !postData.description){
       return res.status(400).json({ message: 'Content is not empty' });
     }

     try{
      const data = await this.equipService.create(postData);
      return res.status(201).json(data);
     }catch(error){
      return res.status(500).json({ error: 'Error creating equipment', details: error.message });
     }
  }

  @Get()
  async getAllEquip(@Res() res:Response):Promise<any> {
    try{
      const equip = await this.equipService.getAllEquip();
      return res.status(200).json(equip);
    }catch(error){
       return res.status(500).json({ error: 'Error message' });
    }
  }

    @Get('findEquipDisburse')
  async getEquipDisburse(@Res() res:Response):Promise<any> {
    try{
      const equip = await this.equipService.getEquipDisburse();
      return res.status(200).json(equip);
    }catch(error){
       return res.status(500).json({ error: 'Error message' });
    }
  }

  @Get('findEquipOne/:id')
  async findEquipOne(@Param('id') id: number, @Res() res:Response):Promise<any> {
    
    try{
      const equip = await this.equipService.findEquipOne(id);
      if(equip){
        return res.status(200).json(equip);
      }else{
        return res.status(404).json({message:' This Equipment ' + id + ' is not found'});
      }
    }catch(error){
      return res.status(500).json({error:'Error message'});
    }
  }

  @Put('updateEquip/:id')
  async updateEquip(@Param('id') id: number, @Body() postData:Equipment, @Res() res:Response):Promise<any> {
    if(!postData.equip_name && !postData.img_url && !postData.amount && !postData.description){
      return res.status(400).json({error:'Content is not empty'});
    }

    try{
      const updateEquip = await this.equipService.updateEquip(id, postData);
      if(updateEquip){
        return res.status(201).json(updateEquip);
      }else{
        return res.status(404).json({error:'This Equipment ID ' +id + 'is not found.'});
      }
  
    }catch(error){
       return res.status(500).json({ error: 'Error message' });
    }
  }

  @Delete('deleteEquip/:id')
  async deleteEquip(@Param('id') id: number, @Res() res:Response):Promise<any> {
    try{
      const equip = await this.equipService.deleteEquip(id);
      if(equip){
        return res.status(200).json({message:'Delete Equipment Id ' + id + ' is Successfully'});
      }else{
        return res.status(404).json({message:'This Equipment Id ' + id + 'is not found'});
      }
    }catch(error){
      return res.status(500).json({error:'Error message'});
    }
  }
}
