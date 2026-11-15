import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import Navigation from "./components/Navigation";

const Home = lazy(() => import("./pages/Home/Home"));
// const About = lazy(() => import("./pages/About/About"));
// const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Dummy = lazy(() => import("./pages/Dummy"));

import "./App.css";
import About from "./pages/About/About";
import Contact from "./pages/Contact";

function App() {
  // const location = useLocation();

  return (
    // ! The reason you don't see the fallback is that once a Suspense boundary has already "resolved" (successfully rendered its content), React will try to avoid hiding that already-revealed content when you navigate to a new route.
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/dummy"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Dummy />
            </Suspense>
          }
        />

        <Route
          path="/about"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              {/* // ! About page is using promise inside use() hook*/}
              <About />
            </Suspense>
          }
        />

        <Route
          path="/contact"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              {/* //! contact page is throwing suspender during render*/}
              <Contact />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
