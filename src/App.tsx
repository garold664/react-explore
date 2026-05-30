import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Navigation from "./components/Navigation";

const Home = lazy(() => import("./pages/Home/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

import "./App.css";

function App() {
  const location = useLocation();
  return (
    // ! The reason you don't see the fallback is that once a Suspense boundary has already "resolved" (successfully rendered its content), React will try to avoid hiding that already-revealed content when you navigate to a new route.
    <Suspense key={location.key} fallback={<div>Loading...</div>}>
      {/* To force the fallback to show on every navigation, you need to tell React that the content inside the Suspense boundary is "new." You can do this by adding a unique key to the Suspense component that changes based on the current URL. */}
      <div>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/about"
            element={
              // <Suspense fallback={<div>Loading...</div>}>
              <About />
              // </Suspense>
            }
          />

          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Suspense>
  );
}

export default App;
