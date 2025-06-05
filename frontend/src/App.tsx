import{
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom"

import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { LocationList } from './components/LocationList/LocationList.tsx';
import {AboutPage} from './components/Pages/AboutPage/AboutPage.tsx';
import styles from './App.module.css';

function HomePage() {
  return (
    <>
      <Header title="TARONJSX" />
      <main className={styles.appContent}>
        <h1>Welcome to TARONJSX</h1>
        <p>
          TARONJSX is a modern web application that helps you discover the most suitable rooftops and locations in Berlin
          for installing solar panels. By visualizing solar potential and accessibility, TARONJSX empowers you to make
          smart, eco-friendly energy decisions and support the transition to renewable power.
        </p>
        <LocationList />
      </main>
      <Footer />
    </>
  );
}

export function App() {
  return (
    <Router>
      <nav style={{ padding: "1rem", background: "#f0f0f0" }}>
        <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </Router>
  );
}

export default App;
