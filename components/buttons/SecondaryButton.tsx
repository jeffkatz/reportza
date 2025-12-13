import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

interface SecondaryButtonProps extends TouchableOpacityProps {
    title: string;
}

export function SecondaryButton({ title, className, ...props }: SecondaryButtonProps) {
    return (
        <TouchableOpacity
            className={cn(
                "bg-transparent border-2 border-primary-500 py-4 px-6 rounded-xl active:bg-primary-50 active:opacity-90 flex-row justify-center items-center",
                props.disabled && "opacity-50",
                className
            )}
            {...props}
        >
            <Text className="text-primary-500 font-bold text-lg text-center">{title}</Text>
        </TouchableOpacity>
    );
}
