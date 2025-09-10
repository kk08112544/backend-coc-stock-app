import { Controller, Get, Post, Body, Put, Param, Delete, Res,UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import type {Response} from 'express';
import {Cart} from './cart.model';
import { LocalAuthGuard } from "src/token/local/local-auth.guard";
import { JwtAuthGuard } from "src/token/jwt/jwt-auth.guard";


@UseGuards(JwtAuthGuard)
@Controller('api/cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post('createNewCart')
  async createNewCart(@Body() postData:Cart, @Res() res:Response):Promise<any> {
    if(!postData.user_id || !postData.equip_id || !postData.amount_borrow){
      return res.status(400).json({ message: 'Content is not empty' });
    }

    try{
      const cart = await this.cartService.create(postData);
      if(cart){
         return res.status(201).json(cart);
      }else if((cart as any).error){
        return res.json({message:(cart as any).error});
      }
     
    }catch(error){
      return res.status(500).json({ error: 'Error creating cart', details: error.message });
    }
  }

  @Get('findMyCart/:user_id')
  async findMyCart(@Param('user_id') user_id: number, @Res() res:Response):Promise<any> {
    try{
      const cart = await this.cartService.findMyCart(user_id);
      if(cart){
        return res.status(200).json(cart);
      }else{
        return res.status(404).json({message:' This User ID  ' + user_id + ' do not have equipment in the cart'});
      }
    }catch(error){
      return res.status(500).json({error:'Error message'});
    }
  }


  @Put('updateCart/:id')
async updateCart(@Param('id') id: number, @Body() postData: {amount_borrow: number }, @Res() res: Response): Promise<any> {
  if (!postData.amount_borrow) {
    return res.status(400).json({ message: 'amount_borrow and equip_id are required' });
  }

  try {
    const result = await this.cartService.updateCart(id, postData);

    if(result===null){
       return res.status(404).json({message:' This ID  ' + id + ' is not found.'});
    }

    if (result.error) {
      return res.status(400).json({ message: result.error });
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error: error });
  }
}

  @Delete('deleteManyCarts')
async deleteManyCarts(
  @Body('ids') ids: number[],
  @Res() res: Response
): Promise<any> {
  try {
    const result = await this.cartService.deleteManyCarts(ids);
    return res.status(200).json({
      message: `Deleted ${result.deletedCount} cart(s) successfully`,
      details: result.details,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

}
