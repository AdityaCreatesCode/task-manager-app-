import React, { useState } from "react";
import { useFetch } from "../hooks/useFetch";

export default function ApiInfo() {
  const [show, setShow] = useState(false);
  const { data, loading, error } = useFetch(
    show ? "https://jsonplaceholder.typicode.com/users/1" : null
  );

  return (
    <div className="mt-8 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-700">🔌 REST API Integration</p>
          <p className="text-xs text-slate-400 mt-0.5">Fetch live user data using async/await</p>
        </div>
        <button
          onClick={() => setShow((prev) => !prev)}
          className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-600 font-medium rounded-lg hover:bg-indigo-100 transition-colors"
        >
          {show ? "Hide" : "Fetch User →"}
        </button>
      </div>

      {show && (
        <div className="mt-3 pt-3 border-t border-slate-100">
          {loading && (
            <div className="space-y-2 animate-pulse">
              <div className="h-3 bg-slate-100 rounded w-2/3" />
              <div className="h-3 bg-slate-100 rounded w-1/2" />
              <div className="h-3 bg-slate-100 rounded w-3/4" />
            </div>
          )}
          {error && (
            <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">
              ⚠ Failed to fetch: {error}
            </p>
          )}
          {data && !loading && (
            <div className="text-xs text-slate-600 space-y-1.5">
              <div className="flex gap-2"><span className="text-slate-400 w-16">Name</span><span className="font-medium">{data.name}</span></div>
              <div className="flex gap-2"><span className="text-slate-400 w-16">Email</span><span>{data.email}</span></div>
              <div className="flex gap-2"><span className="text-slate-400 w-16">Company</span><span>{data.company?.name}</span></div>
              <div className="flex gap-2"><span className="text-slate-400 w-16">City</span><span>{data.address?.city}</span></div>
              <p className="text-slate-300 pt-1">GET https://jsonplaceholder.typicode.com/users/1</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
