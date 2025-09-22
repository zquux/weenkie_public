// src/interview/interview.controller.ts
import {
  Body,
  Controller,
  HttpCode,
  Post,
  Res,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common'
import { InterviewService } from './interview.service'
import { InterviewRequestDto } from './interview.dto'
import fetch from 'cross-fetch'

import type {Response} from "express"

@Controller('interview')
export class InterviewController {
  constructor(private readonly svc: InterviewService) {}

  @Post()
  @HttpCode(200)
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async complete(@Body() dto: InterviewRequestDto) {
    return this.svc.complete(dto)
  }

  @Post('stream')
  @HttpCode(200)
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async stream(@Body() dto: InterviewRequestDto, @Res() res: Response) {
    const stream = await this.svc.stream(dto)

    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache, no-transform')
    res.setHeader('Connection', 'keep-alive')

    // Optional: send heartbeats every 15s so proxies don’t close the connection
    const heartbeat = setInterval(() => res.write(':heartbeat\n\n'), 15000)

    const reader = stream.getReader()
    const decoder = new TextDecoder()

    res.flushHeaders?.()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      const chunk = decoder.decode(value, { stream: true })
      res.write(chunk) // Forward OpenAI's SSE as-is
    }

    clearInterval(heartbeat)
    res.end()
  }
}
