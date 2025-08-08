import React from 'react';
import { Portfolio } from './components/Portfolio';
import { DataProvider } from './context/DataContext';

function App() {
  return (
    <DataProvider>
      <Portfolio />
    </DataProvider>
  );
}

export default App;