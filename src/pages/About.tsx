import { use } from "react";

const dataPromise: Promise<{ message: string }> = new Promise((res) => {
  setTimeout(() => {
    res({ message: "Data Fetched!" });
  }, 2000);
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
    </div>
  );
};

export default About;
