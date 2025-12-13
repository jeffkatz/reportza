import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { SecondaryButton } from '../components/buttons/SecondaryButton';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function LandingScreen() {
    const router = useRouter();

    return (
        <View className="flex-1 bg-white dark:bg-slate-900">
            <StatusBar style="auto" />
            <SafeAreaView className="flex-1 justify-center items-center p-6">
                <View className="mb-12 items-center">
                    {/* Logo placeholder - just text for now */}
                    <View className="w-24 h-24 bg-primary-500 rounded-3xl mb-6 items-center justify-center shadow-lg transform rotate-3">
                        <Text className="text-white text-4xl font-bold">R</Text>
                    </View>
                    <Text className="text-5xl font-extrabold text-primary-500 mb-4 tracking-tight">ReportZA</Text>
                    <Text className="text-xl text-gray-500 dark:text-gray-400 font-medium">See it. Snap it. Report it.</Text>
                </View>

                <View className="w-full gap-4 max-w-sm">
                    <PrimaryButton
                        title="Report an Issue"
                        onPress={() => router.push('/(tabs)/report')}
                    />
                    <SecondaryButton
                        title="View reports near me"
                        onPress={() => router.replace('/(tabs)')}
                    />
                </View>

                <View className="absolute bottom-10">
                    <Text className="text-gray-400 text-sm">Working together for a better South Africa 🇿🇦</Text>
                </View>
            </SafeAreaView>
        </View>
    );
}
