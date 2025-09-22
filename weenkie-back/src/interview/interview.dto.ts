// src/interview/dto.ts
import { IsArray, IsIn, IsOptional, IsString, ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'

export class MessageDto {
  @IsIn(['system', 'user', 'assistant'])
  role!: 'system' | 'user' | 'assistant'

  @IsString()
  content!: string
}

export class InterviewRequestDto {
  @IsString()
  role!: string // e.g. "Frontend", "Full-stack"

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MessageDto)
  history!: MessageDto[]

  @IsOptional()
  @IsString()
  model?: string // defaulted in service
}
