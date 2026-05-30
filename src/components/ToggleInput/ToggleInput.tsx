import { useCallback, useState } from "react";

export function ToggleInput() {
  const [show, setShow] = useState(false);
  const ref = useCallback((node: HTMLInputElement) => {
    node?.focus();
  }, []);
  return (
    <>
      <button name="toggle" onClick={() => setShow((prev) => !prev)}>toggle</button>

      {show && <input defaultValue={"Hello world"} name="hello" aria-label="hello" ref={ref} />}

    </>
  );
}
