import { useNavigate } from "@tanstack/react-router";

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-4"
      data-ocid="notfound.page"
    >
      <div className="text-center">
        <p className="text-8xl font-black text-blue-600/20 dark:text-blue-400/20 select-none">
          404
        </p>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
          Page Not Found
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 mb-6">
          The page you're looking for doesn't exist.
        </p>
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-colors"
          data-ocid="notfound.primary_button"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
