import { IsBoolean, IsNotEmpty, IsString, ValidateIf } from 'class-validator';

export class UpdateTaskDto{
    @ValidateIf((_object, value) => value !== undefined)
    @IsString()
    @IsNotEmpty()
    title?: string;

    @ValidateIf((_object, value) => value !== undefined)
    @IsBoolean()
    completed?: boolean
}