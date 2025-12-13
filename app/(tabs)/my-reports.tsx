import { View, FlatList, Text, TouchableOpacity } from 'react-native';
import { useReportStore } from '../../store/report.store';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Report } from '../../types/report';
import { ReportCard } from '../../components/cards/ReportCard';

export default function MyReportsScreen() {
    const reports = useReportStore((state) => state.reports);
    const router = useRouter();

    const renderItem = ({ item }: { item: Report }) => (
        <ReportCard
            report={item}
            onPress={() => router.push({ pathname: '/(tabs)', params: { focusId: item.id } })}
        />
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-900 p-4" edges={['top']}>
            <Text className="text-2xl font-bold mb-6 dark:text-white">My Reports</Text>
            {reports.length === 0 ? (
                <View className="flex-1 justify-center items-center">
                    <Text className="text-gray-500 text-lg">No reports yet.</Text>
                    <TouchableOpacity onPress={() => router.push('/(tabs)/report')} className="mt-4">
                        <Text className="text-primary-500 font-bold">Submit your first report</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={reports}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
}
