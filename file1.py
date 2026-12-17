## Summary
Adds a repeatable, browser-local data refresh to the dashboard. Uploading saves the CSV in `localStorage`, and **Refresh data** re-reads it, rebuilds the dashboard and updates the source, status and timestamp.

## Refresh implementation (`script.js`)
```js
function refreshData(){
  try{
    const savedCsv=localStorage.getItem("bbpRefreshCsv");
    if(savedCsv){
      loadCSV(parseCSV(savedCsv));   // resets to a clean base, then redraws
      const filename=localStorage.getItem("bbpRefreshFilename")||"uploaded CSV";
      setRefreshInfo("Success","Saved CSV: "+filename,new Date());
      showToast("Refresh successful: saved CSV reloaded.");
    }else{
      data=structuredClone(sample);
      render();
      setRefreshInfo("Success","Built-in sample data (simulated)",new Date());
      showToast("Sample dashboard data refreshed.");
    }
  }catch(err){
    setRefreshInfo("Failed","Could not refresh saved data",new Date(),true);
    showToast("Refresh failed: "+err.message);
  }
}
$("refreshBtn").addEventListener("click",refreshData);
```

## Output (`node tests/refresh.test.js`)
```
Built-in data: reach=25,400 engagement=4,290 campaigns=7 feedback=5 source="Built-in sample data (simulated)"
Combined CSV : reach=100 engagement=0 campaigns=1 feedback=1 source="Saved CSV: combined.csv"
Refresh run 1: reach=25,400 engagement=4,290 campaigns=7 feedback=5 source="Saved CSV: sample-data.csv"
Refresh run 2: reach=25,400 engagement=4,290 campaigns=7 feedback=5 source="Saved CSV: sample-data.csv"
PASS: refresh is repeatable and no rows carry over between files
```

## How to rerun
1. Automated: `node tests/refresh.test.js` (Node 18+, no packages).
2. Manual: open `index.html` with VS Code Live Server (internet needed for Chart.js).
3. Click **Upload data** and choose `sample-data.csv`.
4. Click **Refresh data** twice. Expect **Success**, an updated timestamp, reach 25,400 and engagement 4,290.
5. Reload the page. The saved CSV is restored.

## Fixes
- Campaigns and feedback from an earlier upload no longer carry into the next one.
- A CSV with no metric column is rejected instead of showing zeros.
- Blocked browser storage now shows a **Failed** status on refresh and page load.

## Limitations
The data is illustrative and stored per browser. This is not a live connection to park or social media systems.
