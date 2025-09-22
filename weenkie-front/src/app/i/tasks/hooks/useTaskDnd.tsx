import { DropResult } from '@hello-pangea/dnd';
import dayjs from 'dayjs';

import { FILTERS } from '../columns.data';

import { useUpdateTask } from './useUpdateTask';

type FilterKey = keyof typeof FILTERS;

export function useTaskDnd() {
	const { updateTask } = useUpdateTask();

	const onDragEnd = (result: DropResult) => {
		const { destination, source, draggableId } = result;
		if (!destination) return;

		const destinationColumnId = destination.droppableId;

		// No-op if same column
		if (destinationColumnId === source.droppableId) return;

		// Completed column: just mark completed (don’t touch createdAt)
		if (destinationColumnId === 'completed') {
			updateTask({ id: draggableId, data: { isCompleted: true } });
			return;
		}

		// If moving out of completed -> uncomplete
		const uncomplete = source.droppableId === 'completed';

		// Ensure column id is valid
		if (!(destinationColumnId in FILTERS)) {
			console.warn('Unknown column:', destinationColumnId);
			return;
		}

		// Ensure the filter value is a Dayjs/date
		const target = FILTERS[destinationColumnId as FilterKey];
		const newCreatedAt = dayjs.isDayjs(target)
			? target.toISOString()
			: dayjs(target).toISOString();

		updateTask({
			id: draggableId,
			data: {
				createdAt: newCreatedAt,
				// mark as NOT completed when dropped into a date column
				isCompleted: uncomplete ? false : undefined // only unset if coming from completed
			}
		});
	};

	return { onDragEnd };
}
