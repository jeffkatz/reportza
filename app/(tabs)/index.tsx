import { View, Text, TouchableOpacity, ActivityIndicator, Dimensions, TextInput } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from '../../components/map/MapView';
import { useQuery } from '@tanstack/react-query';
import { fetchNearbyReports } from '../../services/api';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Plus, Search, Navigation } from 'lucide-react-native';
import { useState, useEffect, useRef } from 'react';
import * as Location from 'expo-location';
import { Colors } from '../../constants/colors';
import { useColorScheme } from 'react-native';
import { Report } from '../../types/report';
import { CustomMarker } from '../../components/map/CustomMarker';
import { Image } from 'expo-image';

export default function MapScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const mapRef = useRef<MapView>(null);

    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [selectedReport, setSelectedReport] = useState<Report | null>(null);

    const { data: reports } = useQuery({
        queryKey: ['reports'],
        queryFn: () => fetchNearbyReports(location?.coords.latitude || 0, location?.coords.longitude || 0),
        enabled: !!location,
    });

    // Handle "Show on Map" from other screens
    useEffect(() => {
        if (params.focusId && reports) {
            const target = reports.find(r => r.id === params.focusId);
            if (target) {
                setSelectedReport(target);
                mapRef.current?.animateToRegion({
                    latitude: target.latitude,
                    longitude: target.longitude,
                    latitudeDelta: 0.005,
                    longitudeDelta: 0.005,
                });
            }
        }
    }, [params.focusId, reports]);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;
            let loc = await Location.getCurrentPositionAsync({});
            setLocation(loc);
        })();
    }, []);

    if (!location) {
        return (
            <View className="flex-1 justify-center items-center bg-white dark:bg-black">
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    // Uber-like Map Style (Simplified Grayscale)
    const mapStyle = [
        { "elementType": "geometry", "stylers": [{ "color": "#f5f5f5" }] },
        { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
        { "elementType": "labels.text.fill", "stylers": [{ "color": "#616161" }] },
        { "elementType": "labels.text.stroke", "stylers": [{ "color": "#f5f5f5" }] },
        { "featureType": "administrative.land_parcel", "elementType": "labels.text.fill", "stylers": [{ "color": "#bdbdbd" }] },
        { "featureType": "poi", "elementType": "geometry", "stylers": [{ "color": "#eeeeee" }] },
        { "featureType": "poi", "elementType": "labels.text.fill", "stylers": [{ "color": "#757575" }] },
        { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#ffffff" }] },
        { "featureType": "road.arterial", "elementType": "labels.text.fill", "stylers": [{ "color": "#757575" }] },
        { "featureType": "road.highway", "elementType": "geometry", "stylers": [{ "color": "#dadada" }] },
        { "featureType": "road.highway", "elementType": "labels.text.fill", "stylers": [{ "color": "#616161" }] },
        { "featureType": "road.local", "elementType": "labels.text.fill", "stylers": [{ "color": "#9e9e9e" }] },
        { "featureType": "transit.line", "elementType": "geometry", "stylers": [{ "color": "#e5e5e5" }] },
        { "featureType": "transit.station", "elementType": "geometry", "stylers": [{ "color": "#eeeeee" }] },
        { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#c9c9c9" }] },
        { "featureType": "water", "elementType": "labels.text.fill", "stylers": [{ "color": "#9e9e9e" }] }
    ];

    return (
        <View className="flex-1 bg-white dark:bg-black">
            <MapView
                ref={mapRef}
                style={{ width: Dimensions.get('window').width, height: '100%' }}
                customMapStyle={mapStyle}
                initialRegion={{
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.02,
                    longitudeDelta: 0.02,
                }}
                showsUserLocation
                showsMyLocationButton={false}
                onPress={() => setSelectedReport(null)}
            >
                {reports?.map((report) => (
                    <Marker
                        key={report.id}
                        coordinate={{ latitude: report.latitude, longitude: report.longitude }}
                        onPress={() => setSelectedReport(report)}
                    >
                        <CustomMarker
                            category={report.category}
                            severity={report.severity}
                            selected={selectedReport?.id === report.id}
                        />
                    </Marker>
                ))}
            </MapView>

            {/* Floating Search Bar (Uber Style) */}
            <View className="absolute top-4 left-4 right-4 bg-white dark:bg-zinc-800 rounded-full shadow-lg p-3 flex-row items-center z-10">
                <View className="mr-3 ml-1">
                    <Search color="black" size={20} />
                </View>
                <Text className="text-gray-400 font-medium text-base">Find a location or report...</Text>
            </View>

            {/* Recenter Button */}
            <TouchableOpacity
                className="absolute bottom-32 right-4 bg-white dark:bg-zinc-800 p-3 rounded-full shadow-md"
                onPress={() => {
                    mapRef.current?.animateToRegion({
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                        latitudeDelta: 0.02,
                        longitudeDelta: 0.02,
                    })
                }}
            >
                <Navigation color="black" size={24} />
            </TouchableOpacity>

            {/* Create FAB */}
            {!selectedReport && (
                <TouchableOpacity
                    className="absolute bottom-6 right-4 w-14 h-14 bg-black dark:bg-white rounded-full justify-center items-center shadow-lg transform active:scale-95 transition-transform"
                    onPress={() => router.push('/(tabs)/report')}
                >
                    <Plus color={colorScheme === 'dark' ? 'black' : 'white'} size={28} />
                </TouchableOpacity>
            )}

            {/* Selected Report Card (Bottom Sheet style) */}
            {selectedReport && (
                <View className="absolute bottom-6 left-4 right-4 bg-white dark:bg-zinc-900 rounded-xl shadow-2xl p-4 border border-gray-100 dark:border-zinc-800">
                    <View className="flex-row">
                        <Image source={{ uri: selectedReport.imageUri }} className="w-20 h-20 rounded-lg bg-gray-200" contentFit="cover" />
                        <View className="ml-4 flex-1">
                            <Text className="font-bold text-xl capitalize dark:text-white">{selectedReport.category.replace('_', ' ')}</Text>
                            <Text className="text-gray-500 text-sm mt-1">{new Date(selectedReport.createdAt).toLocaleDateString()}</Text>
                            <Text className="text-gray-600 dark:text-gray-400 mt-2 text-sm" numberOfLines={2}>{selectedReport.description || 'No description provided.'}</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        className="mt-4 bg-black dark:bg-white py-3 rounded-lg items-center"
                        onPress={() => router.push(`/report/${selectedReport.id}`)}
                    >
                        <Text className="text-white dark:text-black font-bold">View Details</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}
