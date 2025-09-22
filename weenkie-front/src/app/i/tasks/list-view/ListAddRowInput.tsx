import { type Dispatch, type SetStateAction } from 'react';

import styles from './ListView.module.css';
import type { ITaskResponse } from '@/type/task.types';

interface IListAddRowInput {
	filterDate?: string;
	setItems: Dispatch<SetStateAction<ITaskResponse[] | undefined>>;
}

export function ListAddRowInput({ setItems, filterDate }: IListAddRowInput) {
	const addRow = () => {
		setItems(prev => {
			const list = prev ?? [];

			return [
				...list,
				{
					id: '',
					name: '',
					isCompleted: false,
					createdAt: filterDate
				}
			];
		});
	};
	return (
		<div className={styles.addRow}>
			<button
				onClick={addRow}
				className='italic opacity-40 text-sm'
			>
				Add text...
			</button>
		</div>
	);
}
