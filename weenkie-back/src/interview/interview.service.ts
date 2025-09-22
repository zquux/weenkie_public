// interview.service.ts
import { Injectable, InternalServerErrorException } from '@nestjs/common';
 

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions'

@Injectable()
export class InterviewService {
  private readonly apiKey = process.env.OPENAI_API_KEY!

  private systemPrompt(role: string) {
    return {
      role: 'system',
      content: `You are a senior interviewer for a ${role} role. Ask one question at a time. 
                After each answer, briefly acknowledge and optionally ask a targeted follow-up. 
                Every 2-3 questions, emit a short JSON feedback block: {"rubric":"...","score":0-10,...}.
                Keep questions concise (<40 words). Be professional and supportive.`,
    }
  }

  async complete(body: { role: string; history: any[]; model?: string }) {
    const res = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: body.model ?? 'gpt-4o-mini',
        messages: [
          { role: 'system', content: this.systemPrompt(body.role) },
          ...body.history,
        ],
      }),
    })

    return res.json()
  }

  async stream(body: { role: string; history: any[]; model?: string }) {
    const model = body.model ?? 'gpt-4o-mini'
    const messages = [this.systemPrompt(body.role), ...body.history.slice(-10)]

    const res = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        temperature: 0.6,
        stream: true,
        messages,
      }),
    })

    if (!res.ok || !res.body) {
      const text = await res.text().catch(() => '')
      throw new InternalServerErrorException(
        `OpenAI stream error: ${res.status} ${text}`,
      )
    }

    return res.body 
  }
}
