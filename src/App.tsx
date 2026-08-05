import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Especialista from './pages/Especialista';
import EstruturacaoComercial from './pages/solucoes/EstruturacaoComercial';
import Treinamentos from './pages/solucoes/Treinamentos';
import EsteirasDeVendas from './pages/solucoes/EsteirasDeVendas';
import Eficiencia from './pages/solucoes/esteiras/Eficiencia';
import Prospeccao from './pages/solucoes/esteiras/Prospeccao';
import GestaoCarteira from './pages/solucoes/esteiras/GestaoCarteira';
import GerenteComercial from './pages/solucoes/GerenteComercial';
import GMC from './pages/rtools/GMC';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="especialista" element={<Especialista />} />
          <Route path="solucoes">
            <Route path="estruturacao" element={<EstruturacaoComercial />} />
            <Route path="treinamentos" element={<Treinamentos />} />
            <Route path="esteiras" element={<EsteirasDeVendas />} />
            <Route path="esteiras/eficiencia" element={<Eficiencia />} />
            <Route path="esteiras/prospeccao" element={<Prospeccao />} />
            <Route path="esteiras/gestao-carteira" element={<GestaoCarteira />} />
            <Route path="gerente-on-demand" element={<GerenteComercial />} />
          </Route>
          <Route path="rtools">
            <Route path="gmc" element={<GMC />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
