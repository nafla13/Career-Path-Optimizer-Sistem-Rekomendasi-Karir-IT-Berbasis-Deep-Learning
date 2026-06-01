import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Navbar     from './components/Navbar'
import Footer     from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home       from './pages/Home'
import AboutUs    from './pages/AboutUs'
import PrivacyPolicy   from './pages/PrivacyPolicy'
import TermsOfService  from './pages/TermsOfService'
import ApiDocumentation from './pages/ApiDocumentation'
import LoginRegister from './pages/LoginRegister'
import History from './pages/History'

function Layout({ children, isDarkMode, toggleTheme }) {
  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? 'bg-gradient-to-br from-[#0a0f1e] via-[#0f1b33] to-[#120820]'
          : 'bg-gradient-to-br from-[#dbeafe] via-[#ede9fe] to-[#fce7f3]'
      }`}>
        <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  )
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true')

  const toggleTheme = () => setIsDarkMode(prev => {
    localStorage.setItem('darkMode', String(!prev))
    return !prev
  })

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/"         element={<Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme}><Home /></Layout>} />
        <Route path="/about"    element={<Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme}><AboutUs /></Layout>} />
        <Route path="/privacy"  element={<Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme}><PrivacyPolicy /></Layout>} />
        <Route path="/terms"    element={<Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme}><TermsOfService /></Layout>} />
        <Route path="/api-docs" element={<Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme}><ApiDocumentation /></Layout>} />
        <Route path="/login"    element={<Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme}><LoginRegister /></Layout>} />
        <Route path="/history"  element={<Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme}><History /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
