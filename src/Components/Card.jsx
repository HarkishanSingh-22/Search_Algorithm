function MedicineCard({ medicine }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-5">

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            {medicine.name}
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            {medicine.brand}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            medicine.prescriptionRequired
              ? "bg-red-100 text-red-700"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {medicine.prescriptionRequired ? "Prescription" : "OTC"}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-gray-200 my-5"></div>

      {/* Details */}
      <div className="space-y-3 text-sm">

        <div className="flex justify-between">
          <span className="text-gray-500">Category</span>
          <span className="font-medium">{medicine.category}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Manufacturer</span>
          <span className="font-medium">{medicine.manufacturer}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Stock</span>
          <span className="font-medium">{medicine.stock} Units</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Rating</span>
          <span className="font-medium">⭐ {medicine.rating}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Discount</span>
          <span className="font-medium text-red-600">
            {medicine.discount}% OFF
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Expiry</span>
          <span className="font-medium">{medicine.expiryDate}</span>
        </div>

      </div>

      {/* Bottom */}
      <div className="flex justify-between items-end mt-6">

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Price
          </p>

          <h2 className="text-3xl font-extrabold text-emerald-600">
            ₹{medicine.price}
          </h2>
        </div>

        <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl transition">
          View Details
        </button>

      </div>

    </div>
  );
}

export default MedicineCard;