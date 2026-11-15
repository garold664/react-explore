import React, { useState } from "react";

import { createContactResource, resource } from "../features/resource/resource";
import { useUniqueContactResource } from "../features/resource/contactSetting";

const ContactContent: React.FC<{ contactResource: typeof resource }> = ({ contactResource }) => {
  const data = contactResource.read();

  return (
    <div>
      <h1>Contact Page</h1>
      <p>{data?.message}</p>
      <p>Get in touch with us. This is a dummy contact page.</p>
    </div>
  );
};

const Contact: React.FC = () => {
  const useUniqueResource = useUniqueContactResource();
  const [uniqueResource, setUniqueResource] = useState(createContactResource);

  return (
    <div>
      {useUniqueResource && (
        <button onClick={() => setUniqueResource(createContactResource())}>
          Create new resource
        </button>
      )}
      {/*<React.Suspense fallback={<div>Loading...</div>}>*/}
        <ContactContent contactResource={useUniqueResource ? uniqueResource : resource} />
      {/*</React.Suspense>*/}
    </div>
  );
};

export default Contact;
