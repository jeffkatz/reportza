import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { fetchReportById } from '../../services/api';
import { useReportStore } from '../../store/report.store';
import MapView, { Marker } from '../../components/map/MapView';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { ReportStatus } from '../../types/report';
import { Image } from 'expo-image';
import { ArrowLeft, Share2, MoreHorizontal, Clock, CheckCircle, AlertTriangle } from 'lucide-react-native';
import { useColorScheme } from 'react-native';

export default function ReportDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const localReport = useReportStore((state) => state.getReportById(id || ''));

    const { data: apiReport, isLoading } = useQuery({
        queryKey: ['report', id],
        queryFn: () => fetchReportById(id || ''),
        enabled: !localReport && !!id,
    });

    const report = localReport || apiReport;

    if (isLoading && !report) {
        return (
            <View className="flex-1 justify-center items-center bg-white dark:bg-black">
                <ActivityIndicator size="large" color="black" />
            </View>
        );
    }

    if (!report) {
        return (
            <View className="flex-1 justify-center items-center bg-white dark:bg-black">
                <Text className="dark:text-white">Report not found</Text>
            </View>
        );
    }

    const steps: ReportStatus[] = ['submitted', 'in_progress', 'resolved'];
    const currentStepIndex = steps.indexOf(report.status);

    const getStatusIcon = (status: string) => {
        if (status === 'resolved') return <CheckCircle size={24} color={Colors.light.success} />;
        if (status === 'in_progress') return <Clock size={24} color="#FF9800" />;
        return <AlertTriangle size={24} color="gray" />;
    };

    return (
        <View className="flex-1 bg-white dark:bg-black">
            <Stack.Screen options={{ headerShown: false }} />

            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Immersive Header Image */}
                <View className="relative">
                    <Image
                        source={{ uri: report.imageUri }}
                        className="w-full h-80 bg-gray-200"
                        contentFit="cover"
                        transition={500}
                    />
                    <View className="absolute top-0 left-0 right-0 p-4 pt-12 flex-row justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full justify-center items-center"
                        >
                            <ArrowLeft color="white" size={24} />
                        </TouchableOpacity>
                        <View className="flex-row gap-3">
                            <TouchableOpacity className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full justify-center items-center">
                                <Share2 color="white" size={20} />
                            </TouchableOpacity>
                            <TouchableOpacity className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full justify-center items-center">
                                <MoreHorizontal color="white" size={20} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Content Body */}
                <View className="p-6 -mt-8 bg-white dark:bg-black rounded-t-3xl shadow-sm">
                    {/* Header Info */}
                    <View className="flex-row justify-between items-start mb-6">
                        <View className="flex-1 mr-4">
                            <Text className="text-3xl font-extra-bold capitalize dark:text-white mb-2 tracking-tight">
                                {report.category.replace('_', ' ')}
                            </Text>
                            <Text className="text-gray-500 font-medium">
                                Reported {new Date(report.createdAt).toLocaleDateString()}
                            </Text>
                        </View>
                        <View className="items-center justify-center">
                            {getStatusIcon(report.status)}
                            <Text className="text-xs font-bold uppercase mt-1 tracking-wide" style={{
                                color: report.status === 'resolved' ? Colors.light.success :
                                    report.status === 'in_progress' ? '#FF9800' : 'gray'
                            }}>
                                {report.status.replace('_', ' ')}
                            </Text>
                        </View>
                    </View>

                    {/* Timeline Interaction */}
                    <View className="bg-gray-50 dark:bg-zinc-900 rounded-2xl p-5 mb-8">
                        <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Progress</Text>
                        <View className="flex-row items-center justify-between">
                            {steps.map((step, index) => {
                                const isActive = index <= currentStepIndex;
                                return (
                                    <View key={step} className="flex-1 items-center z-10">
                                        <View className={`w-4 h-4 rounded-full border-2 ${isActive ? 'bg-black dark:bg-white border-black dark:border-white' : 'bg-transparent border-gray-300'}`} />
                                        <Text className={`text-[10px] mt-2 font-bold uppercase ${isActive ? 'text-black dark:text-white' : 'text-gray-300'}`}>
                                            {step.replace('_', ' ')}
                                        </Text>
                                    </View>
                                );
                            })}
                            {/* Connecting Line */}
                            <View className="absolute top-2 left-0 right-0 h-0.5 bg-gray-200 dark:bg-zinc-700 mx-5 z-0" />
                        </View>
                    </View>

                    {report.description && (
                        <View className="mb-8">
                            <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Description</Text>
                            <Text className="text-lg text-gray-800 dark:text-gray-200 leading-7">
                                {report.description}
                            </Text>
                        </View>
                    )}

                    <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Exact Location</Text>
                    <View className="h-56 rounded-2xl overflow-hidden mb-8 border border-gray-100 dark:border-zinc-800 shadow-sm">
                        <MapView
                            style={{ flex: 1 }}
                            initialRegion={{
                                latitude: report.latitude,
                                longitude: report.longitude,
                                latitudeDelta: 0.002,
                                longitudeDelta: 0.002,
                            }}
                            scrollEnabled={false}
                            zoomEnabled={false}
                            customMapStyle={[
                                { "featureType": "all", "elementType": "labels", "stylers": [{ "visibility": "off" }] }
                            ]}
                        >
                            <Marker coordinate={{ latitude: report.latitude, longitude: report.longitude }} />
                        </MapView>
                    </View>

                    <PrimaryButton
                        title="Issue Still Persists?"
                        onPress={() => Alert.alert('Report Updated', 'We have notified the municipality that this issue persists.')}
                        className="bg-red-600 border-red-600"
                    />
                    <Text className="text-center text-gray-400 text-xs mt-4">
                        Flagging this again helps prioritize the fix.
                    </Text>

                </View>
            </ScrollView>
        </View>
    );
}
