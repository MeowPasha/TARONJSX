import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
<<<<<<< HEAD
import { Location } from './components/Location/Location.tsx';
import {LocationList} from './components/LocationList/LocationList.tsx'
import './App.css';
=======
import { LocationList } from './components/LocationList/LocationList.tsx';
import styles from './App.module.css';
>>>>>>> 0a42b3346ea7fade21d8a47389736850c26f6f77

export function App() {
  return (
    <div className={styles.App}>

      <Header title='TARONJSX' />

<<<<<<< HEAD
      <main className="app-content">
        <p>Welcome to TARONJSX! Use the menu to explore rooftops in Berlin suitable for solar panel installation.</p>
        <LocationList />
=======
      <main className={styles.appContent}>
        <h1>Welcome to TARONJSX!</h1>
        <p>Explore rooftops in Berlin suitable for solar panel installation.</p>
        <LocationList></LocationList>
>>>>>>> 0a42b3346ea7fade21d8a47389736850c26f6f77
      </main>

      <Footer />
    </div>
  );
}

export default App;
