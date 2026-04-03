import React from "react";

import { resource } from "../features/resource/resource";

const Contact: React.FC = () => {
  const data = resource.read();

  return (
    <div>
      <h1>Contact Page</h1>
      <p>{data?.message}</p>
      <p>Get in touch with us. This is a dummy contact page.</p>
    </div>
  );
};

export default Contact;
