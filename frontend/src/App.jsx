import { Routes, Route } from "react-router-dom";

// Layout
import Layout from "./components/layout/Layout";

// Pages
import Home from "./pages/Home";
import ProcessingLab from "./pages/ProcessingLab";
import BatchProcessing from "./pages/BatchProcessing";
import Benchmarks from "./pages/Benchmarks";
import Visualization from "./pages/Visualization";
import SystemInfo from "./pages/SystemInfo";
import Architecture from "./pages/Architecture";
import About from "./pages/About";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        <Route index element={<Home />} />

        <Route
          path="processing"
          element={<ProcessingLab />}
        />

        <Route
          path="batch"
          element={<BatchProcessing />}
        />

        <Route
          path="benchmarks"
          element={<Benchmarks />}
        />

        <Route
          path="visualization"
          element={<Visualization />}
        />

        <Route
          path="system"
          element={<SystemInfo />}
        />

        <Route
          path="architecture"
          element={<Architecture />}
        />

        <Route
          path="about"
          element={<About />}
        />

        <Route path="*" element={<NotFound />} />

      </Route>

    </Routes>
  );
}

export default App;