import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import { BadRequestException, Logger, ValidationPipe } from '@nestjs/common';
import mongoose, { connection } from 'mongoose';
import { GlobalExceptionFilter } from './core/errors/global-exception.error';


async function bootstrap() {
  mongoose.set('sanitizeFilter', true);
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: '*',
  });
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    stopAtFirstError: true,
    exceptionFactory: (errors) => {
      console.log(JSON.stringify(errors, null, 2)); // Add this line for debugging

      const firstError = errors[0];
      const constraints = firstError?.constraints;
      const message = constraints ? Object.values(constraints)[0] : 'Bad Request';
      return new BadRequestException(message);
    }
  }));
  app.useGlobalFilters(new GlobalExceptionFilter())
  app.use(helmet())
  await app.listen(process.env.PORT ?? 3000);
  Logger.log(`🚀 App is listening on http://localhost:${process.env.PORT}`, 'Bootstrap');
  connection.on('error', (err) => {
    Logger.error(`❌ MongoDB connection error: ${err}`, '', 'Mongoose');
  });
}
bootstrap();
