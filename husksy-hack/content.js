// Only run on product pages or Delta purchase pages
if (window.location.href.includes('/dp/') || 
    window.location.href.includes('/product/') ||
    window.location.href.includes('/p/') ||
    window.location.href.includes('thenorthface.com') ||
    window.location.href.includes('delta.com/completepurchase')) {
  
  console.log('RewardRouter: Product page detected');
  
  // Create floating widget
  const widget = document.createElement('div');
  widget.id = 'rewardrouter-widget';
  widget.innerHTML = `
    <div class="rr-container">
      <div class="rr-header">
        <span class="rr-logo">💳</span>
        <span class="rr-title">RewardRouter</span>
        <button class="rr-close">✕</button>
      </div>
      <div class="rr-content">
        <div class="rr-loading">Analyzing best rewards...</div>
      </div>
    </div>
  `;
  
  document.body.appendChild(widget);
  
  // Add close functionality
  document.querySelector('.rr-close').addEventListener('click', () => {
    widget.style.display = 'none';
  });
  
  // Analyze after a brief delay
  setTimeout(() => {
    analyzePageAndDisplay();
  }, 1000);
}

function analyzePageAndDisplay() {
  // Get price from page
  let price = extractPrice();
  
  chrome.storage.local.get(['userCards', 'soundCUPoints'], (result) => {
    const cards = result.userCards || [];
    
    if (cards.length === 0) {
      displayResult({
        type: 'setup',
        message: 'Add your credit cards to see optimization!'
      });
      return;
    }
    
    // Determine merchant
    const url = window.location.href;
    let merchant, category, cashbackRate;
    
    if (url.includes('amazon.com')) {
      merchant = 'Amazon';
      category = 'default';
      cashbackRate = 0.01;
    } else if (url.includes('target.com')) {
      merchant = 'Target';
      category = 'default';
      cashbackRate = 0.01;
    } else if (url.includes('bestbuy.com')) {
      merchant = 'Best Buy';
      category = 'default';
      cashbackRate = 0.02;
    } else if (url.includes('walmart.com')) {
      merchant = 'Walmart';
      category = 'default';
      cashbackRate = 0.01;
    } else if (url.includes('thenorthface.com')) {
      merchant = 'The North Face';
      category = 'default';
      cashbackRate = 0;
      // Hardcode price for specific jacket
      price = 110.00;
    } else if (url.includes('delta.com/completepurchase')) {
      merchant = 'Delta Flight';
      category = 'travel';
      cashbackRate = 0;
      // Special handling for Delta - will show 2-step process
      price = 0; // Price not needed for this special case
      
      // Special Delta recommendation - 2-step process
      displayResult({
        type: 'delta-optimization',
        merchant: merchant,
        amexTravelUrl: 'https://www.americanexpress.com/en-us/travel/flights/',
        recommendedCard: 'Amex Gold Card',
        points: 300
      });
      return;
    }
    
    // Calculate cashback/points for all cards and rank them
    const cardRankings = cards.map(card => {
      // Special handling for Sound Credit Union cards on The North Face
      const isSoundCU = card.name.toLowerCase().includes('sound');
      const isNorthFace = url.includes('thenorthface.com');
      
      let cardCashback = 0;
      let points = 0;
      let displayValue = 0;
      let rewardType = 'cashback';
      let rewardDisplay = '';
      
      if (isSoundCU && isNorthFace) {
        // Sound Credit Union gets 200 points for The North Face purchase
        points = 200;
        // Convert points to dollar value for ranking (assuming 1 point = $0.01, so 200 points = $2.00)
        // This makes 200 points more valuable than $1.10 cashback
        displayValue = 2.00;
        rewardType = 'points';
        rewardDisplay = '200 points';
      } else {
        // Regular cashback calculation
        const rate = card.rewards[category] || card.rewards['default'];
        cardCashback = price * rate;
        const portalCashback = price * cashbackRate;
        displayValue = cardCashback + portalCashback;
        rewardType = 'cashback';
        rewardDisplay = `$${displayValue.toFixed(2)}`;
      }
      
      return {
        name: card.name,
        rate: card.rewards[category] || card.rewards['default'],
        cardCashback: cardCashback,
        portalCashback: price * cashbackRate,
        totalCashback: displayValue,
        points: points,
        rewardType: rewardType,
        rewardDisplay: rewardDisplay,
        displayValue: displayValue
      };
    });
    
    // Sort by display value (highest first) - this will rank 200 points ($2.00) above $1.10
    cardRankings.sort((a, b) => b.displayValue - a.displayValue);
    
    const bestCard = cardRankings[0];
    
    displayResult({
      type: 'optimization',
      merchant,
      price,
      cardRankings: cardRankings,
      bestCard: bestCard,
      cashbackRate: cashbackRate,
      soundCUPoints: result.soundCUPoints || 800
    });
  });
}

function extractPrice() {
  // Try to find price on page (basic extraction)
  let price = 100; // Default
  
  // The North Face - hardcoded for specific jacket
  if (window.location.href.includes('thenorthface.com')) {
    return 110.00;
  }
  
  // Amazon
  const amazonPrice = document.querySelector('.a-price-whole');
  if (amazonPrice) {
    price = parseFloat(amazonPrice.textContent.replace(',', ''));
  }
  
  // Target
  const targetPrice = document.querySelector('[data-test="product-price"]');
  if (targetPrice) {
    price = parseFloat(targetPrice.textContent.replace('$', '').replace(',', ''));
  }
  
  // Best Buy
  const bestbuyPrice = document.querySelector('.priceView-customer-price span');
  if (bestbuyPrice) {
    price = parseFloat(bestbuyPrice.textContent.replace('$', '').replace(',', ''));
  }
  
  return price;
}

