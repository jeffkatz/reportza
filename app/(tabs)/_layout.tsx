import { MaterialTopTabs } from '../../components/navigation/MaterialTopTabs';
import { MapPin, PlusCircle, List, User } from 'lucide-react-native';
import { Colors } from '../../constants/colors';
import { useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const insets = useSafeAreaInsets();

    return (
        <MaterialTopTabs
            screenOptions={{
                tabBarActiveTintColor: colors.tabIconSelected,
                tabBarInactiveTintColor: colors.tabIconDefault,
                tabBarIndicatorStyle: { backgroundColor: colors.accent, height: 3 },
                tabBarLabelStyle: { fontSize: 10, fontWeight: 'bold', textTransform: 'capitalize' },
                tabBarStyle: {
                    backgroundColor: colors.background,
                    paddingTop: insets.top,
                    elevation: 0,
                    shadowOpacity: 0,
                    borderBottomWidth: 1,
                    borderBottomColor: colors.border
                },
                tabBarShowIcon: true,
                swipeEnabled: false, // Disable swipe to avoid conflict with map
            }}
        >
            <MaterialTopTabs.Screen
                name="index"
                options={{
                    title: 'Map',
                    tabBarIcon: ({ color }) => <MapPin color={color} size={20} />,
                }}
            />
            <MaterialTopTabs.Screen
                name="report"
                options={{
                    title: 'Report',
                    tabBarIcon: ({ color }) => <PlusCircle color={color} size={20} />,
                }}
            />
            <MaterialTopTabs.Screen
                name="my-reports"
                options={{
                    title: 'History',
                    tabBarIcon: ({ color }) => <List color={color} size={20} />,
                }}
            />
            <MaterialTopTabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => <User color={color} size={20} />,
                }}
            />
        </MaterialTopTabs>
    );
}
