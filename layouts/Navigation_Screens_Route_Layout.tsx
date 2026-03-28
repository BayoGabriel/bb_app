import { NavigationProps } from '@/types/general_types/general_type';
import { Stack } from 'expo-router';

export default function Navigation_Route_Layout({ screens }: NavigationProps) {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {screens.map((screen) => (
        <Stack.Screen
          key={screen.name}
          name={screen.name}
          options={
            screen.options || { headerShown: false, gestureEnabled: false }
          }
        />
      ))}
    </Stack>
  );
}
