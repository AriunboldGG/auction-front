const Loader = () => (
  <div className="flex h-screen items-center justify-center bg-white dark:bg-black/70">
    <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
  </div>
);

export default Loader;

export function InnerLoader() {
  return (
    <div className="absolute left-0 top-0 z-1 flex h-full w-full items-center justify-center bg-white/90 dark:bg-black/70">
      <div className="h-6 w-6 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
    </div>
  );
}
