import { useCallback, useState } from "react";

import "./App.css";
import { CustomInput } from "./components/CustomInput/CustomInput";

function App() {
  const ref = useCallback((node: HTMLInputElement) => {
    node?.focus();
  }, []);

  const [show, setShow] = useState(false);

  return (
    <>
      <h1>My App</h1>
      <button onClick={() => setShow((prev) => !prev)}>toggle</button>
      {/*{show && <input defaultValue={"Hello world"} ref={ref} />}*/}
      {show && <CustomInput defaultValue={"Hello world"} ref={ref} />}
    </>
  );
}

export default App;
