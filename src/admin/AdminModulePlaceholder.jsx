const AdminModulePlaceholder = ({ title, description }) => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-2xl text-green-700">
        ⚙
      </div>

      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>

      <p className="mt-3 max-w-xl leading-7 text-gray-500">{description}</p>

      <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        এই মডিউলের পূর্ণ কার্যকারিতা এখনো তৈরি করা হয়নি।
      </p>
    </div>
  );
};

export default AdminModulePlaceholder;
