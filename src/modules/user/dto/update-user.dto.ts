import { IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UpdateUserDTO {
    @IsOptional()
    @IsString({ message: 'Debe ser una cadena' })
    @MaxLength(100)
    @MinLength(3, { message: 'Debe tener al menos 3 caracteres' })
    name?: string;

    @IsOptional()
    @IsString({ message: 'Debe ser una cadena' })
    @MaxLength(100)
    @MinLength(3, { message: 'Debe tener al menos 3 caracteres' })
    lastname?: string;
}