import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Gallery } from './pages/Gallery';
import { ExampleView } from './pages/ExampleView';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/example/:id" element={<ExampleView />} />
      </Routes>
    </BrowserRouter>
  );
}
