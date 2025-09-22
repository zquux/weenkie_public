import { GanttChartSquare } from 'lucide-react';
import Link from 'next/link';

import { COLORS } from '@/constants/color.constants';

import { LogoutButton } from './LogoutButton';
import { MenuItem } from './MenuItem';
import { MENU } from './menu.data';

export function Sidebar() {
	return (
		<aside className='border-r border-r-border h-full bg-sidebar flex flex-col justify-between'>
			<div>
				<Link
					href='/'
					className='flex items-center gap-2.5 p-6 border-b border-b-border justify-center'
				>
					<span className='text-2xl font-bold relative bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent'>
						Weenkie
						<span className='absolute -top-1 -right-6 text-xs opacity-40 rotate-[18deg] font-normal'>
							beta
						</span>
					</span>
				</Link>
				<div className='p-3 relative'>
					<div className='p-2'>
						<LogoutButton />
					</div>

					{MENU.map(item => (
						<MenuItem
							item={item}
							key={item.link}
						/>
					))}
				</div>
			</div>
			<footer className='text-xs opacity-40 font-normal text-center p-6'>
				2025 &copy; With Love from{' '}
				<a
					href='https://www.linkedin.com/in/vovk-vladyslav/'
					target='_blank'
					rel='noreffer'
					className='hover:text-primary text-purple-400 transition-colors'
				>
					Vladyslav Vovk
				</a>
				<br />
				All rights reserved.
			</footer>
		</aside>
	);
}
