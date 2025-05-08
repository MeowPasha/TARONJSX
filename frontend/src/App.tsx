import './App.css'
import { MainFooter } from './components/MainFooter/MainFooter.tsx'
import { MainHeader } from './components/MainHeader/MainHeader.tsx'
import { Location } from './components/Location/Location.tsx'

function App() {
  return (
    <>
      <MainHeader></MainHeader>
      <Location></Location>
      <MainFooter></MainFooter>
    </>
  )
}

export default App
