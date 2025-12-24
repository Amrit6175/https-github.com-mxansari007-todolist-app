import {Routes, Route} from 'react-router-dom'
import {Main} from './pages/Main.jsx'
import {Faq} from './pages/Faq.jsx'
import {Contact} from './pages/Contact.jsx'


export function App() {



  return (
    <div>
      <Routes>
        <Route path="/" element={<Main/>} />
        <Route path='/contact' element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
      </Routes>
    </div>
  )
}




