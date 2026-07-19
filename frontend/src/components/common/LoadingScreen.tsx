function LoadingScreen() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="flex items-center gap-3" role="status">
        <span
          aria-hidden="true"
          className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-slate-100"
        />
        <span className="text-sm font-medium">Loading...</span>
      </div>
    </main>
  );
}

export default LoadingScreen;
