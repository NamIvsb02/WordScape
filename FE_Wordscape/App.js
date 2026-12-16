import './global.css';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-2xl font-bold text-emerald-700">WordScape</Text>
      <Text className="mt-2 text-base text-slate-600">React Native và Tailwind đã chạy.</Text>
      <StatusBar style="auto" />
    </View>
  );
}
