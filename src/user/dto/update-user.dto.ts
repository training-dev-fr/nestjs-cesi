import { IsBoolean, IsNotEmpty, IsString, ValidateIf } from 'class-validator';

export class UpdateUserDto{
        @ValidateIf((_object, value) => value !== undefined)
        @IsString()
        @IsNotEmpty()
        email?: string;
    
        @ValidateIf((_object, value) => value !== undefined)
        @IsString()
        @IsNotEmpty()
        password?: string;
}
