import { View, Text, Image, ScrollView, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { fetchReportById } from '../../services/api';
import { useReportStore } from '../../store/report.store';
import MapView, { Marker } from 'react-native-maps';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ReportStatus } from '../../types/report';

export default function ReportDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();

    // Try to find in local store first
    const localReport = useReportStore((state) => state.getReportById(id || ''));

    // If not in store, fetch from API
    const { data: apiReport, isLoading } = useQuery({
        queryKey: ['report', id],
        queryFn: () => fetchReportById(id || ''),
        enabled: !localReport && !!id,
    });

    const report = localReport || apiReport;

    if (isLoading && !report) {
        return (
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (!report) {
        return (
            <View className="flex-1 justify-center items-center">
                <Text>Report not found</Text>
            </View>
        );
    }

    const steps: ReportStatus[] = ['submitted', 'in_progress', 'resolved'];
    const currentStepIndex = steps.indexOf(report.status);

    return (
        <>
            <Stack.Screen options={{ title: 'Report Details' }} />
            <ScrollView className="flex-1 bg-white dark:bg-slate-900">
                <Image
                    source={{ uri: report.imageUri }}
                    className="w-full h-64 bg-gray-200"
                    resizeMode="cover"
                />

                <View className="p-6">
                    <View className="flex-row justify-between items-start mb-4">
                        <View>
                            <Text className="text-2xl font-bold capitalize dark:text-white mb-1">
                                {report.category.replace('_', ' ')}
                            </Text>
                            <Text className="text-gray-500">
                                Reported on {new Date(report.createdAt).toLocaleDateString()}
                            </Text>
                        </View>
                        <View className={`px-3 py-1 rounded-full ${report.severity === 'high' ? 'bg-red-100' :
                                report.severity === 'medium' ? 'bg-orange-100' : 'bg-green-100'
                            }`}>
                            <Text className={`font-semibold ${report.severity === 'high' ? 'text-red-700' :
                                    report.severity === 'medium' ? 'text-orange-700' : 'text-green-700'
                                }`}>
                                {report.severity.toUpperCase()}
                            </Text>
                        </View>
                    </View>

                    {report.description ? (
                        <Text className="text-gray-700 dark:text-gray-300 text-lg mb-6 leading-6">
                            {report.description}
                        </Text>
                    ) : null}

                    <Text className="text-lg font-bold mb-4 dark:text-white">Status Timeline</Text>
                    <View className="flex-row items-center justify-between mb-8 px-4">
                        {steps.map((step, index) => {
                            const isActive = index <= currentStepIndex;
                            const isLast = index === steps.length - 1;
                            return (
                                <View key={step} className="flex-1 flex-row items-center">
                                    <View className="items-center">
                                        <View className={`w-8 h-8 rounded-full justify-center items-center border-2 ${isActive ? 'bg-primary-500 border-primary-500' : 'bg-white border-gray-300'
                                            }`}>
                                            {isActive && <View className="w-3 h-3 bg-white rounded-full" />}
                                        </View>
                                        <Text className={`text-xs mt-2 ${isActive ? 'text-primary-500 font-bold' : 'text-gray-400'}`}>
                                            {step.replace('_', ' ').toUpperCase()}
                                        </Text>
                                    </View>
                                    {!isLast && (
                                        <View className={`flex-1 h-0.5 mx-2 -mt-6 ${index < currentStepIndex ? 'bg-primary-500' : 'bg-gray-200'}`} />
                                    )}
                                </View>
                            );
                        })}
                    </View>

                    <Text className="text-lg font-bold mb-4 dark:text-white">Location</Text>
                    <View className="h-48 rounded-xl overflow-hidden mb-8 border border-gray-200">
                        <MapView
                            style={{ flex: 1 }}
                            initialRegion={{
                                latitude: report.latitude,
                                longitude: report.longitude,
                                latitudeDelta: 0.005,
                                longitudeDelta: 0.005,
                            }}
                            scrollEnabled={false}
                            zoomEnabled={false}
                        >
                            <Marker coordinate={{ latitude: report.latitude, longitude: report.longitude }} />
                        </MapView>
                    </View>

                    <PrimaryButton
                        title="Still not fixed?"
                        onPress={() => Alert.alert('Report Updated', 'We have notified the municipality that this issue persists.')}
                        className="bg-red-500"
                    />

                </View>
            </ScrollView>
        </>
    );
}
