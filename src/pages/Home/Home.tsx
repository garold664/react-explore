import React, { useState } from "react";
import { Example } from "./components/Example";
import { ChildComponent } from "./components/ChildComponent/ChildComponent";
import { contactSettingKey, useUniqueContactResource } from "../../features/resource/contactSetting";

const Home: React.FC = () => {
  const [counter, setCounter] = useState(1);
  const [uniqueContactResource, setUniqueContactResource] = useState(useUniqueContactResource);

  const toggleUniqueContactResource = () => {
    const nextValue = !uniqueContactResource;
    localStorage.setItem(contactSettingKey, String(nextValue));
    setUniqueContactResource(nextValue);
  };
  // const [isEven, setIsEven] = useState(false);

  // ! this will fail and cause infinite loop ‼️
  // if (counter % 2 === 0) {
  //   setIsEven(true);
  // }

  const isEven = counter % 2 === 0;

  // if (counter === 2) setCounter(counter + 1);
  // if (counter % 2 === 0) setCounter(counter + 1);

  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the home page! This is a dummy home page.</p>
      <button onClick={toggleUniqueContactResource}>
        Unique Contact resource: {uniqueContactResource ? "On" : "Off"}
      </button>
      <p>Counter: {counter}</p>
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
      <button onClick={() => setCounter(counter - 1)}>Decrement</button>
      <p>Is it even?: {isEven ? "✅" : "❌"} </p>
      <Example
        counter={counter}
        setCounter={setCounter}
        myChild={<ChildComponent />}
      ></Example>
    </div>
  );
};

export default Home;
