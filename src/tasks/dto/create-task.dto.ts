import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateTaskDto{
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsInt()
    @IsNotEmpty()
    userId: number;
}