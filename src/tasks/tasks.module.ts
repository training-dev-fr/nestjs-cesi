import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Task } from './entity/task.entity';
import { WeatherModule } from '../weather/weather.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Task]),
    WeatherModule
],
  controllers: [TasksController],
  providers: [TasksService]
})
export class TasksModule {}
