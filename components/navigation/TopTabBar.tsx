import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { useColorScheme } from 'react-native';

export function TopTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const insets = useSafeAreaInsets();
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    return (
        <View
            style={{
                paddingTop: insets.top,
                backgroundColor: colors.background,
                elevation: 4,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
            }}
        >
            <View className="flex-row items-center justify-between pb-2 px-2 pt-2">
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const label =
                        options.tabBarLabel !== undefined
                            ? options.tabBarLabel
                            : options.title !== undefined
                                ? options.title
                                : route.name;

                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };

                    const Icon = options.tabBarIcon;

                    return (
                        <TouchableOpacity
                            key={route.key}
                            accessibilityRole="button"
                            accessibilityState={isFocused ? { selected: true } : {}}
                            accessibilityLabel={options.tabBarAccessibilityLabel}
                            testID={options.tabBarTestID}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            className="flex-1 items-center justify-center py-2"
                        >
                            {Icon && <Icon color={isFocused ? colors.tabIconSelected : colors.tabIconDefault} size={24} />}
                            <Text style={{ color: isFocused ? colors.tabIconSelected : colors.tabIconDefault, fontSize: 10, marginTop: 4, fontWeight: isFocused ? 'bold' : 'normal' }}>
                                {label as string}
                            </Text>
                            {isFocused && <View className="h-0.5 bg-black dark:bg-white w-12 mt-1 rounded-full absolute bottom-0" />}
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}
