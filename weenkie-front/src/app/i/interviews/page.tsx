'use client';

import { useEffect, useRef, useState } from 'react';

type Message = { role: 'user' | 'assistant'; content: string };

export default function InterviewPage() {
	const [messages, setMessages] = useState<Message[]>([]);
	const [input, setInput] = useState('');
	const [loading, setLoading] = useState(false);
	const scrollRef = useRef<HTMLDivElement | null>(null);

	// Auto-scroll on new message
	useEffect(() => {
		scrollRef.current?.scrollTo({
			top: scrollRef.current.scrollHeight,
			behavior: 'smooth'
		});
	}, [messages]);

	async function sendMessage() {
		if (!input.trim() || loading) return;

		const userMsg: Message = { role: 'user', content: input };
		setMessages(prev => [...prev, userMsg, { role: 'assistant', content: '' }]); // add placeholder immediately
		setInput('');
		setLoading(true);

		try {
			const res = await fetch('http://localhost:4200/api/interview/stream', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					role: 'Frontend',
					history: [...messages, userMsg]
				})
			});

			const reader = res.body!.getReader();
			const decoder = new TextDecoder();
			let assistantText = '';

			while (true) {
				const { done, value } = await reader.read();
				if (done) break;

				const chunk = decoder.decode(value);
				const lines = chunk.split('\n').filter(Boolean);

				for (const line of lines) {
					if (!line.startsWith('data:')) continue;
					const payload = line.replace(/^data:\s*/, '');
					if (payload === '[DONE]') continue;

					try {
						const json = JSON.parse(payload);
						const token = json.choices?.[0]?.delta?.content || '';
						if (token) {
							assistantText += token;
							setMessages(prev => {
								const copy = [...prev];
								copy[copy.length - 1] = {
									role: 'assistant',
									content: assistantText
								};
								return copy;
							});
						}
					} catch {}
				}
			}
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className='mx-auto max-w-3xl p-6'>
			<header className='mb-4 flex items-center justify-between'>
				<span className='rounded-full border bg-white px-3 py-1 text-xs text-slate-600 shadow-sm'>
					Role: Frontend Developer
				</span>
			</header>

			<div className='rounded-2xl border border-slate-200 bg-white shadow-sm backdrop-blur'>
				<div
					ref={scrollRef}
					className='h-[480px] overflow-auto p-4 space-y-3'
				>
					{messages.length === 0 && (
						<div className='flex h-full items-center justify-center text-slate-500'>
							Start by asking a question or paste your answer to get feedback.
						</div>
					)}

					{messages.map((m, i) => {
						const isUser = m.role === 'user';
						return (
							<div
								key={i}
								className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
							>
								<div
									className={[
										'max-w-[85%] rounded-2xl px-3 py-2 text-sm shadow-sm',
										isUser
											? 'bg-blue-600 text-white rounded-br-sm'
											: 'bg-slate-100 text-slate-800 rounded-bl-sm'
									].join(' ')}
								>
									{m.content}
								</div>
							</div>
						);
					})}

					{loading && (
						<div className='flex justify-start'>
							<div className='inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-700 shadow-sm'>
								<span className='relative flex h-2 w-2'>
									<span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-400 opacity-75'></span>
									<span className='relative inline-flex h-2 w-2 rounded-full bg-slate-500'></span>
								</span>
								Thinking…
							</div>
						</div>
					)}
				</div>

				<div className='border-t border-slate-200 p-3'>
					<div className='flex items-center gap-2'>
						<input
							className='flex-1 rounded-xl border text-black px-3 py-2 text-sm shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
							placeholder='Type your answer…'
							value={input}
							onChange={e => setInput(e.target.value)}
							onKeyDown={e => e.key === 'Enter' && sendMessage()}
							disabled={loading}
						/>
						<button
							onClick={sendMessage}
							disabled={loading || !input.trim()}
							className={[
								'rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition',
								loading || !input.trim()
									? 'bg-slate-200 text-slate-500 cursor-not-allowed'
									: 'bg-black text-white hover:opacity-90'
							].join(' ')}
						>
							{loading ? 'Sending…' : 'Send'}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
