import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Report } from '../../types/report';

interface ReportCardProps {
    report: Report;
    onPress?: () => void;
}

export function ReportCard({ report, onPress }: ReportCardProps) {
    const router = useRouter();

    const handlePress = onPress || (() => router.push(`/report/${report.id}`));

    return (
        <TouchableOpacity
            className="flex-row bg-white dark:bg-slate-800 p-3 rounded-xl mb-3 shadow-sm border border-gray-100 dark:border-slate-700 items-center"
            onPress={handlePress}
        >
            <Image
                source={{ uri: report.imageUri }}
                className="w-16 h-16 rounded-lg bg-gray-200 mr-4"
            />
            <View className="flex-1">
                <Text className="font-bold text-lg capitalize dark:text-white mb-1">
                    {report.category.replace('_', ' ')}
                </Text>
                <Text className="text-gray-500 text-sm mb-2">
                    {new Date(report.createdAt).toLocaleDateString()}
                </Text>
                <View className={`self-start px-2 py-1 rounded full ${report.status === 'resolved' ? 'bg-green-100' :
                    report.status === 'in_progress' ? 'bg-blue-100' : 'bg-gray-100'
                    }`}>
                    <Text className={`text-xs font-semibold ${report.status === 'resolved' ? 'text-green-700' :
                        report.status === 'in_progress' ? 'text-blue-700' : 'text-gray-700'
                        }`}>
                        {report.status.toUpperCase().replace('_', ' ')}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}
