import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('WattWise API')
    .setDescription(
      'WattWise backend API for prepaid electricity management in Nigeria. Integrates with Interswitch Bills Payment API.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('auth', 'User onboarding and authentication')
    .addTag('disco', 'Electricity distribution companies (DISCOs)')
    .addTag('appliances', 'Appliance management')
    .addTag('usage', 'Energy usage tracking')
    .addTag('electricity', 'Buy electricity tokens via Interswitch')
    .addTag('meter', 'Meter recharge (mock remote recharge)')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`WattWise API running on http://localhost:${port}`);
  console.log(`Swagger docs at http://localhost:${port}/docs`);
}
bootstrap();
