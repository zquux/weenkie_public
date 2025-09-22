export default function FreePlan() {
	return (
		<div className='relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-white/5 shadow-sm p-6 sm:p-8'>
			<div className='mb-2 inline-flex items-center gap-2 text-xs font-medium px-2 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300'>
				Current plan
			</div>
			<h3 className='text-xl font-semibold'>Free</h3>
			<p className='mt-1 text-sm text-gray-600 dark:text-gray-300'>
				Get started with essentials.
			</p>
			<div className='mt-6'>
				<div className='text-3xl font-bold'>$0</div>
				<div className='text-xs text-gray-500 dark:text-gray-400'>forever</div>
			</div>
			<ul className='mt-6 space-y-2 text-sm'>
				<li className='flex items-center gap-2'>
					<span className='h-1.5 w-1.5 bg-blue-500 rounded-full' />
					Task management
				</li>
				<li className='flex items-center gap-2'>
					<span className='h-1.5 w-1.5 bg-blue-500 rounded-full' />
					Pomodoro Timer
				</li>
				<li className='flex items-center gap-2'>
					<span className='h-1.5 w-1.5 bg-blue-500 rounded-full' />
					Time Blocking
				</li>
				<li className='flex items-center gap-2'>
					<span className='h-1.5 w-1.5 bg-blue-500 rounded-full' />
					Statistics Dashboard
				</li>
			</ul>

			<button
				disabled
				className='mt-8 w-full rounded-lg bg-gray-200 dark:bg-white/10 text-gray-600 dark:text-gray-300 py-2.5 font-medium cursor-not-allowed'
				title='You are on this plan'
			>
				You're on Free
			</button>
		</div>
	);
}
