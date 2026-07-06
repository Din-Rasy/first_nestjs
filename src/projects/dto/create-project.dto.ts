import { IsNotEmpty, IsOptional, IsString } from "class-validator";
export class CreateProjectDto{
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsString()
    @IsNotEmpty()
    tech: string;

    @IsString()
    @IsOptional()
    detail?: string;
}