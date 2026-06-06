function Loader() {
  return (
    <div role="status" className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" aria-hidden="true"></div>
      <p className="text-indigo-400 font-medium animate-pulse">Analyzing resume…</p>
    </div>
  );
}

export default Loader;
