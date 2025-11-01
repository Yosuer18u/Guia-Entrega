import { IsString, IsEmail, IsInt, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'juan@mail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Juan Pérez', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  password: string;

  @ApiProperty({ example: '+50588888888', required: false })
  @IsOptional()
  @IsString()
  telephone?: string;

  @ApiProperty({ example: 1, description: 'ID del tenant asociado' })
  @IsInt()
  tenantId: number;
}
