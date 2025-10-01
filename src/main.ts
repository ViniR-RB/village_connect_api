import ConfigurationService from '@/core/services/configuration.service';
import UserRoles from '@/modules/users/domain/entities/user_roles';
import ICreateUserUseCase from '@/modules/users/domain/usecase/i_create_user_use_case';
import { CREATE_USER_SERVICE } from '@/modules/users/symbols';
import { HttpStatus, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      whitelist: true,
    }),
  );
  const options = new DocumentBuilder()
    .setTitle('Base APi')
    .setDescription('Base Api')
    .setVersion('1.0')
    .addServer('http://localhost:3000/', 'DEV')
    .addTag('Base Api')
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);

  const createUserService = app.get<ICreateUserUseCase>(CREATE_USER_SERVICE);
  const configService = app.get<ConfigurationService>(ConfigurationService);
  await createUserAdmin(createUserService, configService);

  await app.listen(process.env.PORT ?? 3000);
}
async function createUserAdmin(
  service: ICreateUserUseCase,
  configService: ConfigurationService,
) {
  const adminEmail = configService.get('ADMIN_EMAIL');
  const adminPassword = configService.get('ADMIN_PASSWORD');
  const adminRole = UserRoles.ADMIN;

  await service.execute({
    name: 'Admin',
    email: adminEmail,
    password: adminPassword,
    role: adminRole,
  });
}
bootstrap();
