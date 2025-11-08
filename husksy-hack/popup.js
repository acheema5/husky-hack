// Comprehensive Credit Card Database
const CREDIT_CARD_DATABASE = [
  // Sound Credit Union Cards (Prominently Featured)
  {
    id: 'sound-cashback',
    name: 'Sound Cashback Visa',
    issuer: 'Sound Credit Union',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.015 },
    popular: true,
    logo: 'SCU'
  },
  {
    id: 'sound-platinum',
    name: 'Sound Platinum Visa',
    issuer: 'Sound Credit Union',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.01, travel: 0.02 },
    popular: true,
    logo: 'SCU'
  },
  {
    id: 'sound-rewards',
    name: 'Sound Rewards Visa',
    issuer: 'Sound Credit Union',
    rewardType: 'points',
    annualFee: 0,
    rewards: { default: 0.01 },
    popular: true,
    logo: 'SCU'
  },
  
  // Chase Cards
  {
    id: 'chase-sapphire-preferred',
      name: 'Chase Sapphire Preferred',
    issuer: 'Chase',
    rewardType: 'points',
    annualFee: 95,
    rewards: { dining: 0.02, travel: 0.02, default: 0.01 },
    popular: true,
    logo: 'Chase'
  },
  {
    id: 'chase-sapphire-reserve',
    name: 'Chase Sapphire Reserve',
    issuer: 'Chase',
    rewardType: 'points',
    annualFee: 550,
    rewards: { dining: 0.03, travel: 0.03, default: 0.01 },
    popular: true,
    logo: 'Chase'
  },
  {
    id: 'chase-freedom-flex',
    name: 'Chase Freedom Flex',
    issuer: 'Chase',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { rotating: 0.05, dining: 0.03, drugstores: 0.03, default: 0.01 },
    popular: true,
    logo: 'Chase'
  },
  {
    id: 'chase-freedom-unlimited',
    name: 'Chase Freedom Unlimited',
    issuer: 'Chase',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { dining: 0.03, drugstores: 0.03, default: 0.015 },
    popular: true,
    logo: 'Chase'
  },
  {
    id: 'chase-freedom',
    name: 'Chase Freedom',
    issuer: 'Chase',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { rotating: 0.05, default: 0.01 },
    popular: true,
    logo: 'Chase'
  },
  {
    id: 'chase-ink-cash',
    name: 'Chase Ink Business Cash',
    issuer: 'Chase',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { office: 0.05, internet: 0.05, gas: 0.02, default: 0.01 },
    popular: false,
    logo: 'Chase'
  },
  {
    id: 'chase-ink-unlimited',
    name: 'Chase Ink Business Unlimited',
    issuer: 'Chase',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.015 },
    popular: false,
    logo: 'Chase'
  },
  {
    id: 'chase-ink-preferred',
    name: 'Chase Ink Business Preferred',
    issuer: 'Chase',
    rewardType: 'points',
    annualFee: 95,
    rewards: { travel: 0.03, shipping: 0.03, internet: 0.03, default: 0.01 },
    popular: false,
    logo: 'Chase'
  },
  {
    id: 'chase-amazon',
    name: 'Amazon Prime Rewards Visa',
    issuer: 'Chase',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { amazon: 0.05, restaurants: 0.02, gas: 0.02, default: 0.01 },
    popular: true,
    logo: 'Chase'
  },
  {
    id: 'chase-marriott',
    name: 'Chase Marriott Bonvoy Boundless',
    issuer: 'Chase',
    rewardType: 'points',
    annualFee: 95,
    rewards: { marriott: 0.06, default: 0.02 },
    popular: false,
    logo: 'Chase'
  },
  
  // American Express Cards
  {
    id: 'amex-gold',
    name: 'Amex Gold Card',
    issuer: 'Amex',
    rewardType: 'points',
    annualFee: 250,
    rewards: { dining: 0.04, groceries: 0.04, default: 0.01 },
    popular: true,
    logo: 'Amex'
  },
  {
    id: 'amex-platinum',
    name: 'Amex Platinum',
    issuer: 'Amex',
    rewardType: 'points',
    annualFee: 695,
    rewards: { travel: 0.05, default: 0.01 },
    popular: true,
    logo: 'Amex'
  },
  {
    id: 'amex-blue-cash',
    name: 'Amex Blue Cash Everyday',
    issuer: 'Amex',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { groceries: 0.03, gas: 0.03, online: 0.03, default: 0.01 },
    popular: true,
    logo: 'Amex'
  },
  {
    id: 'amex-blue-cash-preferred',
    name: 'Amex Blue Cash Preferred',
    issuer: 'Amex',
    rewardType: 'cashback',
    annualFee: 95,
    rewards: { groceries: 0.06, streaming: 0.06, transit: 0.03, gas: 0.03, default: 0.01 },
    popular: true,
    logo: 'Amex'
  },
  {
    id: 'amex-green',
    name: 'Amex Green Card',
    issuer: 'Amex',
    rewardType: 'points',
    annualFee: 150,
    rewards: { travel: 0.03, transit: 0.03, dining: 0.03, default: 0.01 },
    popular: false,
    logo: 'Amex'
  },
  {
    id: 'amex-everyday',
    name: 'Amex Everyday',
    issuer: 'Amex',
    rewardType: 'points',
    annualFee: 0,
    rewards: { groceries: 0.02, default: 0.01 },
    popular: false,
    logo: 'Amex'
  },
  {
    id: 'amex-business-gold',
    name: 'Amex Business Gold',
    issuer: 'Amex',
    rewardType: 'points',
    annualFee: 295,
    rewards: { default: 0.04 },
    popular: false,
    logo: 'Amex'
  },
  {
    id: 'amex-delta-gold',
    name: 'Delta SkyMiles Gold',
    issuer: 'Amex',
    rewardType: 'points',
    annualFee: 99,
    rewards: { delta: 0.02, restaurants: 0.02, groceries: 0.02, default: 0.01 },
    popular: false,
    logo: 'Amex'
  },
  
  // Discover Cards
  {
    id: 'discover-it',
      name: 'Discover it',
    issuer: 'Discover',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { rotating: 0.05, default: 0.01 },
    popular: true,
    logo: 'Discover'
  },
  {
    id: 'discover-it-cashback',
    name: 'Discover it Cash Back',
    issuer: 'Discover',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { rotating: 0.05, default: 0.01 },
    popular: true,
    logo: 'Discover'
  },
  {
    id: 'discover-it-chrome',
    name: 'Discover it Chrome',
    issuer: 'Discover',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { gas: 0.02, restaurants: 0.02, default: 0.01 },
    popular: false,
    logo: 'Discover'
  },
  {
    id: 'discover-miles',
    name: 'Discover it Miles',
    issuer: 'Discover',
    rewardType: 'points',
    annualFee: 0,
    rewards: { default: 0.015 },
    popular: false,
    logo: 'Discover'
  },
  
  // Citi Cards
  {
    id: 'citi-double-cash',
      name: 'Citi Double Cash',
    issuer: 'Citi',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.02 },
    popular: true,
    logo: 'Citi'
  },
  {
    id: 'citi-custom-cash',
    name: 'Citi Custom Cash',
    issuer: 'Citi',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { top: 0.05, default: 0.01 },
    popular: true,
    logo: 'Citi'
  },
  {
    id: 'citi-premier',
    name: 'Citi Premier',
    issuer: 'Citi',
    rewardType: 'points',
    annualFee: 95,
    rewards: { restaurants: 0.03, gas: 0.03, travel: 0.03, default: 0.01 },
    popular: false,
    logo: 'Citi'
  },
  {
    id: 'citi-rewards',
    name: 'Citi Rewards+',
    issuer: 'Citi',
    rewardType: 'points',
    annualFee: 0,
    rewards: { groceries: 0.02, gas: 0.02, default: 0.01 },
    popular: false,
    logo: 'Citi'
  },
  {
    id: 'citi-costco',
    name: 'Citi Costco Anywhere',
    issuer: 'Citi',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { costco: 0.02, gas: 0.04, restaurants: 0.03, travel: 0.03, default: 0.01 },
    popular: true,
    logo: 'Citi'
  },
  
  // Capital One Cards
  {
    id: 'capital-one-venture',
    name: 'Capital One Venture',
    issuer: 'Capital One',
    rewardType: 'points',
    annualFee: 95,
    rewards: { default: 0.02 },
    popular: true,
    logo: 'Capital One'
  },
  {
    id: 'capital-one-venture-x',
    name: 'Capital One Venture X',
    issuer: 'Capital One',
    rewardType: 'points',
    annualFee: 395,
    rewards: { travel: 0.05, default: 0.02 },
    popular: true,
    logo: 'Capital One'
  },
  {
    id: 'capital-one-quicksilver',
    name: 'Capital One Quicksilver',
    issuer: 'Capital One',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.015 },
    popular: true,
    logo: 'Capital One'
  },
  {
    id: 'capital-one-savor',
    name: 'Capital One Savor',
    issuer: 'Capital One',
    rewardType: 'cashback',
    annualFee: 95,
    rewards: { dining: 0.04, entertainment: 0.04, groceries: 0.03, default: 0.01 },
    popular: true,
    logo: 'Capital One'
  },
  {
    id: 'capital-one-savor-one',
    name: 'Capital One SavorOne',
    issuer: 'Capital One',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { dining: 0.03, groceries: 0.03, entertainment: 0.03, default: 0.01 },
    popular: true,
    logo: 'Capital One'
  },
  {
    id: 'capital-one-ventureone',
    name: 'Capital One VentureOne',
    issuer: 'Capital One',
    rewardType: 'points',
    annualFee: 0,
    rewards: { default: 0.0125 },
    popular: false,
    logo: 'Capital One'
  },
  {
    id: 'capital-one-spark-cash',
    name: 'Capital One Spark Cash',
    issuer: 'Capital One',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.02 },
    popular: false,
    logo: 'Capital One'
  },
  
  // Bank of America Cards
  {
    id: 'boa-cash-rewards',
    name: 'Bank of America Cash Rewards',
    issuer: 'Bank of America',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { choice: 0.03, groceries: 0.02, wholesale: 0.02, default: 0.01 },
    popular: true,
    logo: 'BoA'
  },
  {
    id: 'boa-unlimited-cash',
    name: 'Bank of America Unlimited Cash',
    issuer: 'Bank of America',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.015 },
    popular: false,
    logo: 'BoA'
  },
  {
    id: 'boa-travel-rewards',
    name: 'Bank of America Travel Rewards',
    issuer: 'Bank of America',
    rewardType: 'points',
    annualFee: 0,
    rewards: { default: 0.015 },
    popular: false,
    logo: 'BoA'
  },
  {
    id: 'boa-premium-rewards',
    name: 'Bank of America Premium Rewards',
    issuer: 'Bank of America',
    rewardType: 'points',
    annualFee: 95,
    rewards: { travel: 0.02, dining: 0.02, default: 0.015 },
    popular: false,
    logo: 'BoA'
  },
  
  // Wells Fargo Cards
  {
    id: 'wells-fargo-active-cash',
    name: 'Wells Fargo Active Cash',
    issuer: 'Wells Fargo',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.02 },
    popular: true,
    logo: 'Wells Fargo'
  },
  {
    id: 'wells-fargo-autograph',
    name: 'Wells Fargo Autograph',
    issuer: 'Wells Fargo',
    rewardType: 'points',
    annualFee: 0,
    rewards: { restaurants: 0.03, travel: 0.03, gas: 0.03, transit: 0.03, default: 0.01 },
    popular: true,
    logo: 'Wells Fargo'
  },
  {
    id: 'wells-fargo-cash-wise',
    name: 'Wells Fargo Cash Wise',
    issuer: 'Wells Fargo',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.015 },
    popular: false,
    logo: 'Wells Fargo'
  },
  {
    id: 'wells-fargo-platinum',
    name: 'Wells Fargo Platinum',
    issuer: 'Wells Fargo',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0 },
    popular: false,
    logo: 'Wells Fargo'
  },
  
  // Additional Popular Cards
  {
    id: 'us-bank-cash-plus',
    name: 'U.S. Bank Cash+',
    issuer: 'U.S. Bank',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { choice: 0.05, default: 0.01 },
    popular: true,
    logo: 'U.S. Bank'
  },
  {
    id: 'us-bank-altitude-go',
    name: 'U.S. Bank Altitude Go',
    issuer: 'U.S. Bank',
    rewardType: 'points',
    annualFee: 0,
    rewards: { dining: 0.04, groceries: 0.02, gas: 0.02, streaming: 0.02, default: 0.01 },
    popular: true,
    logo: 'U.S. Bank'
  },
  {
    id: 'apple-card',
    name: 'Apple Card',
    issuer: 'Goldman Sachs',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { apple: 0.03, default: 0.01 },
    popular: true,
    logo: 'Apple'
  },
  {
    id: 'paypal-cashback',
    name: 'PayPal Cashback Mastercard',
    issuer: 'Synchrony',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { paypal: 0.03, default: 0.02 },
    popular: true,
    logo: 'PayPal'
  },
  {
    id: 'alliant-cashback',
    name: 'Alliant Cashback Visa',
    issuer: 'Alliant Credit Union',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.025 },
    popular: true,
    logo: 'Alliant'
  },
  {
    id: 'fidelity-rewards',
    name: 'Fidelity Rewards Visa',
    issuer: 'Elan Financial',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { default: 0.02 },
    popular: true,
    logo: 'Fidelity'
  },
  {
    id: 'target-redcard',
    name: 'Target RedCard',
    issuer: 'TD Bank',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { target: 0.05, default: 0.01 },
    popular: true,
    logo: 'Target'
  },
  {
    id: 'costco-visa',
    name: 'Costco Anywhere Visa',
    issuer: 'Citi',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { costco: 0.02, gas: 0.04, restaurants: 0.03, travel: 0.03, default: 0.01 },
    popular: true,
    logo: 'Costco'
  },
  {
    id: 'amazon-store-card',
    name: 'Amazon Store Card',
    issuer: 'Synchrony',
    rewardType: 'cashback',
    annualFee: 0,
    rewards: { amazon: 0.05, default: 0.01 },
    popular: true,
    logo: 'Amazon'
  }
];
  
  // Load cards from storage
  function loadCards() {
    chrome.storage.local.get(['userCards'], (result) => {
      const cards = result.userCards || [];
      displayCards(cards);
    renderCardDatabase(cards);
    });
  }
  
  // Display user's cards
  function displayCards(cards) {
    const cardList = document.getElementById('cardList');
    
    if (cards.length === 0) {
    cardList.innerHTML = '<p style="color: #5f6368; font-size: 13px;">No cards added yet. Browse cards to add them!</p>';
      return;
    }
    
  cardList.innerHTML = cards.map((card, index) => `
    <div class="card-item" data-card-index="${index}">
      <div class="card-item-content">
          <div class="card-name">${card.name}</div>
        <div class="card-rewards">Best for: ${getRewardSummary(card.rewards)}</div>
      </div>
      <button class="card-remove-btn" data-card-name="${card.name}">Remove</button>
      </div>
    `).join('');
  
  // Add event listeners to remove buttons
  cardList.querySelectorAll('.card-remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const cardName = e.target.dataset.cardName;
      removeCard(cardName);
    });
  });
}

