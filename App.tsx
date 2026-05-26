import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet} from 'react-native';

import {AppProvider} from './src/state/AppProvider';
import {RootScreen} from './src/RootScreen';
import {palette} from './src/theme';

export default function App(): React.JSX.Element {
  return (
    <AppProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={palette.background} />
        <RootScreen />
      </SafeAreaView>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
});
