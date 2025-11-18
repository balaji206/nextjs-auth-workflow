export default function InputField({ label, type }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        className="w-full border px-3 py-2 rounded"
      />
    </div>
  );
}
