import Link from 'next/link';

import { DASHBOARD_PAGES } from '@/config/pages-url.config';

export default function Home() {
	return (
		<div className='min-h-screen flex flex-col items-center justify-between bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-black text-gray-900 dark:text-white'>
			<main className='flex flex-col items-center justify-center flex-1 px-6 text-center'>
				<h1 className='text-4xl sm:text-6xl font-bold mb-4'>
					Welcome to{' '}
					<span className='bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent'>
						Weenkie
					</span>
				</h1>
				<p className='text-lg sm:text-xl max-w-2xl mb-8 text-gray-600 dark:text-gray-300'>
					Weenkie is a platform where users can practice their skills, manage
					their tasks, and grow every day. Sharpen your coding, stay productive,
					and reach your goals faster.
				</p>
				<div className='flex flex-col sm:flex-row gap-4'>
					<Link href={DASHBOARD_PAGES.HOME}>
						<button className='cursor-pointer px-6 py-3 rounded-lg bg-blue-800 text-white font-medium shadow group hover:border-b-2 hover:-translate-y-2 transition duration-300'>
							Get Started
						</button>
					</Link>
					<Link href={DASHBOARD_PAGES.PRICING}>
						<button className='px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-700 font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors duration-200'>
							Pricing
						</button>
					</Link>
				</div>
			</main>

			<footer className='w-full py-6 text-center text-sm text-gray-500 dark:text-gray-400'>
				<p>
					&copy; {new Date().getFullYear()} Weenkie. Built for learners, makers,
					and doers.
				</p>
			</footer>
		</div>
	);
}