// Remove a card from user's collection
function removeCard(cardName) {
  chrome.storage.local.get(['userCards'], (result) => {
    const cards = result.userCards || [];
    const updatedCards = cards.filter(card => card.name !== cardName);
    
    chrome.storage.local.set({ userCards: updatedCards }, () => {
      loadCards();
      // Also refresh the database view if it's open
      const browseView = document.getElementById('browseView');
      if (browseView && browseView.style.display !== 'none') {
        renderCardDatabase(updatedCards);
      }
    });
  });
}

// Get reward summary text
function getRewardSummary(rewards) {
  const categories = Object.keys(rewards).filter(k => k !== 'default');
  if (categories.length === 0) {
    return `${(rewards.default * 100).toFixed(1)}% on everything`;
  }
  return categories.slice(0, 3).join(', ') + (categories.length > 3 ? '...' : '');
}

// Render card database with filters
function renderCardDatabase(userCards = []) {
  const searchInput = document.getElementById('searchInput');
  const issuerFilter = document.getElementById('issuerFilter');
  const rewardTypeFilter = document.getElementById('rewardTypeFilter');
  const sortFilter = document.getElementById('sortFilter');
  
  if (!searchInput || !issuerFilter || !rewardTypeFilter || !sortFilter) {
    return; // Elements not ready yet
  }
  
  const searchTerm = searchInput.value.toLowerCase();
  const issuerValue = issuerFilter.value;
  const rewardTypeValue = rewardTypeFilter.value;
  const sortValue = sortFilter.value;
  
  let filtered = CREDIT_CARD_DATABASE.filter(card => {
    // Search filter
    if (searchTerm && !card.name.toLowerCase().includes(searchTerm) && 
        !card.issuer.toLowerCase().includes(searchTerm)) {
      return false;
    }
    
    // Issuer filter
    if (issuerValue && card.issuer !== issuerValue) {
      return false;
    }
    
    // Reward type filter
    if (rewardTypeValue && card.rewardType !== rewardTypeValue) {
      return false;
    }
    
    return true;
  });
  
  // Sort
  filtered.sort((a, b) => {
    switch(sortValue) {
      case 'popular':
        if (a.popular !== b.popular) return b.popular - a.popular;
        return a.name.localeCompare(b.name);
      case 'cashback':
        const aMax = Math.max(...Object.values(a.rewards));
        const bMax = Math.max(...Object.values(b.rewards));
        return bMax - aMax;
      case 'no-fee':
        if (a.annualFee !== b.annualFee) return a.annualFee - b.annualFee;
        return a.name.localeCompare(b.name);
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });
  
  const databaseContainer = document.getElementById('cardDatabase');
  if (!databaseContainer) return;
  
  if (filtered.length === 0) {
    databaseContainer.innerHTML = '<div class="no-results">No cards found. Try adjusting your filters.</div>';
    return;
  }
  
  databaseContainer.innerHTML = filtered.map(card => {
    const isAdded = userCards.some(uc => uc.name === card.name);
    const rewardText = formatRewards(card.rewards);
    
    return `
      <div class="database-card ${isAdded ? 'added' : ''}">
        <div class="card-logo">${card.logo}</div>
        <div class="card-info">
          <div class="card-title">${card.name}</div>
          <div class="card-issuer">${card.issuer}</div>
          <div class="card-rewards-info">${rewardText}</div>
          ${card.annualFee > 0 ? `<div class="card-annual-fee">$${card.annualFee} annual fee</div>` : '<div class="card-annual-fee" style="color: #0f9d58;">No annual fee</div>'}
        </div>
        <button class="card-add-btn ${isAdded ? 'added' : ''}" 
                data-card-id="${card.id}" 
                ${isAdded ? 'disabled' : ''}>
          ${isAdded ? '✓ Added' : 'Add'}
        </button>
      </div>
    `;
  }).join('');
  
  // Add event listeners to Add buttons
  databaseContainer.querySelectorAll('.card-add-btn:not(:disabled)').forEach(btn => {
    btn.addEventListener('click', () => {
      const cardId = btn.dataset.cardId;
      addCardFromDatabase(cardId);
    });
  });
}

// Format rewards for display
function formatRewards(rewards) {
  const categories = Object.keys(rewards).filter(k => k !== 'default');
  if (categories.length === 0) {
    return `${(rewards.default * 100).toFixed(1)}% on everything`;
  }
  
  const parts = categories.slice(0, 2).map(cat => {
    const rate = rewards[cat];
    return `${(rate * 100).toFixed(0)}% ${cat}`;
  });
  
  const defaultRate = rewards.default || 0;
  if (defaultRate > 0) {
    parts.push(`${(defaultRate * 100).toFixed(1)}% other`);
  }
  
  return parts.join(' • ');
}

// Add card from database
function addCardFromDatabase(cardId) {
  const card = CREDIT_CARD_DATABASE.find(c => c.id === cardId);
  if (!card) return;
      
      chrome.storage.local.get(['userCards'], (result) => {
        const cards = result.userCards || [];
        
        // Check if already added
        if (cards.some(c => c.name === card.name)) {
          return;
        }
        
    // Add card (only include necessary fields)
    const cardToAdd = {
      name: card.name,
      rewards: card.rewards
    };
    
    cards.push(cardToAdd);
        chrome.storage.local.set({ userCards: cards }, () => {
          loadCards();
      // Show brief feedback
      const btn = document.querySelector(`[data-card-id="${cardId}"]`);
      if (btn) {
        btn.textContent = '✓ Added';
        btn.disabled = true;
        btn.classList.add('added');
        btn.closest('.database-card').classList.add('added');
      }
    });
  });
}

// Setup event listeners (popup loads synchronously)
function setupEventListeners() {
  // Tab switching
  const myCardsTab = document.getElementById('myCardsTab');
  const browseTab = document.getElementById('browseTab');
  
  if (myCardsTab && browseTab) {
    myCardsTab.addEventListener('click', () => {
      myCardsTab.classList.add('active');
      browseTab.classList.remove('active');
      document.getElementById('myCardsView').style.display = 'block';
      document.getElementById('browseView').style.display = 'none';
    });
    
    browseTab.addEventListener('click', () => {
      browseTab.classList.add('active');
      myCardsTab.classList.remove('active');
      document.getElementById('myCardsView').style.display = 'none';
      document.getElementById('browseView').style.display = 'block';
      chrome.storage.local.get(['userCards'], (result) => {
        renderCardDatabase(result.userCards || []);
      });
    });
  }
  
  // Search and filter event listeners
  const searchInput = document.getElementById('searchInput');
  const issuerFilter = document.getElementById('issuerFilter');
  const rewardTypeFilter = document.getElementById('rewardTypeFilter');
  const sortFilter = document.getElementById('sortFilter');
  
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      chrome.storage.local.get(['userCards'], (result) => {
        renderCardDatabase(result.userCards || []);
      });
    });
  }
  
  if (issuerFilter) {
    issuerFilter.addEventListener('change', () => {
      chrome.storage.local.get(['userCards'], (result) => {
        renderCardDatabase(result.userCards || []);
      });
    });
  }
  
  if (rewardTypeFilter) {
    rewardTypeFilter.addEventListener('change', () => {
    chrome.storage.local.get(['userCards'], (result) => {
        renderCardDatabase(result.userCards || []);
      });
    });
  }
  
  if (sortFilter) {
    sortFilter.addEventListener('change', () => {
      chrome.storage.local.get(['userCards'], (result) => {
        renderCardDatabase(result.userCards || []);
      });
    });
  }
}

