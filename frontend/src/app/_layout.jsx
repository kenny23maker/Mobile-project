import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Waiting from '@/components/Waiting';
import { SessionProvider, useSession } from '@/session/SessionContext';
import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <SessionProvider>
      <StatusBar style="dark" />
      <Screens />
    </SessionProvider>
  );
}

function Screens() {
  const { user, status, retry } = useSession();

  if (status !== 'ready') {
    return <Waiting error={status === 'offline' ? 'Server nije dostupan.' : ''} onRetry={retry} />;
  }

  return (
    <Stack
      screenOptions={{
        headerTintColor: colors.ink,
        headerStyle: { backgroundColor: colors.paper },
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
        contentStyle: { backgroundColor: colors.paper },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={Boolean(user)}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="projekat/novi" options={{ title: 'Novi projekat' }} />
        <Stack.Screen name="projekat/pridruzi" options={{ title: 'Pridruži se' }} />
        <Stack.Screen name="projekat/[id]/index" options={{ title: 'Projekat' }} />
        <Stack.Screen name="projekat/[id]/izmena" options={{ title: 'Izmena projekta' }} />
        <Stack.Screen name="projekat/[id]/clanovi" options={{ title: 'Članovi' }} />
        <Stack.Screen name="zadatak/novi" options={{ title: 'Novi zadatak' }} />
        <Stack.Screen name="zadatak/[id]/index" options={{ title: 'Zadatak' }} />
        <Stack.Screen name="zadatak/[id]/izmena" options={{ title: 'Izmena zadatka' }} />
      </Stack.Protected>
    </Stack>
  );
}
