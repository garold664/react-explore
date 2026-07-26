import { use } from "react";
const NestedInAboutDelay = 5000;

const dataPromise: Promise<{ message: string }> = new Promise((res) => {
  setTimeout(() => {
    res({ message: "Data Fetched!" });
  }, NestedInAboutDelay);
});
export default function NestedInAbout() {
  const data = use(dataPromise);
  return <div>NestedInAbout: {data?.message}</div>;
}
