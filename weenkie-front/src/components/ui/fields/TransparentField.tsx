import cn from 'clsx';
import { InputHTMLAttributes, forwardRef } from 'react';

type TransparentFieldProps = InputHTMLAttributes<HTMLInputElement>;

export const TransparentField = forwardRef<
	HTMLInputElement,
	TransparentFieldProps
>(({ className, ...rest }, ref) => {
	return (
		<input
			ref={ref}
			className={cn(
				'bg-transparent border-none focus:outline-0 focus:shadow-transparent w-full',
				className
			)}
			{...rest}
		/>
	);
});

TransparentField.displayName = 'TransparentField';
