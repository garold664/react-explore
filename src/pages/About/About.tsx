import {  use, useState, useTransition } from "react";
import NestedInAbout from "./components/NestedInAbout/NestedInAbout";

const AboutDelay = 2000;
const cache = new Map<number, Promise<{ message: string }>>();
const dataPromise: (id: number) => Promise<{ message: string }> = (id) =>
  new Promise((res) => {
    if (id === 1) {
      setTimeout(() => {
        console.log("resolve");
        res({ message: `Data Fetched for id ${id}!` });
      }, AboutDelay);
      return;
    } else {
      setTimeout(() => {
        res({ message: `Data Fetched for id ${id}!` });
      }, AboutDelay);
      return;
    }
  });

function getDataPromise(id: number) {
  if (!cache.has(id)) {
    cache.set(id, dataPromise(id));
  }

  return cache.get(id)!;
}

const About = () => {
const [isPending, startTransition] = useTransition();
  const [id, setId] = useState(1);
  const switchId = () => {
    startTransition(() => {
      setId(id === 1 ? 2 : 1);
    });
  };

  const albums = use(getDataPromise(id));

  return (
    <div>
      <button onClick={switchId}>Switch ID</button>
      <h1>About Page</h1>
      {isPending && <p>Loading...</p>}
      <p>{albums.message}</p>
      <p>This is the about page. Learn more about us here!</p>
      <p>
        This page was artificially made heavy to demonstrate loading states.
      </p>
      {/*<Suspense fallback={"NestedInAbout Loading..."}>*/}
      <NestedInAbout />
      {/*</Suspense>*/}
    </div>
  );
};

export default About;
