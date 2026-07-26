// import css from "./CustomInput.module.scss";

import { useEffect } from "react";

export function CustomInput({ defaultValue }: { defaultValue: string }) {
  // console.log(a); //! I am trying to use undefined var and ErrorBoundary will catch this error

  useEffect(() => {
    const asyncFunc = async () => {
      const promise = new Promise((resolve) => {
        setTimeout(() => resolve("Success!"), 1000); // 1. Pass value to resolve
      });

      const result = await promise.then((a) => {
        console.log(a); // Logs: "Success!"
        console.log(c);
        return a;       // 2. Return value so the chain propagates it
      });
      console.log(b);

      console.log(result); // Logs: "Success!"
    };
    asyncFunc();
    console.log(d);
  }, []);

  return (
    <div>
      {/*{a}*/}
      {/*//! I am trying to use undefined var and ErrorBoundary will catch this error*/}
      <input
        defaultValue={defaultValue}
        onClick={() => {
          console.log(a); //! this one won't be catched by error boundary
        }}
      />
    </div>
  );
}
