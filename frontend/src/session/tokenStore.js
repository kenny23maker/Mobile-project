import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEY = 'etapa_token';
const isWeb = Platform.OS === 'web';

export async function readToken() {
  return isWeb ? localStorage.getItem(KEY) : SecureStore.getItemAsync(KEY);
}

export async function saveToken(token) {
  if (isWeb) localStorage.setItem(KEY, token);
  else await SecureStore.setItemAsync(KEY, token);
}

export async function clearToken() {
  if (isWeb) localStorage.removeItem(KEY);
  else await SecureStore.deleteItemAsync(KEY);
}
