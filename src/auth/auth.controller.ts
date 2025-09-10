import { Controller, Get, Post, Body, Put, Param, Delete, Res,UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response } from 'express';
import {User} from './auth.model'
import {Login} from './login.model'
import { LocalAuthGuard } from "src/token/local/local-auth.guard";
import { JwtAuthGuard } from "src/token/jwt/jwt-auth.guard";



@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

@UseGuards(JwtAuthGuard)
@Post('signup')
async createNewUser(@Body() postData: any, @Res() res: Response): Promise<any> {
  if (!postData.fname || !postData.lname || !postData.email || !postData.password || !postData.cpassword || !postData.profile) {
    return res.status(400).json({ message: 'Content is not empty' });
  }
  try {
    if (postData.password === postData.cpassword) {
      const data = await this.authService.create(postData);
      return res.status(201).json(data);
    } else {
      return res.send({ message: 'Password does not matches' });
    }
  } catch (error) {
    return res.status(500).json({ error: 'Error creating user', details: error.message });
  }
}


  @Post('login')
  async login(@Body() postData: Login, @Res() res:Response):Promise<any>{
    if(!postData.email || !postData.password){
      return res.status(400).json({ message: 'Email and Password are required' });
    }
    try{
      const user = await this.authService.validateUser(postData.email, postData.password);
      if (user === null) {
        return res.status(401).json({ message: 'Invalid Email' });
      }

      if(typeof user === 'string'){
         return res.status(404).json({ message: user }); 
      }

      const loginResult = await this.authService.login(user);

      return res.status(200).json(loginResult);
    }catch(error){
      return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get('checkEmail/:email')
  async checkEmail(@Param('email') email:string ,@Res() res:Response):Promise<any>{
    if(!email){
      res.status(400).json({ message: 'Emai is required' }); 
    }
    try{
      const checkemail =await this.authService.checkEmail(email);
      if(checkemail){
        return res.status(200).json(checkemail);
      }else{
        return res.status(404).json({message:'Not Found this email'});
      }
    }catch(error){
      return res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async findAllUsers(@Res() res:Response):Promise<any>{
    try{
      const user = await this.authService.getAllUsers();
      return res.status(200).json(user);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get('/:id')
  async findOneUsers(@Param('id') id:number ,@Res() res:Response):Promise<any>{
    try{
      const user = await this.authService.getOneUsers(id);
      return res.status(200).json(user);
    }catch(error){
      return res.status(500).json({ error: 'Error message' });
    }
  }

  @UseGuards(JwtAuthGuard)
  @Put('updateUser/:id')
  async updateUser(@Param('id') id:number, @Body() postData:any , @Res() res:Response):Promise<any>{
      if(!postData.fname && !postData.lname && !postData.email && !postData.profile){
      return res.status(400).json({error:'Content is not empty'});
    }

    try{
      const updateEquip = await this.authService.updateUser(id, postData);
      if(updateEquip){
        return res.status(201).json(updateEquip);
      }else{
        return res.status(404).json({error:'This User ID ' +id + 'is not found.'});
      }
  
    }catch(error){
       return res.status(500).json({ error: 'Error message' });
    }
  }

  @UseGuards(JwtAuthGuard)
  @Delete('deleteUser/:id')
  async deleteUser(@Param('id') id: number, @Res() res:Response):Promise<any> {
    try{
      const user = await this.authService.deleteUser(id);
      if(user){
        return res.status(200).json({message:'Delete User Id ' + id + ' is Successfully'});
      }else{
        return res.status(404).json({message:'This User Id ' + id + 'is not found'});
      }
    }catch(error){
      console.log(error);
      return res.status(500).json({error:error});
      // if(error.code === '2025'){
      //   return res.status(404).json({message:``})
      // }
    }
  }
}
