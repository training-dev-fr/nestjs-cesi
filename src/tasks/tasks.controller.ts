import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { TasksService} from './tasks.service';
import { CreateTaskDto } from './dto/create-tasks.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {

    constructor(private readonly tasksService: TasksService){

    }

    @Get()
    findAll(){
        return this.tasksService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number){
        return this.tasksService.findOne(id);
    }

    @Post()
    create(@Body() task: CreateTaskDto){
        return this.tasksService.create(task);
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTaskDto){
        return this.tasksService.update(id, dto);
    }

    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id', ParseIntPipe) id: number){
        this.tasksService.remove(id)
    }

}
