import { useCallback, useState } from "react";

import "./App.css";

function App() {
  const ref = useCallback((node: HTMLInputElement) => {
    node?.focus();
  }, []);

  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow((prev) => !prev)}>toggle</button>
      {show && <input defaultValue={"Hello world"} ref={ref} />}
    </>
  );
}

export default App;
