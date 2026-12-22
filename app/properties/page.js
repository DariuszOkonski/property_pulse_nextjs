import { Suspense } from "react";
import { io } from "next/cache";
// import properties from "@/properties.json";

import PropertyCard from "@/components/PropertyCard";
import connectDB from "@/config/database";
import Property from "@/models/Property";

const PropertyList = async () => {
  await io();
  await connectDB();
  const properties = await Property.find({}).lean();

  return (
    <div className="container-xl lg:container m-auto px-4 py-6">
      {properties.length === 0 ? (
        <p>No properties found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
};

const PropertiesPage = () => (
  <section className="px-4 py-6">
    <Suspense fallback={<p>Loading properties...</p>}>
      <PropertyList />
    </Suspense>
  </section>
);

export default PropertiesPage;
