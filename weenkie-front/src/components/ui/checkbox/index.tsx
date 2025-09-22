interface CheckBoxProps extends React.InputHTMLAttributes<HTMLInputElement> {
	id: string;
	extra?: string;
}

export const Checkbox = ({ id, extra = '', ...rest }: CheckBoxProps) => {
	return (
		<input
			id={id}
			type='checkbox'
			className={`defaultCheckbox relative inline-flex min-h-[20px] h-[20px] w-[20px] min-w-[20px] appearance-none
        items-center justify-center rounded-md border border-gray-300 text-white/0 outline-none transition ease-linear
        checked:border-none checked:text-white hover:cursor-pointer
        ${extra}`}
			{...rest}
		/>
	);
};
