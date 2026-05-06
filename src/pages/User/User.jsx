import { useState } from "react";
import { checkFeature } from "../../api/service/featureService.ts";

export default function User() {
  const [featureKey, setFeatureKey] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    if (!featureKey.trim()) return;
    setBusy(true);
    try {
      const res = await checkFeature(featureKey.trim());
      const data = res.data?.data ?? res.data;

      const enabled =
        data?.isEnabled ??
        data?.enabled ??
        data?.status ??
        (typeof data === "boolean" ? data : null);

      setResult({
        raw: data,
        enabled: enabled === null ? null : Boolean(enabled),
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container py-4">
      <h3 className="mb-3">Check Feature</h3>

      <div className="card mb-3">
        <div className="card-body">
          <form onSubmit={onSubmit} className="row g-2 align-items-end">
            <div className="col-md-8">
              <label className="form-label">Feature key</label>
              <input
                className="form-control"
                value={featureKey}
                onChange={(e) => setFeatureKey(e.target.value)}
                placeholder="e.g., new_dashboard"
              />
            </div>
            <div className="col-md-4">
              <button className="btn btn-primary w-100" type="submit" disabled={busy}>
                {busy ? "Checking..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {result && (
        <div className="alert alert-info">
          {result.enabled === null ? (
            <div>
              Couldn’t parse enabled/disabled from response.
              <pre className="mt-2 mb-0">{JSON.stringify(result.raw, null, 2)}</pre>
            </div>
          ) : result.enabled ? (
            <strong>Enabled</strong>
          ) : (
            <strong>Disabled</strong>
          )}
        </div>
      )}
    </div>
  );
}

