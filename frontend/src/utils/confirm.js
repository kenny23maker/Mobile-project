import { Alert, Platform } from 'react-native';

export function confirm(title, actionLabel) {
  if (Platform.OS === 'web') return Promise.resolve(window.confirm(title));

  return new Promise((resolve) => {
    Alert.alert(
      title,
      undefined,
      [
        { text: 'Otkaži', style: 'cancel', onPress: () => resolve(false) },
        { text: actionLabel, style: 'destructive', onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) }
    );
  });
}
