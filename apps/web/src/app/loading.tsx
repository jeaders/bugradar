import { Footer } from "@/components/Footer";

export default function RootLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-400">Loading BugRadar...</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
