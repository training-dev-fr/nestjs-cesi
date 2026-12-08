import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { UserModule } from './user/user.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthModule } from './auth/auth.module';
import {ConfigModule} from '@nestjs/config';
import { RoleModule } from './role/role.module';
import { AuthGuard } from './auth/guards/auth/auth.guard';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuard } from './auth/guards/roles/roles.guard';
import { WeatherModule } from './weather/weather.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'task-api',
    }),
    TasksModule,
    UserModule,
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'task',
      autoLoadModels: true,
      synchronize: true,
      logging: false,
      sync: {
        alter:true
      }
    }),
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true
    }),
    RoleModule,
    WeatherModule
  ],
  controllers: [AppController],
  providers: [AppService,{
    provide: APP_GUARD,
    useClass: AuthGuard
  },{
    provide: APP_GUARD,
    useClass: RolesGuard
  }],
})
export class AppModule {}
