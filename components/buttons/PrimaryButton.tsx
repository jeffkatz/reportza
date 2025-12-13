import { Text, TouchableOpacity, TouchableOpacityProps, ActivityIndicator } from 'react-native';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for merging tailwind classes
function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

interface PrimaryButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
}

export function PrimaryButton({ title, loading, className, ...props }: PrimaryButtonProps) {
    return (
        <TouchableOpacity
            className={cn(
                "bg-primary-500 py-4 px-6 rounded-xl active:opacity-90 flex-row justify-center items-center shadow-md",
                props.disabled && "opacity-50",
                className
            )}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text className="text-white font-bold text-lg text-center">{title}</Text>
            )}
        </TouchableOpacity>
    );
}