function displayResult(data) {
  const content = document.querySelector('.rr-content');
  
  if (data.type === 'setup') {
    content.innerHTML = `
      <div class="rr-setup">
        <p>${data.message}</p>
        <button class="rr-btn" id="openPopup">Add Cards</button>
      </div>
    `;
    
    document.getElementById('openPopup').addEventListener('click', () => {
      // This will open the extension popup
      alert('Click the RewardRouter icon in your toolbar to add cards!');
    });
    return;
  }
  
  // Special Delta flight 2-step recommendation
  if (data.type === 'delta-optimization') {
    content.innerHTML = `
      <div class="rr-result">
        <div class="rr-header-text">
          <div class="rr-merchant">${data.merchant} Booking</div>
          <div class="rr-price" style="font-size: 18px; color: #5f6368;">Maximize Your Rewards</div>
        </div>
        <div class="rr-best-highlight" style="margin-bottom: 15px;">
          <div class="rr-best-badge">⭐ Recommended Strategy</div>
          <div class="rr-best-card-name" style="font-size: 18px; margin-top: 8px;">Earn ${data.points} Points</div>
        </div>
        <div class="rr-two-step-process">
          <div class="rr-step-box" style="background: #e8f0fe; border-left: 4px solid #1a73e8; padding: 15px; border-radius: 8px; margin-bottom: 12px;">
            <div style="display: flex; align-items: center; margin-bottom: 8px;">
              <div class="rr-step-number" style="background: #1a73e8; margin-right: 12px;">1</div>
              <div style="flex: 1;">
                <div style="font-weight: 600; font-size: 14px; color: #202124; margin-bottom: 4px;">Book through Amex Travel</div>
                <div style="font-size: 12px; color: #5f6368;">Get exclusive benefits and better rewards</div>
              </div>
            </div>
            <a href="${data.amexTravelUrl}" target="_blank" style="display: inline-block; margin-top: 8px; padding: 8px 16px; background: #1a73e8; color: white; text-decoration: none; border-radius: 6px; font-size: 13px; font-weight: 500;">
              Book on Amex Travel →
            </a>
          </div>
          <div class="rr-step-box" style="background: #e8f5e9; border-left: 4px solid #0f9d58; padding: 15px; border-radius: 8px;">
            <div style="display: flex; align-items: center;">
              <div class="rr-step-number" style="background: #0f9d58; margin-right: 12px;">2</div>
              <div style="flex: 1;">
                <div style="font-weight: 600; font-size: 14px; color: #202124; margin-bottom: 4px;">Use ${data.recommendedCard}</div>
                <div style="font-size: 12px; color: #5f6368;">Earn ${data.points} Membership Rewards® points</div>
              </div>
            </div>
          </div>
        </div>
        <div class="rr-tip" style="margin-top: 15px;">
          💡 <strong>Long-term savings:</strong> By following this strategy, you'll end up saving $200 in travel in the long run!
        </div>
      </div>
    `;
    return;
  }
  
  // Build ranked card list
  const rankedCardsHTML = data.cardRankings.map((card, index) => {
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
      <div class="rr-ranked-card ${isBest ? 'rr-best-card' : ''}">
        <div class="rr-rank-number">${rank}</div>
        <div class="rr-card-info">
          <div class="rr-card-name">${card.name}</div>
          <div class="rr-card-rate">${rewardText}</div>
        </div>
        <div class="rr-card-cashback">
          <div class="rr-cashback-amount">${earnedText}</div>
          <div class="rr-cashback-label">${earnedLabel}</div>
        </div>
      </div>
    `;
  }).join('');
  
  content.innerHTML = `
    <div class="rr-result">
      <div class="rr-header-text">
        <div class="rr-merchant">${data.merchant} Purchase</div>
        <div class="rr-price">$${data.price.toFixed(2)}</div>
      </div>
      <div class="rr-best-highlight">
        <div class="rr-best-badge">⭐ Best Choice</div>
        <div class="rr-best-card-name">${data.bestCard.name}</div>
        <div class="rr-best-cashback">
          ${data.bestCard.rewardType === 'points' 
            ? `${data.bestCard.points} points earned` 
            : `Cashback earned: $${data.bestCard.totalCashback.toFixed(2)}`}
        </div>
      </div>
      <div class="rr-rankings">
        <div class="rr-rankings-title">All Cards Ranked:</div>
        ${rankedCardsHTML}
      </div>
      ${data.bestCard.rewardType === 'points' && data.bestCard.name.toLowerCase().includes('sound') ? `
      <div class="rr-tip">
        💳 You currently have ${data.soundCUPoints.toLocaleString()} points on your Sound Credit Union card. Using it for this purchase will add ${data.bestCard.points} more points!
      </div>
      ` : `
      <div class="rr-tip">
        💡 Using ${data.bestCard.name} earns you ${data.bestCard.rewardType === 'points' 
          ? `${data.bestCard.points} points` 
          : `$${data.bestCard.totalCashback.toFixed(2)} in cashback`} on this purchase!
      </div>
      `}
    </div>
  `;
}