// Setup listeners when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupEventListeners);
} else {
  setupEventListeners();
}

  // Check if we're on a product page
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    const url = tabs[0].url;
    
    if (url.includes('amazon.com') || url.includes('target.com') || 
        url.includes('walmart.com') || url.includes('bestbuy.com') ||
        url.includes('thenorthface.com') || url.includes('delta.com/completepurchase')) {
      // We're on a shopping site - show optimization
      document.getElementById('setupView').style.display = 'none';
      document.getElementById('optimizeView').style.display = 'block';
      analyzeCurrentPage(url);
    }
  });
  
// Analyze the current page
function analyzeCurrentPage(url) {
  chrome.storage.local.get(['userCards', 'soundCUPoints'], (result) => {
      const cards = result.userCards || [];
      
      if (cards.length === 0) {
        document.getElementById('results').innerHTML = `
          <div style="padding: 20px; text-align: center;">
            <p>Add your credit cards first to see optimization!</p>
            <button onclick="location.reload()" class="add-card-btn">Add Cards</button>
          </div>
        `;
        return;
      }
      
      // Determine merchant and category
      let merchant = 'Unknown';
      let category = 'default';
      let cashbackPortal = null;
      
      if (url.includes('amazon.com')) {
        merchant = 'Amazon';
        category = 'default';
      cashbackPortal = { name: 'Rakuten', rate: 0.01 };
      } else if (url.includes('target.com')) {
        merchant = 'Target';
        category = 'default';
        cashbackPortal = { name: 'Rakuten', rate: 0.01 };
      } else if (url.includes('bestbuy.com')) {
        merchant = 'Best Buy';
        category = 'default';
      cashbackPortal = { name: 'Rakuten', rate: 0.02 };
    } else if (url.includes('walmart.com')) {
      merchant = 'Walmart';
      category = 'default';
      cashbackPortal = { name: 'Rakuten', rate: 0.01 };
    } else if (url.includes('thenorthface.com')) {
      merchant = 'The North Face';
      category = 'default';
      cashbackPortal = null;
    } else if (url.includes('delta.com/completepurchase')) {
      merchant = 'Delta Flight';
      category = 'travel';
      cashbackPortal = null;
      
      // Special Delta recommendation - show 2-step process
      document.getElementById('results').innerHTML = `
        <div class="optimize-section">
          <div style="text-align: center; margin-bottom: 15px;">
            <div style="font-size: 14px; color: #5f6368; margin-bottom: 4px;">${merchant} Booking</div>
            <div style="font-size: 18px; color: #5f6368;">Maximize Your Rewards</div>
          </div>
          
          <div style="background: linear-gradient(135deg, #0f9d58 0%, #34a853 100%); color: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; text-align: center;">
            <div style="font-size: 12px; font-weight: 600; margin-bottom: 8px; opacity: 0.95;">⭐ Recommended Strategy</div>
            <div style="font-size: 18px; font-weight: 600; margin-top: 8px;">Earn 300 Points</div>
          </div>
          
          <div style="margin-bottom: 12px;">
            <div style="background: #e8f0fe; border-left: 4px solid #1a73e8; padding: 15px; border-radius: 8px; margin-bottom: 12px;">
              <div style="display: flex; align-items: center; margin-bottom: 8px;">
                <div style="width: 28px; height: 28px; background: #1a73e8; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 13px; color: white; margin-right: 12px; flex-shrink: 0;">1</div>
                <div style="flex: 1;">
                  <div style="font-weight: 600; font-size: 14px; color: #202124; margin-bottom: 4px;">Book through Amex Travel</div>
                  <div style="font-size: 12px; color: #5f6368;">Get exclusive benefits and better rewards</div>
                </div>
              </div>
              <a href="https://www.americanexpress.com/en-us/travel/flights/" target="_blank" style="display: inline-block; margin-top: 8px; padding: 8px 16px; background: #1a73e8; color: white; text-decoration: none; border-radius: 6px; font-size: 13px; font-weight: 500;">
                Book on Amex Travel →
              </a>
            </div>
            
            <div style="background: #e8f5e9; border-left: 4px solid #0f9d58; padding: 15px; border-radius: 8px;">
              <div style="display: flex; align-items: center;">
                <div style="width: 28px; height: 28px; background: #0f9d58; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 13px; color: white; margin-right: 12px; flex-shrink: 0;">2</div>
                <div style="flex: 1;">
                  <div style="font-weight: 600; font-size: 14px; color: #202124; margin-bottom: 4px;">Use Amex Gold Card</div>
                  <div style="font-size: 12px; color: #5f6368;">Earn 300 Membership Rewards® points</div>
                </div>
              </div>
            </div>
          </div>
          
          <div style="margin-top: 15px; padding: 10px; background: white; border-radius: 6px; font-size: 12px; color: #5f6368;">
            💡 <strong>Long-term savings:</strong> By following this strategy, you'll end up saving $200 in travel in the long run!
          </div>
        </div>
      `;
      return;
    }
    
    // Calculate cashback/points for all cards and rank them
    // Using $110 for The North Face, $100 as default for others
    const purchaseAmount = url.includes('thenorthface.com') ? 110.00 : 100;
    const cashbackRate = cashbackPortal ? cashbackPortal.rate : 0;
    
    const cardRankings = cards.map(card => {
      // Special handling for Sound Credit Union cards on The North Face
      const isSoundCU = card.name.toLowerCase().includes('sound');
      const isNorthFace = url.includes('thenorthface.com');
      
      let cardCashback = 0;
      let points = 0;
      let displayValue = 0;
      let rewardType = 'cashback';
      
      if (isSoundCU && isNorthFace) {
        // Sound Credit Union gets 200 points for The North Face purchase
        points = 200;
        // Convert points to dollar value for ranking (200 points = $2.00)
        displayValue = 2.00;
        rewardType = 'points';
      } else {
        // Regular cashback calculation
        const rate = card.rewards[category] || card.rewards['default'];
        cardCashback = purchaseAmount * rate;
        const portalCashback = purchaseAmount * cashbackRate;
        displayValue = cardCashback + portalCashback;
        rewardType = 'cashback';
      }
      
      return {
        name: card.name,
        rate: card.rewards[category] || card.rewards['default'],
        cardCashback: cardCashback,
        portalCashback: purchaseAmount * cashbackRate,
        totalCashback: displayValue,
        points: points,
        rewardType: rewardType,
        displayValue: displayValue
      };
    });
    
    // Sort by display value (highest first) - this will rank 200 points ($2.00) above $1.10
    cardRankings.sort((a, b) => b.displayValue - a.displayValue);
    
    const bestCard = cardRankings[0];
    
    // Build ranked card list HTML
    const rankedCardsHTML = cardRankings.map((card, index) => {
      const isBest = index === 0;
      const rank = index + 1;
      
      // Determine what to display based on reward type
      const rewardText = card.rewardType === 'points' 
        ? `${card.points} points` 
        : `${(card.rate * 100).toFixed(1)}% cashback`;
      
      const earnedText = card.rewardType === 'points'
        ? `${card.points} points`
        : `$${card.totalCashback.toFixed(2)}`;
      
      const earnedLabel = card.rewardType === 'points' ? 'points' : 'earned';
      
      return `
        <div style="display: flex; align-items: center; padding: 10px; margin-bottom: 8px; background: ${isBest ? '#e8f5e9' : '#f8f9fa'}; border-radius: 6px; border: 2px solid ${isBest ? '#0f9d58' : 'transparent'};">
          <div style="width: 28px; height: 28px; background: ${isBest ? '#0f9d58' : '#dadce0'}; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 13px; color: ${isBest ? 'white' : '#5f6368'}; margin-right: 12px; flex-shrink: 0;">
            ${rank}
          </div>
          <div style="flex: 1; min-width: 0;">
            <div style="font-weight: 600; font-size: 14px; color: #202124; margin-bottom: 2px;">${card.name}</div>
            <div style="font-size: 12px; color: #5f6368;">${rewardText}</div>
          </div>
          <div style="text-align: right; margin-left: 12px;">
            <div style="font-size: 16px; font-weight: 600; color: #0f9d58;">${earnedText}</div>
            <div style="font-size: 10px; color: #5f6368; text-transform: uppercase; letter-spacing: 0.5px;">${earnedLabel}</div>
          </div>
        </div>
      `;
    }).join('');
      
      // Display results
      document.getElementById('results').innerHTML = `
        <div class="optimize-section">
        <div style="text-align: center; margin-bottom: 15px;">
          <div style="font-size: 14px; color: #5f6368; margin-bottom: 4px;">${merchant} Purchase</div>
          <div style="font-size: 24px; font-weight: bold; color: #202124;">$${purchaseAmount.toFixed(2)}</div>
          </div>
          
        <div style="background: linear-gradient(135deg, #0f9d58 0%, #34a853 100%); color: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; text-align: center;">
          <div style="font-size: 12px; font-weight: 600; margin-bottom: 8px; opacity: 0.95;">⭐ Best Choice</div>
          <div style="font-size: 16px; font-weight: 600; margin-bottom: 6px;">${bestCard.name}</div>
          <div style="font-size: 20px; font-weight: bold;">
            ${bestCard.rewardType === 'points' 
              ? `${bestCard.points} points earned` 
              : `Cashback earned: $${bestCard.totalCashback.toFixed(2)}`}
          </div>
            </div>
            
        <div style="margin-bottom: 12px;">
          <div style="font-size: 13px; font-weight: 600; color: #5f6368; margin-bottom: 10px;">All Cards Ranked:</div>
          ${rankedCardsHTML}
          </div>
          
          ${bestCard.rewardType === 'points' && bestCard.name.toLowerCase().includes('sound') ? `
        <div style="margin-top: 15px; padding: 10px; background: white; border-radius: 6px; font-size: 12px; color: #5f6368;">
          💳 <strong>You currently have ${(result.soundCUPoints || 800).toLocaleString()} points</strong> on your Sound Credit Union card. Using it for this purchase will add ${bestCard.points} more points!
        </div>
        ` : `
        <div style="margin-top: 15px; padding: 10px; background: white; border-radius: 6px; font-size: 12px; color: #5f6368;">
          💡 <strong>Pro tip:</strong> Using ${bestCard.name} earns you ${bestCard.rewardType === 'points' 
            ? `${bestCard.points} points` 
            : `$${bestCard.totalCashback.toFixed(2)} in cashback`} on this purchase!
        </div>
        `}
        </div>
      `;
    });
  }
  
  // Initialize
  loadCards();
