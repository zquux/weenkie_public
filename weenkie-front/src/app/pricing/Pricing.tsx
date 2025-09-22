'use client';

import Link from 'next/link';

import FreePlan from '@/components/ui/pricing/FreePlan';
import ProPlan from '@/components/ui/pricing/ProPlan';

import { useRedirectUser } from './useRedirectUser';

export default function Pricing() {
	const { redirectUser } = useRedirectUser();
	return (
		<div className='min-h-screen flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-black text-gray-900 dark:text-white'>
			<header className='w-full max-w-5xl mx-auto px-6 py-10 flex items-center justify-between'>
				<h1 className='text-2xl sm:text-3xl font-bold'>
					<Link href='/'>
						<span className='bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent'>
							Weenkie
						</span>
					</Link>
				</h1>
				<Link
					href='/'
					className='text-sm opacity-80 hover:opacity-100'
				>
					← Back
				</Link>
			</header>

			<main className='w-full max-w-5xl mx-auto px-6 pb-20'>
				<div className='text-center mb-10'>
					<h2 className='text-3xl sm:text-5xl font-extrabold tracking-tight'>
						Choose your plan
					</h2>
					<p className='text-gray-600 dark:text-gray-300 mt-3'>
						Practice skills, manage tasks, and grow every day.
					</p>
				</div>

				<div className='grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2'>
					<FreePlan />
					<ProPlan onClick={redirectUser} />
				</div>

				<p className='text-center text-xs mt-10 text-gray-500 dark:text-gray-400'>
					Prices in USD. Taxes may apply.
				</p>
			</main>

			<footer className='w-full py-6 text-center text-sm text-gray-500 dark:text-gray-400'>
				© {new Date().getFullYear()} Weenkie — built for learners, makers, and
				doers.
			</footer>
		</div>
	);
}
