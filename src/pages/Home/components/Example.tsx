import { useState } from "react";

export function Example({
  counter,
  // setCounter,
  myChild,
}: {
  counter: number;
  myChild?: React.ReactNode;
  setCounter?: React.Dispatch<React.SetStateAction<number>>;
}) {
  const [num, setNum] = useState(0);
  return (
    <div id={String(counter)}>
      <h3>my number is {num}</h3>
      <h3>my counter is {counter}</h3>
      <button onClick={() => setNum(num + 1)}>Increment</button>
      {myChild}
    </div>
  );
}
