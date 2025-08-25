export default function Button({ className = "", children, ...props }) {
  return (
    <button
      className={
        "w-full rounded-xl bg-gray-900 text-white py-2.5 font-medium hover:bg-gray-800 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
