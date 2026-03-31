import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";

export class CreateTaskDto {
    
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    @MinLength(3)
    name: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(500)
    @MinLength(3)
    description: string;
    
    @IsBoolean()
    @IsNotEmpty()
    priority: boolean;

    // @IsNumber()
    // @IsInt()
    // user_id: number;
}