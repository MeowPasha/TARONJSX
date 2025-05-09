import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { Location } from './components/Location/Location.tsx';
import {LocationList} from './components/LocationList/LocationList.tsx'
import './App.css';

export function App() {
  return (
    <div className="App">

      <Header title="TARONJSX" />

      <main className="app-content">
        <p>Welcome to TARONJSX! Use the menu to explore rooftops in Berlin suitable for solar panel installation.</p>
        <LocationList />
      </main>

      <Footer />
    </div>
  );
}

export default App;
