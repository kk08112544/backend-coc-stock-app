import { Controller, Get, Post, Body, Put, Param, Delete, Res,UseGuards } from '@nestjs/common';
import { DisbursementService } from './disbursement.service';
import type {Response} from 'express';
import {Disbursement} from './disbursement.model';
import { LocalAuthGuard } from "src/token/local/local-auth.guard";
import { JwtAuthGuard } from "src/token/jwt/jwt-auth.guard";

 @UseGuards(JwtAuthGuard)
@Controller('api/disbursement')
export class DisbursementController {
  constructor(private readonly disbursementService: DisbursementService) {}

  
@Post('createNewDisbursement')
async createNewDisbursement(
  @Body() postData: Disbursement[],
  @Res() res: Response
) {
  if (!Array.isArray(postData) || postData.length === 0) {
    return res.status(400).json({ message: 'Content cannot be empty' });
  }

  for (const item of postData) {
    if (!item.cart_id || !item.user_id || !item.equip_id || !item.amount_borrow) {
      return res.status(400).json({ message: 'All disbursement fields are required' });
    }
  }

  try {
    const disbursement = await this.disbursementService.create(postData);
    return res.status(201).json(disbursement);
  } catch (error) {
    return res.status(500).json({ error: 'Error creating disbursement', details: error.message });
  }
}

  

  @Get()
  async findAlldisbursement(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getAllDisbursement();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

    @Get('disbursement_today')
  async findAlldisbursementToday(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getAllDisbursementToday();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @Get('Accepted_All')
  async findAcceptedAll(@Res() res:Response):Promise<any>{
    try{
      const acceptedAll = await this.disbursementService.getAcceptedAll();
      return res.status(200).json(acceptedAll);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

    @Get('Accepted_Today')
  async findAcceptedToday(@Res() res:Response):Promise<any>{
    try{
      const acceptedToday = await this.disbursementService.getAcceptedToday();
      return res.status(200).json(acceptedToday);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  


    @Get('Rejected_All')
  async findRejectedAll(@Res() res:Response):Promise<any>{
    try{
      const RejectedAll = await this.disbursementService.getRejectedAll();
      return res.status(200).json(RejectedAll);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

      @Get('Rejected_Today')
  async findRejectedToday(@Res() res:Response):Promise<any>{
    try{
      const RejectedToday = await this.disbursementService.getRejectedToday();
      return res.status(200).json(RejectedToday);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @Get('total_of_disbursement')
  async findTotalAlldisbursement(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getTotalAllDisbursement();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @Get('total_of_disbursement_today')
  async findTotalAlldisbursementToday(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getTotalAllDisbursementToday();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @Get('total_of_accept')
  async findTotalAllAccept(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getTotalAllAccept();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @Get('total_of_accept_today')
  async findTotalAllAcceptToday(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getTotalAllAcceptToday();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @Get('total_of_rejected')
  async findTotalAllRejected(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getTotalAllRejected();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

    @Get('total_of_rejected_today')
  async findTotalAllRejectedToday(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getTotalAllRejectedToday();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  

  @Get('newdisbursement')
  async findNewdisbursement(@Res() res:Response):Promise<any> {
    try{
      const disbursement = await this.disbursementService.getNewDisbursement();
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @Get('findMyNewdisbursement/:user_id')
  async findMyNewdisbursement(@Param('user_id') user_id:number, @Res() res:Response):Promise<any> {

    try{
      const disbursement = await this.disbursementService.findMyNewdisbursement(user_id);
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({error:'Error message'});
    }
    // return this.disbursementService.findOne(+id);
  }

  
  @Get('findMyEditStatusdisbursement/:user_id')
  async findMyEditStatusdisbursement(@Param('user_id') user_id:number, @Res() res:Response):Promise<any> {

    try{
      const disbursement = await this.disbursementService.findMyEditStatusdisbursement(user_id);
      return res.status(200).json(disbursement);
    }catch(error){
      return res.status(500).json({error:'Error message'});
    }
    // return this.disbursementService.findOne(+id);
  }


  @Put('updatedisbursement')
  async updateManyDisbursement(
    @Body() postData:{ids:number[],status_id:number},
    @Res() res:Response
  ):Promise<any>{
      if(!postData.status_id && (!postData.ids || postData.ids.length===0)){
        return res.status(400).json({ message: 'Status Id and Ids are required' });
      }

      try{
        const result = await this.disbursementService.updateManyDisbursement(postData.ids,postData.status_id);

        if(result.length === 0 ){
          return res.status(404).json({message:'No disbursements found for given ids'});
        }
        return res.status(200).json(result);
      }catch(error){
        return res.status(500).json({ error: error.message });
      }
  }

  @Post('searchStatus/:status_id')
  async searchStatus(@Param('status_id') status_id: number, @Res() res:Response):Promise<any> {
     try{
      const result = await this.disbursementService.searchStatus(status_id);
      if(result){
        return res.status(200).json(result);
      }else{
        return res.status(404).json({message:' This Status ID  ' + status_id + ' not found'});
      }
    }catch(error){
      return res.status(500).json({error:'Error message'});
    }
  }
}
