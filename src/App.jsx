import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Detail from './pages/Detail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota para a listagem de países */}
        <Route path="/" element={<Home />} />
        
        {/* Rota para os detalhes, usando o código do país (cca3) como parâmetro */}
        <Route path="/country/:code" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;