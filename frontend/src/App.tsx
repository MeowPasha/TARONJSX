import styles from './App.module.css';
import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { Outlet } from 'react-router-dom';

export function App() {
  return (
    <>
      <Header title="TARONJSX" />
      <main className={styles.appContent}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default App;
