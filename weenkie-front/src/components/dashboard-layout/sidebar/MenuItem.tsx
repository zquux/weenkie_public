import Link from 'next/link';

import { IMenuItem } from './menu.interface';

export function MenuItem({ item }: { item: IMenuItem }) {
	return (
		<div>
			<Link
				href={item.link}
				className='flex gap-2.5 items-center py-1.5 mt-2 px-6 transition-colors hover:bg-border rounded-lg'
			>
				<item.icon />
				<span className='relative'>
					{item.name}{' '}
					<span className='text-sm text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600'>
						{item.label}
					</span>
				</span>
			</Link>
		</div>
	);
}
