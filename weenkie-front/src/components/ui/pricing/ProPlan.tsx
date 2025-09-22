import Link from 'next/link';

interface Props {
	onClick: () => void;
}

export default function ProPlan({ onClick }: Props) {
	return (
		<div className='relative rounded-2xl border border-blue-300/60 dark:border-blue-500/30 bg-white/70 dark:bg-white/10 shadow-md p-6 sm:p-8'>
			<div className='mb-2 inline-flex items-center gap-2 text-xs font-medium px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-200'>
				Most popular
			</div>
			<h3 className='text-xl font-semibold'>Pro</h3>
			<p className='mt-1 text-sm text-gray-600 dark:text-gray-300'>
				Power features for serious growth.
			</p>
			<div className='mt-6'>
				<div className='text-3xl font-bold'>$19.99</div>
				<div className='text-xs text-gray-500 dark:text-gray-400'>
					per month
				</div>
			</div>
			<ul className='mt-6 space-y-2 text-sm'>
				<li className='flex items-center gap-2'>
					<span className='h-1.5 w-1.5 bg-blue-500 rounded-full' />
					Everything is in a free, plus
				</li>
				<li className='flex items-center gap-2'>
					<span className='h-1.5 w-1.5 bg-blue-500 rounded-full' />
					Unlimited tasks & projects
				</li>
				<li className='flex items-center gap-2'>
					<span className='h-1.5 w-1.5 bg-blue-500 rounded-full' />
					Advanced Analytics
				</li>
				<li className='flex items-center gap-2'>
					<span className='h-1.5 w-1.5 bg-blue-500 rounded-full' />
					<span className='px-3 py-1 rounded-full text-white text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600'>
						Access to Mock Interviews
					</span>
				</li>
			</ul>

			<button
				className='mt-8 w-full inline-flex items-center justify-center rounded-lg bg-blue-600 text-white py-2.5 font-medium shadow hover:border-b-2 hover:-translate-y-2 transition duration-300'
				onClick={() => onClick()}
			>
				Get Pro
			</button>
		</div>
	);
}
