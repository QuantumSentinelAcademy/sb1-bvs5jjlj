import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/auth";
import { LogOut, User, Settings, Zap } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex">
      <aside className="w-64 bg-slate-950 border-r border-slate-700 p-6 flex flex-col">
        <div className="mb-12">
          <h1 className="text-2xl font-bold text-white">Nexus</h1>
          <p className="text-slate-400 text-sm mt-1">AI Automation</p>
        </div>

        <nav className="flex-1 space-y-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-lg font-medium transition-colors duration-200">
            <Zap className="w-5 h-5" />
            Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors duration-200">
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </nav>

        <div className="pt-6 border-t border-slate-700 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.email}</p>
              <p className="text-xs text-slate-400 capitalize">{user?.tier}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-red-950 hover:text-red-300 rounded-lg transition-colors duration-200"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              Welcome, {user?.email?.split("@")[0]}!
            </h2>
            <p className="text-slate-400">Manage your AI automation platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-4">Account Info</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Email</p>
                  <p className="text-white break-all">{user?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">User ID</p>
                  <p className="text-white break-all font-mono text-sm">{user?.uid}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Subscription Plan</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-blue-100 mb-1">Current Tier</p>
                  <p className="text-2xl font-bold capitalize">{user?.tier}</p>
                </div>
                <button className="w-full bg-white text-blue-600 font-semibold py-2 rounded-lg hover:bg-blue-50 transition-colors duration-200 mt-4">
                  Upgrade Plan
                </button>
              </div>
            </div>

            <div className="md:col-span-2 bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-2">Getting Started</h3>
              <p className="text-slate-300 mb-4">
                Your account is set up and ready to go. Start building your first automation workflow.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors duration-200">
                Create Workflow
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
