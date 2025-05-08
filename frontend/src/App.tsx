import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
  
      <Header title="TARONJSX" />

      <main className="app-content">
        <p>Welcome to TARONJSX! Use the menu to explore rooftops in Berlin suitable for solar panel installation.</p>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
