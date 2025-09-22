import { Transform } from "class-transformer";
import { IsEmail, IsEnum, IsNumber, IsOptional, IsString, Max, Min, MinLength } from "class-validator";
import { Role } from "prisma/generated/client";

export class PomodoroSettingsDto {
    @IsOptional()
    @IsNumber()
    @Min(1)
    workInterval?: number

    @IsOptional()
    @IsNumber()
    @Min(1)
    breakInterval?: number

    @IsOptional()
    @IsNumber()
    @Min(1)
    @Max(10)
    intervalsCount?: number
}

export class UserDto extends PomodoroSettingsDto {
    @IsOptional()
    @IsEmail()
    email?: string

    @IsOptional()
    @IsString()
    name?: string
    
    @IsOptional()
    @MinLength(6, {
        message: 'Password must be at least 6 characters long'
    })
    @IsString() 
    password?: string


    @IsEnum(Role)
    @IsOptional()
    @Transform(({value}) => ('' + value).toLowerCase())
    role?: Role

    @IsOptional()
    @IsString()
    stripeCustomerId?: string
}