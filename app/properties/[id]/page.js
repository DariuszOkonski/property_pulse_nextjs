import { Suspense } from "react";

const PropertyPage = ({ params }) => {
  return (
    <Suspense fallback={<div>Loading property...</div>}>
      {params.then(({ id }) => (
        <div>Property ID: {id}</div>
      ))}
    </Suspense>
  );
};

export default PropertyPage;
