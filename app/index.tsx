import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function LandingScreen() {
    const router = useRouter();

    return (
        <View className="flex-1 bg-black">
            <StatusBar style="light" />
            <SafeAreaView className="flex-1 justify-between p-6">
                <View className="mt-20 items-center">
                    {/* Logo placeholder */}
                    <View className="w-24 h-24 bg-white rounded-2xl mb-6 items-center justify-center shadow-lg">
                        <Text className="text-black text-5xl font-extrabold tracking-tighter">R</Text>
                    </View>
                    <Text className="text-5xl font-extrabold text-white mb-4 tracking-tight">ReportZA</Text>
                    <Text className="text-xl text-gray-400 font-medium tracking-wide">See it. Snap it. Report it.</Text>
                </View>

                <View className="w-full gap-4 mb-10">
                    <TouchableOpacity
                        className="bg-white py-4 px-6 rounded-lg shadow-md items-center active:opacity-90"
                        onPress={() => router.push('/(tabs)/report')}
                    >
                        <Text className="text-black font-bold text-lg">Report an Issue</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className="py-4 items-center"
                        onPress={() => router.replace('/(tabs)')}
                    >
                        <Text className="text-white font-bold text-lg">View Map</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
}
