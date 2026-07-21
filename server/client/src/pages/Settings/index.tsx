import PageHeader from "../../components/common/PageHeader";

function Settings() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Manage your Raza-e-Mustafa preferences"
      />

      {/* General Settings */}
      <div className="rounded-2xl bg-white p-8 shadow">
        <h2 className="mb-6 text-2xl font-bold">
          General Settings
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-semibold">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Theme
            </label>

            <select className="w-full rounded-lg border p-3">
              <option>Light</option>
              <option>Dark</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Language
            </label>

            <select className="w-full rounded-lg border p-3">
              <option>English</option>
              <option>Urdu</option>
            </select>
          </div>
        </div>

        <div className="mt-8">
          <button className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
            Save Settings
          </button>
        </div>
      </div>

      {/* Dashboard Customization */}
      <div className="rounded-2xl bg-white p-8 shadow">
        <h2 className="mb-6 text-2xl font-bold">
          Dashboard Customization
        </h2>

        <div className="space-y-5">
          <button className="w-full rounded-lg border p-4 text-left transition hover:bg-gray-50">
            🖼 Change Logo
          </button>

          <button className="w-full rounded-lg border p-4 text-left transition hover:bg-gray-50">
            🌄 Change Dashboard Background
          </button>

          <button className="w-full rounded-lg border p-4 text-left transition hover:bg-gray-50">
            📖 Daily Quran Verse
          </button>

          <button className="w-full rounded-lg border p-4 text-left transition hover:bg-gray-50">
            🤲 Daily Hadith
          </button>

          <button className="w-full rounded-lg border p-4 text-left transition hover:bg-gray-50">
            💬 Motivational Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;