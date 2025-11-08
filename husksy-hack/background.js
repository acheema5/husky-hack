// Listen for installation
chrome.runtime.onInstalled.addListener(() => {
    console.log('RewardRouter installed!');
    
    // Set default data
    chrome.storage.local.get(['userCards', 'soundCUPoints'], (result) => {
      if (!result.userCards) {
        chrome.storage.local.set({ 
          userCards: [],
          totalSavings: 0 
        });
      }
      // Initialize Sound Credit Union points balance if not set
      if (result.soundCUPoints === undefined) {
        chrome.storage.local.set({ soundCUPoints: 800 });
      }
    });
  });
  
  // Listen for messages from content script
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'trackSavings') {
      chrome.storage.local.get(['totalSavings'], (result) => {
        const newTotal = (result.totalSavings || 0) + request.amount;
        chrome.storage.local.set({ totalSavings: newTotal });
        sendResponse({ success: true, total: newTotal });
      });
      return true; // Keep channel open for async response
    }
  });