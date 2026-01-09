import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ThreeTest from './pages/three-test'

function App() {
  return (
    <BrowserRouter> 
      <Routes>
        <Route path="/" element={<ThreeTest />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;