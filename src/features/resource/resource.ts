function createResource<T>(promise: Promise<T>) {
  let status = "pending";
  let result: T;

  const suspender = promise.then(
    (res) => {
      status = "success";
      result = res;
    },
    (err) => {
      status = "error";
      result = err;
    },
  );

  return {
    read() {
      if (status === "pending") {
        throw suspender; // This is the "magic" that triggers Suspense
      } else if (status === "error") {
        throw result; // Triggers Error Boundary
      } else if (status === "success") {
        return result; // Returns the actual data
      }
    },
  };
}

// 2. Initialize the resource OUTSIDE the component (to keep it stable)
export function createContactResource() {
  return createResource<{ message: string }>(
    new Promise((resolve) => {
      setTimeout(() => resolve({ message: "Loaded without hooks!" }), 3000);
    }),
  );
}

export const resource = createContactResource();
