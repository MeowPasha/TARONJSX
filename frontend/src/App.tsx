import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
  
      <Header title="TARONJSX" />

      <main className="app-content">
        <p>Welcome! Use the menu to choose the most suitable rooftop in Berlin</p>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
