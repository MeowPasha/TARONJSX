import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { LocationList } from './components/LocationList/LocationList.tsx';
import styles from './App.module.css';

export function App() {

  return (
    <div>
      <Header title="TARONJSX" />
      <main className={styles.appContent}>

        <h1>
          Welcome to TARONJSX
        </h1>
        <p>
          TARONJSX is a modern web application that helps you discover the most suitable rooftops and locations in Berlin
          for installing solar panels. By visualizing solar potential and accessibility, TARONJSX empowers you to make
          smart, eco-friendly energy decisions and support the transition to renewable power.
        </p>

        <LocationList />
      </main>

      <Footer />
    </div>
  );
}

export default App;
