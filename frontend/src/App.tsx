import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { LocationList } from './components/LocationList/LocationList.tsx';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.App}>

      <Header title='TARONJSX' />

      <main className={styles.appContent}>
        <h1>Welcome to TARONJSX!</h1>
        <p>Explore rooftops in Berlin suitable for solar panel installation.</p>
        <LocationList></LocationList>
      </main>

      <Footer />
    </div>
  );
}

export default App;
