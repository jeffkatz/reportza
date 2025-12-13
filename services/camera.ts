import { Camera } from 'expo-camera';

export const requestCameraPermissions = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    return status === 'granted';
};
