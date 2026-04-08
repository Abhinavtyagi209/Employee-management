import { Outlet } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"

function App() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
      <ScrollToTop/>
    </div>
  )
}

export default App

