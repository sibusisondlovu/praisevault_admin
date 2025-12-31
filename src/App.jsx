import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Songs from './pages/Songs';
import Branches from './pages/Branches';
import Revivals from './pages/Revivals';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="songs" element={<Songs />} />
          <Route path="branches" element={<Branches />} />
          <Route path="revivals" element={<Revivals />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
