import dayjs from 'dayjs';
import { Formatters } from 'react-day-picker';

type FormatCaption = NonNullable<Formatters['formatCaption']>;

const seasonEmoji: Record<string, string> = {
	winter: '⛄',
	spring: '🌸',
	summer: '🌻',
	autumn: '🍂'
};

const getSeason = (month: Date): keyof typeof seasonEmoji => {
	const monthNumber = month.getMonth() + 1;

	if (monthNumber > 2 && monthNumber < 6) return 'spring';
	if (monthNumber > 5 && monthNumber < 9) return 'summer';
	if (monthNumber > 8 && monthNumber < 12) return 'autumn';
	else return 'winter';
};

export const formatCaption: FormatCaption = month =>
	`${seasonEmoji[getSeason(month)]} ${dayjs(month).format('MMMM')}`;
