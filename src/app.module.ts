import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
// import { FileModule } from './common/file/file.module';
import { FileModule } from './common/file/file.module';
import { FileController } from './file/file.controller';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'yess',
      password: process.env.DB_PASSWORD || 'yess',
      database: process.env.DB_DATABASE || 'nest',
      autoLoadEntities: true,
      synchronize: false,
    }),
    UsersModule,
    FileModule,
    AuthModule,
    // FileModule,
  ],
  controllers: [AppController, FileController],
  providers: [AppService],
})
export class AppModule {}
