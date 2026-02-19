import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { config } from 'dotenv';

config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: process.env.NODE_ENV === 'test' ? 'sqlite' : 'mysql',
      database: process.env.NODE_ENV === 'test' ? ':memory:' : process.env.DB_DATABASE || 'dnc_materia13',
      host: process.env.DB_HOST || 'localhost',
      port: process.env.NODE_ENV === 'test' ? undefined : Number(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      autoLoadEntities: true,
      synchronize: true,
      logging: process.env.NODE_ENV === 'test' ? false : true,
    }),
    UserModule,
    AuthModule
  ]
})
export class AppModule {}
