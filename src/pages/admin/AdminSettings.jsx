import { useState } from 'react';

export default function AdminSettings() {
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  return (
    <section>
      <p className="eyebrow">useState Example</p>
      <h1>Admin Settings</h1>

      <div className="info-card">
        <h2>Maintenance Mode</h2>
        <p>Status: <strong>{maintenanceMode ? 'Enabled' : 'Disabled'}</strong></p>
        <button onClick={() => setMaintenanceMode((current) => !current)}>
          Toggle Maintenance Mode
        </button>
      </div>
    </section>
  );
}
