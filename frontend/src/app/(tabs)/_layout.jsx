import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { colors } from '@/theme';

const icon = (name) =>
  function TabIcon({ color, size }) {
    return <Ionicons name={name} color={color} size={size} />;
  };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.ink,
        tabBarInactiveTintColor: '#7A879A',
        headerStyle: { backgroundColor: colors.paper },
        headerTitleStyle: { color: colors.ink, fontSize: 24, fontWeight: '800' },
        headerTitleAlign: 'left',
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: colors.paper },
      }}
    >
      <Tabs.Screen name="danas" options={{ title: 'Moj red', tabBarIcon: icon('list') }} />
      <Tabs.Screen name="projekti" options={{ title: 'Projekti', tabBarIcon: icon('albums') }} />
      <Tabs.Screen name="nalog" options={{ title: 'Nalog', tabBarIcon: icon('person') }} />
    </Tabs>
  );
}
