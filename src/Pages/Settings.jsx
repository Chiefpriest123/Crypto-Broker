import React from 'react'

const Settings = () => {
  return (
    <div className="p-6 min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow">
        <p className="text-gray-600 dark:text-gray-300 mb-4">Update your profile or preferences.</p>
        <form className="flex flex-col gap-4 max-w-md">
          <input
            type="text"
            placeholder="Full Name"
            className="px-4 py-2 border rounded-lg dark:bg-slate-700"
          />
          <input
            type="email"
            placeholder="Email"
            className="px-4 py-2 border rounded-lg dark:bg-slate-700"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  )
}

export default Settings