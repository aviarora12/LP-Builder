import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Upload } from './pages/Upload';
import { BriefView } from './pages/BriefView';
import { EditorView } from './pages/EditorView';
import { BrandKitView } from './pages/BrandKitView';
import { Gallery } from './pages/Gallery';
import { ExampleView } from './pages/ExampleView';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Upload />} />
        <Route path="/brand" element={<BrandKitView />} />
        <Route path="/brief/:id" element={<BriefView />} />
        <Route path="/editor/:id" element={<EditorView />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/example/:id" element={<ExampleView />} />
      </Routes>
    </BrowserRouter>
  );
}
