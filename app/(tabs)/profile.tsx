import { View, Text, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';

export default function ProfileScreen() {
    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-slate-900 p-6">
            <View className="items-center mb-8">
                <View className="w-24 h-24 bg-gray-200 rounded-full mb-4" />
                <Text className="text-2xl font-bold dark:text-white">John Citizen</Text>
                <Text className="text-gray-500">Cape Town, South Africa</Text>
            </View>

            <View className="bg-gray-50 dark:bg-slate-800 rounded-xl p-4 mb-6">
                <Text className="font-bold text-lg mb-4 dark:text-white">Statistics</Text>
                <View className="flex-row justify-between">
                    <View className="items-center flex-1">
                        <Text className="text-2xl font-bold text-primary-500">12</Text>
                        <Text className="text-gray-500 text-xs">Reports</Text>
                    </View>
                    <View className="items-center flex-1 border-l border-gray-200">
                        <Text className="text-2xl font-bold text-green-500">8</Text>
                        <Text className="text-gray-500 text-xs">Resolved</Text>
                    </View>
                    <View className="items-center flex-1 border-l border-gray-200">
                        <Text className="text-2xl font-bold text-yellow-500">4</Text>
                        <Text className="text-gray-500 text-xs">Pending</Text>
                    </View>
                </View>
            </View>

            <PrimaryButton title="Edit Profile" onPress={() => { }} className="mb-4" />
            <TouchableOpacity className="p-4 items-center">
                <Text className="text-red-500 font-semibold">Log Out</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}
