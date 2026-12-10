
import React from 'react';

import AppNavigator from './src/navigation/AppNavigator';

import {
  SavedProvider
} from './src/context/SavedContext';

export default function App() {

  return (

    <SavedProvider>

      <AppNavigator />

    </SavedProvider>

  );
}
