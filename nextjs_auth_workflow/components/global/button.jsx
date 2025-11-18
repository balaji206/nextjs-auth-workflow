export default function Button({ children }) {
  return (
    <button className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
      {children}
    </button>
  );
}
