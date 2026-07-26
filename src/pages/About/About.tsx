import { use } from "react";
import NestedInAbout from "./components/NestedInAbout/NestedInAbout";

const AboutDelay = 2000;

const dataPromise: Promise<{ message: string }> = new Promise((res) => {
  setTimeout(() => {
    res({ message: "Data Fetched!" });
  }, AboutDelay);
});

const About = () => {
  const albums = use(dataPromise);

  return (
    <div>
      <h1>About Page</h1>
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
