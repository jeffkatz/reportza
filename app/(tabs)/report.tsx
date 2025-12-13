import { View, Text, TouchableOpacity, Image, ScrollView, TextInput, Alert, ActivityIndicator } from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, RefreshCw, Image as ImageIcon, Check, X } from 'lucide-react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { useReportStore } from '../../store/report.store';
import { Colors } from '../../constants/colors';

const reportSchema = z.object({
    category: z.enum(['pothole', 'streetlight', 'flooding', 'road_damage', 'other']),
    severity: z.enum(['low', 'medium', 'high']),
    description: z.string().optional(),
});

type ReportFormValues = z.infer<typeof reportSchema>;

export default function ReportScreen() {
    const router = useRouter();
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
                Alert.alert('Permission denied', 'Location permission is required to submit a report.');
                return;
            }
            const loc = await Location.getCurrentPositionAsync({});
            setLocation(loc);
        } catch (error) {
            Alert.alert('Error', 'Could not fetch location.');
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
            Alert.alert('Error', 'Missing image or location');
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
        Alert.alert('Success', 'Report submitted successfully!', [
            {
                text: 'OK', onPress: () => {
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

    if (step === 'capture') {
        if (!permission) {
            // Camera permissions are still loading.
            return <View />;
        }

        if (!permission.granted) {
            return (
                <View className="flex-1 justify-center items-center p-4">
                    <Text className="text-center mb-4 text-lg">We need your permission to show the camera</Text>
                    <PrimaryButton title="Grant Permission" onPress={requestPermission} />
                </View>
            );
        }

        return (
            <View className="flex-1 bg-black">
                <CameraView style={{ flex: 1 }} facing={cameraType} ref={cameraRef}>
                    <SafeAreaView className="flex-1 justify-between p-6">
                        <View className="flex-row justify-between items-center">
                            <TouchableOpacity onPress={() => router.back()} className="p-2 bg-black/40 rounded-full">
                                <X color="white" size={24} />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setCameraType(current => (current === 'back' ? 'front' : 'back'))} className="p-2 bg-black/40 rounded-full">
                                <RefreshCw color="white" size={24} />
                            </TouchableOpacity>
                        </View>
                        <View className="flex-row justify-around items-center mb-8">
                            <TouchableOpacity onPress={pickImage} className="p-4 bg-gray-800/80 rounded-full">
                                <ImageIcon color="white" size={28} />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={takePicture} className="w-20 h-20 bg-white rounded-full border-4 border-gray-300 justify-center items-center mb-4" />
                            <View className="w-14" />
                        </View>
                    </SafeAreaView>
                </CameraView>
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-slate-900">
            <ScrollView className="flex-1 p-4">
                <View className="flex-row items-center mb-6">
                    <TouchableOpacity onPress={() => setStep('capture')} className="mr-4">
                        <Text className="text-primary-500 font-bold">Retake</Text>
                    </TouchableOpacity>
                    <Text className="text-2xl font-bold dark:text-white">Report Details</Text>
                </View>

                {imageUri && (
                    <Image source={{ uri: imageUri }} className="w-full h-48 rounded-xl mb-6 bg-gray-200" resizeMode="cover" />
                )}

                <View className="mb-6">
                    <Text className="text-lg font-semibold mb-2 dark:text-white">Location</Text>
                    {locationLoading ? (
                        <ActivityIndicator />
                    ) : location ? (
                        <View className="flex-row items-center bg-green-50 p-3 rounded-lg border border-green-200">
                            <Check color="green" size={20} />
                            <Text className="ml-2 text-green-700">Location detected</Text>
                        </View>
                    ) : (
                        <Text className="text-red-500">Could not detect location</Text>
                    )}
                </View>

                <View className="mb-6">
                    <Text className="text-lg font-semibold mb-2 dark:text-white">Category</Text>
                    <View className="flex-row flex-wrap gap-2">
                        {['pothole', 'streetlight', 'flooding', 'road_damage', 'other'].map((cat) => (
                            <Controller
                                key={cat}
                                control={control}
                                name="category"
                                render={({ field: { onChange, value } }) => (
                                    <TouchableOpacity
                                        onPress={() => onChange(cat)}
                                        className={`px-4 py-2 rounded-full border ${value === cat ? 'bg-primary-500 border-primary-500' : 'bg-transparent border-gray-300'}`}
                                    >
                                        <Text className={value === cat ? 'text-white' : 'text-gray-700 dark:text-gray-300'}>
                                            {cat.charAt(0).toUpperCase() + cat.slice(1).replace('_', ' ')}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        ))}
                    </View>
                </View>

                <View className="mb-6">
                    <Text className="text-lg font-semibold mb-2 dark:text-white">Severity</Text>
                    <View className="flex-row gap-2">
                        {['low', 'medium', 'high'].map((sev) => (
                            <Controller
                                key={sev}
                                control={control}
                                name="severity"
                                render={({ field: { onChange, value } }) => (
                                    <TouchableOpacity
                                        onPress={() => onChange(sev)}
                                        className={`flex-1 py-3 rounded-lg border items-center ${value === sev ? 'bg-primary-500 border-primary-500' : 'bg-transparent border-gray-300'}`}
                                    >
                                        <Text className={value === sev ? 'text-white font-bold' : 'text-gray-700 dark:text-gray-300'}>
                                            {sev.toUpperCase()}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        ))}
                    </View>
                </View>

                <View className="mb-8">
                    <Text className="text-lg font-semibold mb-2 dark:text-white">Description</Text>
                    <Controller
                        control={control}
                        name="description"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                className="border border-gray-300 rounded-lg p-3 min-h-[100px] text-base dark:text-white bg-gray-50 dark:bg-slate-800"
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                                placeholder="Describe the issue..."
                                placeholderTextColor="#9CA3AF"
                                multiline
                            />
                        )}
                    />
                </View>

                <PrimaryButton title="Submit Report" onPress={handleSubmit(onSubmit)} className="mb-10" />

            </ScrollView>
        </SafeAreaView>
    );
}
