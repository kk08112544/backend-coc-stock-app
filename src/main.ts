import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

    // อนุญาตให้ frontend เข้าถึง API
  app.enableCors({
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true, // ถ้าใช้ cookies / auth
  });


  await app.listen(process.env.PORT ?? 3002);
}
bootstrap();
