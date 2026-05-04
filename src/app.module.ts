import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { BreedsModule } from './breeds/breeds.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST', '127.0.0.1'),
        port: Number(configService.get<string>('DB_PORT', '3308')),
        username: configService.get<string>('DB_USER', 'nest_user'),
        password: configService.get<string>('DB_PASSWORD', 'nest_password'),
        database: configService.get<string>('DB_NAME', 'nest_db'),
        autoLoadEntities: true, // las entidades se cargan automáticamente
        synchronize: false, // Ojo, en true se podrían perder datos de produción.
      }),
    }),
    CatsModule,
    BreedsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
