import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import coockieParser from "cookie-parser"
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as bodyParser from "body-parser"

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use('/api/pricing/stripe/webhooks', bodyParser.raw({ type: 'application/json' }));
  app.use(bodyParser.json());

  app.setGlobalPrefix('api')
  app.use(coockieParser())
  app.enableCors({
    origin: ['http://localhost:3000'],
    credentials: true,
    exposedHeaders: 'set-cookie'
  })

  const config = new DocumentBuilder()
  .setTitle('My API')                
  .setDescription('API documentation') 
  .setVersion('1.0')                   
  .addBearerAuth()                     
  .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 4200);
}
bootstrap();
