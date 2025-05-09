import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { Location } from './components/Location/Location.tsx';
import './App.css';

export function App() {
  return (
    <div className="App">

      <Header title="TARONJSX" />

      <main className="app-content">
        <p>Welcome! Use the menu to choose the most suitable rooftop in Berlin</p>
        <LocationList></LocationList>
      </main>

      <Footer />
    </div>
  );
}

export default App;
