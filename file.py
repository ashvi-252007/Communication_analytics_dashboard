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
