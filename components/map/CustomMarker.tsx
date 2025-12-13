import { View } from 'react-native';
import { Colors } from '../../constants/colors';
import { AlertTriangle, CloudRain, Lightbulb, Zap } from 'lucide-react-native';
import { ReportCategory, ReportSeverity } from '../../types/report';

interface CustomMarkerProps {
    category: ReportCategory;
    severity: ReportSeverity;
    selected?: boolean;
}

export function CustomMarker({ category, severity, selected }: CustomMarkerProps) {

    const getIcon = () => {
        switch (category) {
            case 'pothole': return <AlertTriangle size={16} color="white" />;
            case 'road_damage': return <Zap size={16} color="white" />;
            case 'streetlight': return <Lightbulb size={16} color="white" />;
            case 'flooding': return <CloudRain size={16} color="white" />;
            default: return <AlertTriangle size={16} color="white" />;
        }
    };

    const getColor = () => {
        if (severity === 'high') return Colors.light.error; // Red
        if (severity === 'medium') return '#FF9800'; // Orange
        return Colors.light.success; // Green/Blue for low
    };

    return (
        <View className="items-center">
            <View
                style={{ backgroundColor: getColor() }}
                className={`p-2 rounded-full border-2 border-white shadow-sm items-center justify-center ${selected ? 'scale-125' : 'scale-100'}`}
            >
                {getIcon()}
            </View>
            {selected && <View className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-black mt-1" />}
        </View>
    );
}
