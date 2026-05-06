import { useEffect, useMemo, useState } from "react";
import {
  createFeature,
  getFeature,
  updateFeature,
} from "../../api/service/featureService.ts";

export default function Feature() {
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);

  const [featureKey, setFeatureKey] = useState("");
  const [enabled, setEnabled] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editKey, setEditKey] = useState("");
  const [editEnabled, setEditEnabled] = useState(false);

  const load = async () => {
    const res = await getFeature();
    setItems(res.data?.data || res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const startEdit = (f) => {
    const id = f.id;
    setEditingId(id);
    setEditKey(f.key ?? "");
    setEditEnabled(Boolean(f.isEnabled ?? false));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditKey("");
    setEditEnabled(false);
  };

  const onCreate = async (e) => {
    e.preventDefault();
    if (!featureKey.trim()) return;
    setBusy(true);
    try {
      await createFeature({
        key: featureKey.trim(),
        isEnabled: enabled,
      });
      setFeatureKey("");
      setEnabled(false);
      await load();
    } finally {
      setBusy(false);
    }
  };

  const onSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingId) return;
    if (!editKey.trim()) return;
    setBusy(true);
    try {
      await updateFeature(editingId, {
        key: editKey.trim(),
        isEnabled: editEnabled,
      });
      cancelEdit();
      await load();
    } finally {
      setBusy(false);
    }
  };

  const rows = useMemo(() => items, [items]);

  return (
    <div className="container py-4">
      <h3 className="mb-3">Feature Flags</h3>

      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={onCreate} className="row g-2 align-items-end">
            <div className="col-md-6">
              <label className="form-label">Feature key</label>
              <input
                className="form-control"
                value={featureKey}
                onChange={(e) => setFeatureKey(e.target.value)}
                placeholder="e.g., new_dashboard"
              />
            </div>
            <div className="col-md-3">
              <div className="form-check mt-4">
                <input
                  id="enabled"
                  className="form-check-input"
                  type="checkbox"
                  checked={enabled}
                  onChange={(e) => setEnabled(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="enabled">
                  Enabled
                </label>
              </div>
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
          <h5 className="card-title">Your organization’s flags</h5>
          <div className="table-responsive">
            <table className="table table-striped mb-0">
              <thead>
                <tr>
                  <th style={{ width: 90 }}>ID</th>
                  <th>Feature key</th>
                  <th style={{ width: 140 }}>Enabled</th>
                  <th style={{ width: 180 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((f) => {
                  const id = f.id;
                  const key = f.key ?? "-";
                  const isOn = Boolean(f.isEnabled ?? false);
                  const isEditing = editingId === id;

                  return (
                    <tr key={id ?? key}>
                      <td>{id ?? "-"}</td>
                      <td>
                        {isEditing ? (
                          <input
                            className="form-control form-control-sm"
                            value={editKey}
                            onChange={(e) => setEditKey(e.target.value)}
                          />
                        ) : (
                          key
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={editEnabled}
                            onChange={(e) => setEditEnabled(e.target.checked)}
                          />
                        ) : isOn ? (
                          <span className="badge text-bg-success">Enabled</span>
                        ) : (
                          <span className="badge text-bg-secondary">Disabled</span>
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <form onSubmit={onSaveEdit} className="d-flex gap-2">
                            <button className="btn btn-sm btn-primary" type="submit" disabled={busy}>
                              Save
                            </button>
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              type="button"
                              onClick={cancelEdit}
                              disabled={busy}
                            >
                              Cancel
                            </button>
                          </form>
                        ) : (
                          <button
                            className="btn btn-sm btn-outline-primary"
                            type="button"
                            onClick={() => startEdit(f)}
                          >
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-muted">
                      No feature flags found.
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

