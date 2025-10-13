import CoreModule from '@/core/core_module';
import ConfigurationService from '@/core/services/configuration.service';
import AnnouncementModule from '@/modules/announcement/announcement.module';
import AuthModule from '@/modules/auth/auth.module';
import CondominiumModule from '@/modules/condominium/condominium.module';
import FileModule from '@/modules/file/file.module';
import FinanceModule from '@/modules/finance/finance.module';
import UsersModule from '@/modules/users/users.module';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [CoreModule],
      inject: [ConfigurationService],
      useFactory: (configurationService: ConfigurationService) => ({
        type: 'postgres',
        host: configurationService.get('DATABASE_HOST'),
        port: configurationService.get('DATABASE_PORT'),
        username: configurationService.get('DATABASE_USERNAME'),
        password: configurationService.get('DATABASE_PASSWORD'),
        database: configurationService.get('DATABASE_NAME'),
        entities: [__dirname + '/**/*.model{.ts,.js}'],
        logging: ['error'],
        synchronize: true,
      }),
    }),
    CoreModule,
    UsersModule,
    AuthModule,
    FileModule,
    AnnouncementModule,
    FinanceModule,
    CondominiumModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
