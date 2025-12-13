import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { Award, Shield, ChevronRight, Settings, LogOut, Heart } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/colors';

export default function ProfileScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-black" edges={['top']}>
            <ScrollView className="flex-1">
                {/* Header Profile Card */}
                <View className="p-6 items-center border-b border-gray-100 dark:border-zinc-900 pb-8">
                    <View className="w-24 h-24 bg-gray-100 dark:bg-zinc-800 rounded-full mb-4 items-center justify-center border-4 border-white dark:border-black shadow-sm">
                        <Text className="text-3xl font-bold text-gray-400">JC</Text>
                    </View>
                    <Text className="text-2xl font-bold dark:text-white mb-1">John Citizen</Text>
                    <View className="flex-row items-center bg-gray-100 dark:bg-zinc-900 px-3 py-1 rounded-full mt-2">
                        <Shield size={14} color={isDark ? "white" : "black"} />
                        <Text className="text-xs font-bold uppercase ml-2 dark:text-white">Verified Citizen</Text>
                    </View>
                </View>

                {/* Impact Stats */}
                <View className="flex-row justify-around py-8 border-b border-gray-100 dark:border-zinc-900">
                    <View className="items-center">
                        <Text className="text-3xl font-extrabold dark:text-white">12</Text>
                        <Text className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Reports</Text>
                    </View>
                    <View className="items-center">
                        <Text className="text-3xl font-extrabold text-green-600">8</Text>
                        <Text className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Resolved</Text>
                    </View>
                    <View className="items-center">
                        <Text className="text-3xl font-extrabold text-purple-600">450</Text>
                        <Text className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Points</Text>
                    </View>
                </View>

                {/* Menu Options */}
                <View className="p-4">
                    <Text className="text-sm font-bold text-gray-400 uppercase mb-4 ml-2 mt-4">Account</Text>

                    <TouchableOpacity className="flex-row items-center bg-gray-50 dark:bg-zinc-900 p-4 rounded-xl mb-3">
                        <Award size={24} color={isDark ? "white" : "black"} />
                        <View className="flex-1 ml-4">
                            <Text className="font-bold text-lg dark:text-white">Full Impact History</Text>
                            <Text className="text-gray-500 text-xs">View all your contributions</Text>
                        </View>
                        <ChevronRight size={20} color="gray" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center bg-gray-50 dark:bg-zinc-900 p-4 rounded-xl mb-3">
                        <Heart size={24} color={isDark ? "white" : "black"} />
                        <View className="flex-1 ml-4">
                            <Text className="font-bold text-lg dark:text-white">Favorites</Text>
                            <Text className="text-gray-500 text-xs">Saved locations</Text>
                        </View>
                        <ChevronRight size={20} color="gray" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center bg-gray-50 dark:bg-zinc-900 p-4 rounded-xl mb-3">
                        <Settings size={24} color={isDark ? "white" : "black"} />
                        <View className="flex-1 ml-4">
                            <Text className="font-bold text-lg dark:text-white">Settings</Text>
                            <Text className="text-gray-500 text-xs">Notifications, Privacy</Text>
                        </View>
                        <ChevronRight size={20} color="gray" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center p-4 rounded-xl mt-4 justify-center">
                        <LogOut size={20} color="#ef4444" />
                        <Text className="font-bold text-red-500 ml-2">Sign Out</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
