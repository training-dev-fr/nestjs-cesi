import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Task } from './entity/task.entity';
import { Model } from 'sequelize-typescript';
import { User } from '../user/entity/user.entity';

@Injectable()
export class TasksService {
    constructor(
        @InjectModel(Task)
        private readonly taskModel: typeof Task
    ) { }

    create(dto: CreateTaskDto): Promise<Task> {
        return this.taskModel.create({
            title: dto.title,
            userId: dto.userId
        })
    }

    findAll(): Promise<Task[]> {
        return this.taskModel.findAll();
    }

    async findOne(id: number): Promise<Task> {
        const task = await this.taskModel.findOne({
            where: {
                id: id
            },
            include: [User]
        });
        if (!task) {
            throw new NotFoundException("Tâche introuvable");
        }
        return task;
    }

    async update(id: number, dto: UpdateTaskDto): Promise<Task> {
        let task = await this.findOne(id);
        if (dto.title) {
            task.title = dto.title;
        }
        if (dto.completed) {
            task.completed = dto.completed;
        }
        await task.save();
        return task;
    }

    remove(id: number): void {
        this.taskModel.destroy({
            where: {
                id: id
            }
        });
    }
}
