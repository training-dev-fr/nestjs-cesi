import { IsNotEmpty, IsString } from "class-validator";

export class CreateRoleDto {
        @IsString()
        @IsNotEmpty()
        label: string;
    
        @IsString()
        @IsNotEmpty()
        code: string;
}
