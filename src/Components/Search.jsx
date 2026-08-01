import { useState } from "react";
import medicines from "../Data/medsData.json";
import MedicineCard from "./Card";

function Search() {

    const [search, setSearch]= useState ("")

    const filteredMedicines=medicines.filter((medicine)=>
        medicine.name.toLowerCase().includes(search.toLowerCase())||
        medicine.category.toLowerCase().includes(search.toLowerCase())
);
 

  return ( 
    <div className="max-w-7xl mx-auto p-5">
      {/* Search Box */}
      <div className="mb-8">
        <h1 className="text-teal-400 text-3xl py-3 font-bold italic text-center">
          PRACTICE FILTER : Prefix Algo
        </h1>
        <input
          type="text"
          placeholder="Search Medicine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-teal-500  focus:border-2"
        />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMedicines.length > 0 ? (
          filteredMedicines.map((medicine) => (
            <MedicineCard key={medicine.id} medicine={medicine} />
          ))
        ) : (
          <div className="col-span-full flex justify-center items-center py-10">
            <h2 className="text-2xl font-semibold text-red-500">
              ❌ No Medicine Found
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;


//  // Input ki value store hogi
//   const [search, setSearch] = useState("");

//   // Filtered Data
//   const filteredMedicines = medicines.filter(
//     (medicine) =>
//       medicine.name.toLowerCase().includes(search.toLowerCase()) ||
//       medicine.category.toLowerCase().includes(search.toLowerCase()),
//   );