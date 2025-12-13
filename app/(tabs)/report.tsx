import { View, Text, TouchableOpacity, Image, ScrollView, TextInput, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RefreshCw, Image as ImageIcon, X, MapPin, CheckCircle, ArrowLeft } from 'lucide-react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { useReportStore } from '../../store/report.store';
import { Colors } from '../../constants/colors';
import { useColorScheme } from 'react-native';

const reportSchema = z.object({
    category: z.enum(['pothole', 'streetlight', 'flooding', 'road_damage', 'other']),
    severity: z.enum(['low', 'medium', 'high']),
    description: z.string().optional(),
});

type ReportFormValues = z.infer<typeof reportSchema>;

export default function ReportScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const [step, setStep] = useState<'capture' | 'details'>('capture');
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [permission, requestPermission] = useCameraPermissions();
    const [cameraType, setCameraType] = useState<CameraType>('back');
    const cameraRef = useRef<CameraView>(null);
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [locationLoading, setLocationLoading] = useState(false);

    const addReport = useReportStore((state) => state.addReport);

    const { control, handleSubmit, setValue, formState: { errors } } = useForm<ReportFormValues>({
        resolver: zodResolver(reportSchema),
        defaultValues: {
            category: 'pothole',
            severity: 'medium',
            description: '',
        },
    });

    useEffect(() => {
        if (step === 'details') {
            getLocation();
        }
    }, [step]);

    const getLocation = async () => {
        setLocationLoading(true);
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                return;
            }
            const loc = await Location.getCurrentPositionAsync({});
            setLocation(loc);
        } catch (error) {
            console.log(error);
        } finally {
            setLocationLoading(false);
        }
    };

    const takePicture = async () => {
        if (cameraRef.current) {
            const photo = await cameraRef.current.takePictureAsync();
            if (photo?.uri) {
                setImageUri(photo.uri);
                setStep('details');
            }
        }
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
            setStep('details');
        }
    };

    const onSubmit = (data: ReportFormValues) => {
        if (!imageUri || !location) {
            Alert.alert('Missing Information', 'We need both a photo and your location to proceed.');
            return;
        }

        const newReport = {
            id: Date.now().toString(),
            imageUri,
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            category: data.category,
            severity: data.severity,
            description: data.description,
            status: 'submitted' as const,
            createdAt: new Date().toISOString(),
        };

        addReport(newReport);
        Alert.alert('Report Submitted', 'Thank you for being an active citizen!', [
            {
                text: 'Done', onPress: () => {
                    resetForm();
                    router.push('/(tabs)/my-reports');
                }
            }
        ]);
    };

    const resetForm = () => {
        setStep('capture');
        setImageUri(null);
        setValue('description', '');
        setValue('category', 'pothole');
        setValue('severity', 'medium');
    }

    // Step 1: Camera Interface (Uber Style - Minimal)
    if (step === 'capture') {
        if (!permission) return <View className="flex-1 bg-black" />;
        if (!permission.granted) {
            return (
                <View className="flex-1 justify-center items-center p-6 bg-white dark:bg-black">
                    <Text className="text-center mb-6 text-xl font-bold dark:text-white">Camera Access Needed</Text>
                    <Text className="text-center mb-8 text-gray-500">To report issues effectively, ReportZA needs access to your camera.</Text>
                    <PrimaryButton title="Allow Camera" onPress={requestPermission} />
                </View>
            );
        }

        return (
            <View className="flex-1 bg-black">
                <CameraView style={{ flex: 1 }} facing={cameraType} ref={cameraRef} />
                <SafeAreaView className="absolute top-0 bottom-0 left-0 right-0 justify-between p-4" pointerEvents="box-none">
                    <View className="flex-row justify-between items-center">
                        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-black/50 rounded-full justify-center items-center">
                            <X color="white" size={20} />
                        </TouchableOpacity>
                    </View>

                    <View className="flex-row justify-around items-center mb-10">
                        <TouchableOpacity onPress={pickImage} className="w-12 h-12 bg-black/50 rounded-full justify-center items-center">
                            <ImageIcon color="white" size={20} />
                        </TouchableOpacity>

                        {/* Shutter Button */}
                        <TouchableOpacity onPress={takePicture} className="w-20 h-20 rounded-full border-4 border-white justify-center items-center bg-white/20 active:bg-white/40">
                            <View className="w-16 h-16 bg-white rounded-full" />
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setCameraType(c => (c === 'back' ? 'front' : 'back'))} className="w-12 h-12 bg-black/50 rounded-full justify-center items-center">
                            <RefreshCw color="white" size={20} />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>
        );
    }

    // Step 2: Form Interface (Clean, Flat, Professional)
    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-black" edges={['top']}>
            <View className="flex-row items-center p-4 border-b border-gray-100 dark:border-gray-900">
                <TouchableOpacity onPress={() => setStep('capture')} className="p-2 -ml-2">
                    <ArrowLeft color={isDark ? "white" : "black"} size={24} />
                </TouchableOpacity>
                <Text className="text-xl font-bold ml-2 dark:text-white">Report Issue</Text>
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
                <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>

                    {/* Location Status Card */}
                    <View className="flex-row items-center bg-gray-50 dark:bg-zinc-900 p-4 rounded-xl mb-6">
                        <View className={`w-10 h-10 rounded-full justify-center items-center mr-3 ${location ? 'bg-black dark:bg-white' : 'bg-gray-200'}`}>
                            {locationLoading ? <ActivityIndicator color={isDark ? "black" : "white"} /> : <MapPin size={20} color={location ? (isDark ? 'black' : 'white') : 'gray'} />}
                        </View>
                        <View className="flex-1">
                            <Text className="font-bold text-base dark:text-white">
                                {location ? "Location Detected" : locationLoading ? "Locating..." : "Location Unavailable"}
                            </Text>
                            <Text className="text-xs text-gray-500">
                                {location ? `${location.coords.latitude.toFixed(4)}, ${location.coords.longitude.toFixed(4)}` : "Ensure GPS is enabled"}
                            </Text>
                        </View>
                        {imageUri && (
                            <Image source={{ uri: imageUri }} className="w-12 h-12 rounded-lg ml-2" />
                        )}
                    </View>

                    <Text className="text-sm font-bold text-gray-500 uppercase mb-3 ml-1">What's the issue?</Text>
                    <View className="flex-row flex-wrap gap-3 mb-8">
                        {['pothole', 'streetlight', 'flooding', 'road_damage', 'other'].map((cat) => (
                            <Controller
                                key={cat}
                                control={control}
                                name="category"
                                render={({ field: { onChange, value } }) => (
                                    <TouchableOpacity
                                        onPress={() => onChange(cat)}
                                        className={`px-5 py-3 rounded-full border ${value === cat ? 'bg-black dark:bg-white border-black dark:border-white' : 'bg-transparent border-gray-200 dark:border-zinc-800'}`}
                                    >
                                        <Text className={`font-semibold capitalize ${value === cat ? 'text-white dark:text-black' : 'text-gray-700 dark:text-gray-300'}`}>
                                            {cat.replace('_', ' ')}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        ))}
                    </View>

                    <Text className="text-sm font-bold text-gray-500 uppercase mb-3 ml-1">Severity Level</Text>
                    <View className="flex-row gap-3 mb-8">
                        {['low', 'medium', 'high'].map((sev) => (
                            <Controller
                                key={sev}
                                control={control}
                                name="severity"
                                render={({ field: { onChange, value } }) => (
                                    <TouchableOpacity
                                        onPress={() => onChange(sev)}
                                        className={`flex-1 py-4 rounded-xl border items-center justify-center ${value === sev ? 'bg-black dark:bg-white border-black dark:border-white' : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800'}`}
                                    >
                                        <Text className={`font-bold uppercase ${value === sev ? 'text-white dark:text-black' : 'text-gray-900 dark:text-gray-300'}`}>
                                            {sev}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        ))}
                    </View>

                    <Text className="text-sm font-bold text-gray-500 uppercase mb-3 ml-1">Additional Details</Text>
                    <Controller
                        control={control}
                        name="description"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                className="bg-gray-50 dark:bg-zinc-900 rounded-xl p-4 min-h-[120px] text-base dark:text-white"
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                                placeholder="Add helpful context (e.g. 'Deep hole near the stop sign')"
                                placeholderTextColor="#9CA3AF"
                                multiline
                                textAlignVertical="top"
                            />
                        )}
                    />
                </ScrollView>
                <View className="p-4 border-t border-gray-100 dark:border-gray-900">
                    <PrimaryButton title="Submit Report" onPress={handleSubmit(onSubmit)} className="bg-black dark:bg-white" />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
