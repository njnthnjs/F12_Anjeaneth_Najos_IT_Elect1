import React from 'react';
import { SafeAreaView } from 'react-native';
import CounterApp from './CounterApp';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <CounterApp />
    </SafeAreaView>
  );
};

export default App;