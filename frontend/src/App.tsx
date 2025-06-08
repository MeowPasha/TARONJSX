import styles from './App.module.css';
import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { Outlet } from 'react-router-dom';

export function App() {
  return (
    <main className={styles.appContent}>
      <Header title="TARONJSX" />
      <Outlet />
      <Footer />
    </main>
  );
}

export default App;
