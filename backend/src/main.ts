import * as express from 'express';
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { AllExceptionFilter } from './infrastructure/common/filters/exception.filter';
import { LoggerService } from './infrastructure/services/logger/logger.service';
import * as dotenv from 'dotenv';
import { RemovePasswordInterceptor } from './infrastructure/common/interceptors/remove-password.interceptor';
import { SeedService } from './infrastructure/common/seed/seed.service';

async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(AppModule, { cors: true });
  const port = Number(process.env.PORT ?? 9000);

  app.setGlobalPrefix('api');

  // Filter
  app.useGlobalFilters(new AllExceptionFilter(new LoggerService()));

  // Pipes
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  // interceptors
  const reflector = app.get(Reflector);
  app.useGlobalInterceptors(new ClassSerializerInterceptor(reflector));
  app.useGlobalInterceptors(new RemovePasswordInterceptor());

  // Media
  app.enableCors();
  app.use('/public', express.static(join(__dirname, '..', 'public')));

  // Seed demo data in development so the app is easier to showcase
  if (process.env.NODE_ENV !== 'production') {
    const seedService = app.get(SeedService);
    const seedResult = await seedService.seed();
    if (seedResult?.seeded) {
      console.log('Demo data seeded successfully.');
      console.log(
        `Demo login: ${seedResult.demoCredentials.email} / ${seedResult.demoCredentials.password}`,
      );
    }
  }

  const config = new DocumentBuilder()
    .setTitle('My Coach API')
    .setVersion('1.0.0')
    .addBearerAuth()
    .setDescription('Backend API for the My Coach fitness platform demo')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/swagger', app, document);

  await app.listen(port);
}
bootstrap();
