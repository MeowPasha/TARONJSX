import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom"

import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { LocationList } from './components/LocationList/LocationList.tsx';
import { AboutScreen } from './screens/AboutScreen/AboutScreen.tsx';
import styles from './App.module.css';

export function App() {
  return (
    <Router>
      <Header title="TARONJSX" />

      <main className={styles.appContent}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1>Welcome to TARONJSX</h1>
                <p>
                  TARONJSX is a modern web application that helps you discover the most suitable rooftops and locations
                  in Berlin for installing solar panels.
                </p>
                <LocationList />
              </>
            }
          />
          <Route path="/about" element={<AboutScreen />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
