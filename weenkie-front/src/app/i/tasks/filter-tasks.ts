import dayjs from 'dayjs'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'

import { ITaskResponse } from '@/type/task.types'

import { FILTERS } from './columns.data'

dayjs.extend(isSameOrAfter)
dayjs.extend(isSameOrBefore)

export const filterTasks = (
  tasks: ITaskResponse[] | undefined,
  value: string
) => {
    if (!tasks) return []

  switch (value) {
    case 'today': 
    return tasks?.filter(item => dayjs(item.createdAt).isSame(FILTERS.tomorrow, 'day') && !item.isCompleted);

    case 'tomorrow':
    return tasks?.filter(
        item =>
        dayjs(item.createdAt).isSame(FILTERS.tomorrow, 'day') &&
        !item.isCompleted
    )

    case 'this_week':
    return tasks?.filter(
        item =>
        !dayjs(item.createdAt).isSame(FILTERS.today) &&
        !dayjs(item.createdAt).isSame(FILTERS.tomorrow) &&
        dayjs(item.createdAt).isSameOrBefore(FILTERS['this_week']) &&
        !item.isCompleted
    )

    case 'next_week': 
    return tasks?.filter(
        item => 
        dayjs(item.createdAt).isAfter(FILTERS['this_week']) &&
        dayjs(item.createdAt).isSameOrBefore(FILTERS['next_week']) &&
        !item.isCompleted
    )

    case 'later': 
    return tasks?.filter(
        item => 
        (dayjs(item.createdAt).isAfter(FILTERS['next_week']) || !item.createdAt) && !item.isCompleted
    )

    case 'completed':
        return tasks?.filter(item => item.isCompleted)

    default: 
        return []
  }
}
