import { View, Text, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { useQuery } from '@tanstack/react-query';
import { fetchNearbyReports } from '../../services/api';
import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { Colors } from '../../constants/colors';
import { useColorScheme } from 'react-native';
import { Report } from '../../types/report';

export default function MapScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
        })();
    }, []);

    const { data: reports, isLoading } = useQuery({
        queryKey: ['reports'],
        queryFn: () => fetchNearbyReports(location?.coords.latitude || 0, location?.coords.longitude || 0),
        enabled: !!location,
    });

    const getPinColor = (report: Report) => {
        if (report.status === 'resolved') return 'green';
        if (report.severity === 'high') return 'red';
        if (report.severity === 'medium') return 'orange'; // Yellow often looks bad on maps, orange stands out
        return 'blue';
    };

    if (!location) {
        return (
            <View className="flex-1 justify-center items-center bg-white dark:bg-slate-900">
                <ActivityIndicator size="large" color={colors.primary} />
                <Text className="text-gray-500 mt-4">Locating...</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-white dark:bg-slate-900">
            <MapView
                style={{ width: Dimensions.get('window').width, height: Dimensions.get('window').height }}
                initialRegion={{
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
                showsUserLocation
                showsMyLocationButton
            >
                {reports?.map((report) => (
                    <Marker
                        key={report.id}
                        coordinate={{ latitude: report.latitude, longitude: report.longitude }}
                        title={report.category}
                        description={report.description}
                        pinColor={getPinColor(report)}
                        onCalloutPress={() => router.push(`/report/${report.id}`)}
                    >
                        <Callout>
                            <View className="p-2 w-40">
                                <Text className="font-bold capitalize">{report.category.replace('_', ' ')}</Text>
                                <Text className="text-xs text-gray-500">{report.severity} severity</Text>
                            </View>
                        </Callout>
                    </Marker>
                ))}
            </MapView>

            <TouchableOpacity
                className="absolute bottom-6 right-6 w-14 h-14 bg-primary-500 rounded-full justify-center items-center shadow-lg elevation-5"
                onPress={() => router.push('/(tabs)/report')}
            >
                <Plus color="white" size={30} />
            </TouchableOpacity>
        </View>
    );
}
