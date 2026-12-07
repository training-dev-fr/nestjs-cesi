import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-tasks.dto';
import { Task } from './task.interface';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
    private tasks: any[] = [];
    private nextId: number = 1;

    create(dto: CreateTaskDto): Task {
        const task: Task = {
            id: this.nextId++,
            title: dto.title,
            completed: false
        }
        this.tasks.push(task);
        return task;
    }

    findAll(): Task[] {
        return this.tasks;
    }

    findOne(id: number): Task {
        const task = this.tasks.find(t => t.id === id);
        if(!task){
            throw new NotFoundException("Tâche introuvable");
        }
        return task;
    }

    update(id: number, dto: UpdateTaskDto): Task {
        let task = this.findOne(id);
        if (dto.title) {
            task.title = dto.title;
        }
        if (dto.completed) {
            task.completed = dto.completed;
        }
        return task;
    }

    remove(id: number): void {
        this.tasks = this.tasks.filter(t => t.id !== id);
    }
}
