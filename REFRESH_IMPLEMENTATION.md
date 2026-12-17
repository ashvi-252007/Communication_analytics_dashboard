# Repeatable Data Refresh — Implementation and Evidence

## What is implemented

The dashboard now provides a repeatable, browser-local refresh workflow:

1. The user uploads a CSV file containing a `platform` column and supported metrics (`reach`, `likes`, `comments`, `shares`).
2. `script.js` reads the CSV, validates that platform rows exist, aggregates metrics, and calls `render()` to redraw KPI values and charts.
3. The original CSV text and filename are saved in browser `localStorage` under `bbpRefreshCsv` and `bbpRefreshFilename`.
4. Clicking **Refresh data** reads that saved CSV text again, parses it, rebuilds the dashboard data, redraws the charts, and updates the source, status, and timestamp.
5. On page reload, the script restores the last uploaded CSV from local storage. If no CSV has been uploaded, it reloads the built-in sample data and explicitly labels it simulated.

This is a repeatable local prototype refresh. It does not fetch live data from Bannerghatta Biological Park or social-media platforms.

## Relevant implementation

The refresh button is in `index.html`:

```html
<div class="refresh-panel" aria-live="polite">
  <div class="refresh-details">
    <div class="refresh-title">
      <span class="refresh-indicator" id="refreshIndicator"></span>
      <strong>Data refresh</strong>
      <span class="refresh-status" id="refreshStatus">Ready</span>
    </div>
    <div class="refresh-meta">
      <span>Source: <strong id="dataSource">Built-in sample data (simulated)</strong></span>
      <span>Last refreshed: <strong id="lastRefreshed">Not refreshed yet</strong></span>
    </div>
  </div>
  <button class="btn btn-primary" id="refreshBtn">↻ Refresh data</button>
</div>
```

The upload handler saves the exact CSV text after parsing it successfully:

```javascript
const text = await file.text();
const rows = parseCSV(text);
loadCSV(rows);
localStorage.setItem("bbpRefreshCsv", text);
localStorage.setItem("bbpRefreshFilename", file.name);
setRefreshInfo("Success", "Uploaded CSV: " + file.name, new Date());
```

The repeatable refresh function reloads the saved CSV and redraws the dashboard:

```javascript
function refreshData() {
  const savedCsv = localStorage.getItem("bbpRefreshCsv");
  try {
    if (savedCsv) {
      loadCSV(parseCSV(savedCsv));
      const filename = localStorage.getItem("bbpRefreshFilename") || "uploaded CSV";
      setRefreshInfo("Success", "Saved CSV: " + filename, new Date());
      showToast("Refresh successful: saved CSV reloaded.");
    } else {
      data = structuredClone(sample);
      render();
      setRefreshInfo("Success", "Built-in sample data (simulated)", new Date());
      showToast("Sample dashboard data refreshed.");
    }
  } catch (err) {
    setRefreshInfo("Failed", "Could not refresh saved data", new Date(), true);
    showToast("Refresh failed: " + err.message);
  }
}

$("refreshBtn").addEventListener("click", refreshData);
```

## Sample output (built-in demonstration data)

With the included `sample-data.csv`, the platform totals are:

| Output | Expected value |
|---|---:|
| Data source before CSV upload | Built-in sample data (simulated) |
| Total reach | 25,400 |
| Total engagement (likes + comments + shares) | 4,290 |
| Platforms | 5 |
| Refresh status after clicking Refresh data | Success |
| Last refreshed | Current browser-local date and time |

After uploading `sample-data.csv`, the source label should show `Saved CSV: sample-data.csv` after a refresh. The exact timestamp depends on when the evaluator runs the refresh.

## How to rerun and verify

1. Download/clone this repository and extract the project folder.
2. Open the folder in VS Code.
3. Start a local web server (for example, VS Code Live Server) and open `index.html` through that server. Internet access is needed for the Chart.js CDN used by the charts.
4. In the dashboard, click **Upload data** and select `sample-data.csv`.
5. Confirm that the dashboard updates and the source label identifies the uploaded CSV.
6. Click **Refresh data** two times. Each click should show **Success**, update the local timestamp, and redraw the dashboard from the saved CSV.
7. Reload the browser page. The same uploaded CSV should be restored from that browser's local storage.
8. For a clean sample-data test, clear this site's local storage in browser developer tools and reload. The source should return to `Built-in sample data (simulated)`.

## Evidence to attach to the pull request

Please attach screenshots captured from your own browser run:

- `refresh-success.png`: dashboard after clicking Refresh data, with source, Success status, and timestamp visible.
- `csv-upload-refresh.png`: dashboard after uploading `sample-data.csv` and refreshing.

Do not use the expected output table above as a screenshot or claim that a browser screenshot was captured if it was not. The sample figures are illustrative, not official park statistics.
