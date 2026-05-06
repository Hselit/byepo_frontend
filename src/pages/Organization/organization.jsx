import { useEffect, useState } from "react";
import {
  createOrganizations,
  getOrganizations,
} from "../../api/service/organizationService.ts";

export default function Organization() {
  const [name, setName] = useState("");
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const res = await getOrganizations();
    setItems(res.data?.data || res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    try {
      await createOrganizations({ name: name.trim() });
      setName("");
      await load();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container py-4">
      <h3 className="mb-3">Organization</h3>

      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={onSubmit} className="row g-2 align-items-end">
            <div className="col-md-6">
              <label className="form-label">Organization name</label>
              <input
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Acme Corp"
              />
            </div>
            <div className="col-md-3">
              <button className="btn btn-primary w-100" type="submit" disabled={busy}>
                {busy ? "Saving..." : "Create"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Organizations</h5>
          <div className="table-responsive">
            <table className="table table-striped mb-0">
              <thead>
                <tr>
                  <th style={{ width: 90 }}>ID</th>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                {items.map((o) => (
                  <tr key={o.id ?? o.organizationId ?? o.name}>
                    <td>{o.id ?? o.organizationId ?? "-"}</td>
                    <td>{o.name ?? o.organizationName ?? "-"}</td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={2} className="text-muted">
                      No organizations found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

