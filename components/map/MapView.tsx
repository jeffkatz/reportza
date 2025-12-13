import { View, Text } from 'react-native';

export const Marker = (props: any) => null;
export const Callout = (props: any) => null;
export const PROVIDER_GOOGLE = 'google';

export default function MapView(props: any) {
    return (
        <View style={[{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' }, props.style]}>
            <Text style={{ color: '#888' }}>Map not available on Web</Text>
        </View>
    );
}
