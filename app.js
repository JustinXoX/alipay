const colors = [
  ["#1B82D1", "Primary Blue"],
  ["#765BFF", "AI Violet"],
  ["#4C4CFF", "Tech Indigo"],
  ["#01E5E5", "Clean Cyan"],
  ["#F81404", "Alert Red"],
  ["#F0B000", "Reward Amber"],
  ["#D7A139", "Medal Gold"],
  ["#03C567", "Eco Green"],
  ["#333333", "Ink"],
  ["#777777", "Muted"],
  ["#FFFFFF", "White", "light"],
  ["#DDDDDD", "Line", "light"],
  ["#F2F2F2", "Soft", "light"],
];

const screens = [
  {
    title: "01 AlipayHK Home Entry",
    className: "home-screen",
    content: `
      ${topbar("AlipayHK", "Good afternoon, Justin", "J")}
      <div class="screen-stack">
        <div class="phone-card gradient-card">
          <p class="card-title">Pay anywhere in Hong Kong</p>
          <p class="card-subtitle">Fast payment, transport, rewards and sustainable actions in one Super App.</p>
          <div class="spacer-12"></div>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-green"><span class="icon icon-pay"></span>Pay</button>
            <button class="btn btn-secondary" style="color:#fff;background:rgba(255,255,255,.18)"><span class="icon icon-scan"></span>Scan</button>
          </div>
        </div>
        <div class="app-grid">
          ${appTile("icon-pay", "Pay / Scan")}
          ${appTile("icon-transfer", "Transfer")}
          ${appTile("icon-transport", "Transport")}
          ${appTile("icon-coupon", "Coupons")}
          ${appTile("icon-bill", "Bills")}
          ${appTile("icon-reward", "Rewards")}
        </div>
        ${aiEngine("GreenRoute AI layer", "Detects nearby refill opportunity from location, purchase timing and reward inventory.", [
          ["300m", "Refill signal"],
          ["4 min", "Walk time"],
          ["20 pts", "Reward"],
        ])}
        <div class="phone-card green-card mission-card">
          <span class="chip chip-cyan">New in AlipayHK</span>
          <h3>AI GreenRoute</h3>
          <div class="mission-callout">
            <p>今日低碳任務：附近 300m 有補水站，帶水樽可獲 20 Green Points</p>
          </div>
          <button class="btn btn-primary" style="background:#fff;color:var(--blue)">Start Green Mission</button>
        </div>
        <div class="phone-card">
          <p class="card-title">Your daily essentials</p>
          <p class="card-subtitle">The green feature sits naturally inside the existing AlipayHK home flow.</p>
        </div>
      </div>
    `,
  },
  {
    title: "02 AI GreenRoute Dashboard",
    content: `
      ${topbar("AI GreenRoute", "Hi Justin, your green impact today", "J")}
      <div class="screen-stack">
        ${aiEngine("Personal green agent", "AI predicts the most realistic action you can complete before your next purchase.", [
          ["92%", "Mission fit"],
          ["3:20 PM", "Best timing"],
          ["Mong Kok", "Context"],
        ])}
        <div class="metric-grid">
          ${metric("0.8kg", "Today CO2 Saved")}
          ${metric("320", "Green Points")}
          ${metric("2 / 3", "Mission Progress")}
          ${metric("5 days", "Green Streak")}
        </div>
        <div class="quick-grid">
          ${quick("icon-map", "Find Water Refill Station")}
          ${quick("icon-leaf", "Low-carbon Merchant")}
          ${quick("icon-reward", "Green Rewards")}
        </div>
        <div class="phone-card ai-suggestion">
          <span class="chip chip-ai"><span class="icon icon-ai"></span>AI Suggestion</span>
          <p>你平時下午會在旺角買飲品。附近有一個免費加水機，步行 4 分鐘即可到達。建議你帶水樽完成今日補水任務。</p>
          <div class="decision-tags">
            <span>Habit matched</span>
            <span>Low effort</span>
            <span>Reward live</span>
          </div>
          <button class="btn btn-primary">View Route</button>
        </div>
        <div class="phone-card">
          <p class="card-title">Today forecast</p>
          <p class="card-subtitle">AI predicts 67% chance you can complete all green missions before 7 PM.</p>
          <div class="spacer-12"></div>
          <div class="progress-track"><span style="width:67%"></span></div>
        </div>
      </div>
    `,
  },
  {
    title: "03 Nearby Water Refill Station Map",
    className: "full-map-screen",
    content: `
      <div class="map-canvas">
        <span class="district-line" style="left:42px;top:160px;"></span>
        <span class="district-line" style="right:-60px;top:410px;transform:rotate(28deg)"></span>
        <span class="pin pin-blue" style="left:88px;top:282px"></span>
        <span class="pin pin-blue" style="left:214px;top:356px"></span>
        <span class="pin pin-green" style="left:286px;top:242px"></span>
        <span class="pin pin-green" style="left:148px;top:480px"></span>
        <span class="pin pin-yellow" style="left:292px;top:504px"></span>
      </div>
      <div class="map-header">
        <div class="map-search"><span class="icon icon-map"></span><span>Mong Kok refill stations and eco merchants</span></div>
        <div class="map-legend">
          ${legend("var(--blue)", "Water Refill")}
          ${legend("var(--green)", "Eco Merchant")}
          ${legend("var(--amber)", "Reward")}
        </div>
      </div>
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>
        <span class="chip chip-neo">AI nearest useful stop</span>
        <div class="sheet-row">
          <div>
            <p class="card-title">Mong Kok Community Water Station</p>
            <p class="card-subtitle">280m away · 4 mins walk</p>
          </div>
          <span class="status-pill status-good">Available</span>
        </div>
        <div class="sheet-stats">
          ${sheetStat("Free", "Refill type")}
          ${sheetStat("+20", "Green Points")}
          ${sheetStat("4 mins", "Walking")}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button class="btn btn-secondary">Navigate</button>
          <button class="btn btn-primary">Start Refill Mission</button>
        </div>
      </div>
    `,
  },
  {
    title: "04 AI Route Recommendation",
    content: `
      ${topbar("AI Green Route", "Choose the lowest-carbon way today", "AI")}
      <div class="screen-stack">
        ${aiEngine("Route decision engine", "Based on your location, time and past habits, walking is the best low-carbon option today.", [
          ["0.4kg", "Best saving"],
          ["8 min", "Still practical"],
          ["+30", "Highest points"],
        ])}
        ${routeOption("Option A", "Walk", "8 mins", "CO2 saved: 0.4kg", "+30", true)}
        ${routeOption("Option B", "Public Transport", "5 mins", "CO2 saved: 0.2kg", "+15", false)}
        ${routeOption("Option C", "Taxi", "3 mins", "CO2 saved: 0kg", "No points", false)}
        <div class="phone-card">
          <p class="card-title">Route science</p>
          <p class="card-subtitle">AI compares walking distance, transport mode, weather, habit history and reward availability.</p>
        </div>
        <button class="btn btn-primary">Choose Walking Route</button>
      </div>
    `,
  },
  {
    title: "05 Green Mission Page",
    content: `
      ${topbar("Today's Green Missions", "2 / 3 missions completed", "J")}
      <div class="screen-stack">
        <div class="mission-orbit">
          <span>AI plan</span>
          <strong>Complete 1 more mission to keep a 5-day streak</strong>
        </div>
        ${missionItem("icon-map", "Refill your bottle", "Find a nearby refill station", "+20 Green Points", "In progress", "blue")}
        ${missionItem("icon-pay", "Pay at an eco-friendly merchant", "Use AlipayHK at a low-carbon merchant", "+30 Green Points", "Not started", "gold")}
        ${missionItem("icon-route", "Choose a green route", "Walk or take public transport", "+15 Green Points", "Completed", "green")}
        <div class="phone-card">
          <div class="sheet-row">
            <p class="card-title">Mission Progress</p>
            <strong>2 / 3</strong>
          </div>
          <div class="spacer-12"></div>
          <div class="progress-track"><span style="width:67%"></span></div>
          <p class="card-subtitle">Complete all missions today to unlock a streak bonus.</p>
        </div>
        <button class="btn btn-primary">Complete All Missions</button>
      </div>
    `,
  },
  {
    title: "06 Low-carbon Merchant",
    content: `
      ${topbar("Low-carbon Merchant", "Use AlipayHK where green rewards are available", "J")}
      <div class="screen-stack">
        <div class="phone-card green-card merchant-hero">
          <span class="chip chip-cyan">Nearby offers</span>
          <h3 style="margin:10px 0 0;font-size:25px;line-height:35px;">Pay green, earn more</h3>
          <p class="card-subtitle">AI ranks merchants by distance, reusable-cup support, low-waste policy and reward value.</p>
        </div>
        <div class="merchant-grid">
          ${merchant("GC", "Green Cafe HK", "Reusable cup discount · 120m", "+50")}
          ${merchant("RS", "Refill Store Mong Kok", "Package-free grocery · 260m", "+35")}
          ${merchant("TE", "Tea Earth", "Bring-your-own-cup reward · 310m", "+30")}
          ${merchant("HB", "Healthy Bowl", "Low-waste lunch set · 420m", "+25")}
        </div>
        <div class="phone-card ai-suggestion">
          <span class="chip chip-ai">AI Merchant Match</span>
          <p>You often buy coffee after 3 PM. Green Cafe HK is the closest merchant with both reusable cup discount and Green Points today.</p>
          <button class="btn btn-primary">View Merchant Route</button>
        </div>
      </div>
    `,
  },
  {
    title: "07 Payment Success + AI Carbon Receipt",
    content: `
      <div class="receipt-header">
        <div class="success-mark"></div>
        <p class="card-title">Payment Successful</p>
        <p class="card-subtitle">Green Cafe HK</p>
        <p class="amount">HK$32.00</p>
      </div>
      <div class="spacer-16"></div>
      <div class="phone-card">
        <span class="chip chip-ai"><span class="icon icon-receipt"></span>AI Carbon Receipt</span>
        <div class="carbon-score">
          <strong>A</strong>
          <span>Low-carbon payment score</span>
        </div>
        <div class="receipt-list">
          ${receiptRow("Used reusable cup", "Yes")}
          ${receiptRow("Walked to merchant", "Yes")}
          ${receiptRow("CO2 saved", "0.6kg")}
          ${receiptRow("Green Points earned", "+50")}
        </div>
      </div>
      <div class="spacer-12"></div>
      <div class="phone-card ai-suggestion">
        <span class="chip chip-ai">AI next action</span>
        <p>Great choice! If you continue using a reusable cup 3 times this week, you can unlock the Silver Green Badge.</p>
      </div>
      <div class="spacer-12"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button class="btn btn-primary">View My Impact</button>
        <button class="btn btn-secondary">Share Achievement</button>
      </div>
    `,
  },
  {
    title: "08 Green Impact Profile",
    content: `
      ${topbar("My Green Impact", "Long-term progress and AI insights", "J")}
      <div class="screen-stack">
        ${aiEngine("Impact intelligence", "AI turns payment and route behavior into measurable lifestyle progress.", [
          ["8", "Bottles avoided"],
          ["36", "Actions"],
          ["HK$50", "Donation"],
        ])}
        <div class="metric-grid">
          ${metric("12.8kg", "Total CO2 Saved")}
          ${metric("18", "Plastic Bottles Avoided")}
          ${metric("1,250", "Green Points Earned")}
          ${metric("36", "Missions Completed")}
        </div>
        <div class="phone-card">
          <p class="card-title">Weekly Impact Chart</p>
          <div class="impact-chart">
            ${bar("Mon", 38)}
            ${bar("Tue", 58)}
            ${bar("Wed", 46)}
            ${bar("Thu", 92)}
            ${bar("Fri", 72)}
            ${bar("Sat", 84)}
            ${bar("Sun", 64)}
          </div>
        </div>
        <div class="phone-card">
          <p class="card-title">Badge Section</p>
          <div class="spacer-12"></div>
          <div class="badge-grid">
            <div class="badge">Bronze Green User</div>
            <div class="badge">Silver Green User</div>
            <div class="badge">Water Refill Hero</div>
            <div class="badge">Low-carbon Shopper</div>
          </div>
        </div>
        <div class="phone-card ai-suggestion">
          <span class="chip chip-ai">AI Insight</span>
          <p>Your strongest green habit is using refill stations. You avoided 8 plastic bottles this month.</p>
        </div>
      </div>
    `,
  },
  {
    title: "09 Green Rewards / Donation",
    content: `
      ${topbar("Use Your Green Points", "Rewards and community impact", "J")}
      <div class="screen-stack">
        ${aiEngine("Best use of points", "AI estimates where your points create the most personal value or community impact today.", [
          ["300 pts", "Best coupon"],
          ["200 pts", "Best donation"],
          ["High", "Impact fit"],
        ])}
        <div class="tab-shell" role="tablist">
          <button class="tab-button active" data-tab="rewards">Rewards</button>
          <button class="tab-button" data-tab="donate">Donate</button>
        </div>
        <div class="reward-list" data-reward-list>
          ${rewardItem("HK$5 eco merchant coupon", "Valid at selected low-carbon merchants", "300 pts", "Redeem")}
          ${rewardItem("Reusable cup discount", "Save HK$3 when you bring your own cup", "180 pts", "Redeem")}
          ${rewardItem("Public transport reward", "Extra points for MTR or bus trips", "250 pts", "Redeem")}
          ${rewardItem("Green cafe offer", "Upgrade to oat milk with lower impact", "220 pts", "Redeem")}
        </div>
        <div class="phone-card ai-suggestion">
          <span class="chip chip-ai">AI value suggestion</span>
          <p>Donation gives the strongest estimated community impact today because Mong Kok refill usage is above average this week.</p>
        </div>
      </div>
    `,
  },
  {
    title: "10 Why AI Recommends This",
    content: `
      ${topbar("Why AI recommends this?", "Transparent AI decision factors", "AI")}
      <div class="screen-stack">
        ${aiEngine("Explainable AI", "This mission is recommended because it is nearby, easy to complete and aligned with your normal purchase behavior.", [
          ["92%", "Confidence"],
          ["Low", "Effort"],
          ["High", "Reward fit"],
        ])}
        <div class="reason-list">
          ${reason("Your current location")}
          ${reason("Nearby refill stations")}
          ${reason("Your past purchase habits")}
          ${reason("Walking distance")}
          ${reason("Mission completion history")}
          ${reason("Available merchant rewards")}
        </div>
        <div class="phone-card">
          <div class="confidence-ring">
            <div>
              <strong>92%</strong>
              <span>Confidence Score<br />match</span>
            </div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button class="btn btn-primary">Accept Recommendation</button>
          <button class="btn btn-secondary">Show another mission</button>
        </div>
      </div>
    `,
  },
  {
    title: "11 Research & Validation",
    content: `
      ${topbar("Research & Validation", "Proposal evidence for judges", "R")}
      <div class="screen-stack">
        <div class="research-method">
          <div class="method-card">
            <h3>Method 1: User Interview</h3>
            <p>訪問 5-10 位香港年輕用戶，了解他們對環保、支付 App 和獎勵機制的看法。</p>
          </div>
          <div class="method-card">
            <h3>Method 2: Survey</h3>
            <p>調查用戶是否願意因 Green Points 改變消費選擇。</p>
          </div>
          <div class="method-card">
            <h3>Method 3: Usability Testing</h3>
            <p>測試用戶是否能在 30 秒內找到 AI GreenRoute、開始任務、找到加水機並理解 Carbon Receipt。</p>
          </div>
        </div>
        <div class="phone-card">
          <p class="card-title">Success Metrics</p>
          <div class="spacer-12"></div>
          <div class="success-grid">
            ${successMetric("80%", "understand within 30 sec")}
            ${successMetric("70%", "willing to complete mission")}
            ${successMetric("75%", "find Carbon Receipt useful")}
            ${successMetric("60%", "would use refill map")}
          </div>
        </div>
        <div class="phone-card ai-suggestion">
          <span class="chip chip-ai">Scientific framing</span>
          <p>The concept can be validated by comprehension, task completion, willingness to act and perceived usefulness.</p>
        </div>
      </div>
    `,
  },
];

function topbar(title, subtitle, initials) {
  return `
    <div class="topbar">
      <div class="topbar-title">
        <span>${subtitle}</span>
        <h2>${title}</h2>
      </div>
      <div class="avatar">${initials}</div>
    </div>
  `;
}

function appTile(iconName, label) {
  return `<div class="app-tile"><span class="icon ${iconName}"></span><span>${label}</span></div>`;
}

function metric(value, label) {
  return `<div class="metric-card"><strong>${value}</strong><span>${label}</span></div>`;
}

function quick(iconName, label) {
  return `<div class="quick-action"><span class="icon ${iconName}"></span><span>${label}</span></div>`;
}

function aiEngine(title, desc, signals) {
  return `
    <div class="ai-engine-card">
      <div class="ai-engine-head">
        <span class="chip chip-neo"><span class="icon icon-ai"></span>AI Agent Live</span>
        <span class="ai-pulse">Model v2.4</span>
      </div>
      <h3>${title}</h3>
      <p>${desc}</p>
      <div class="signal-grid">
        ${signals.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("")}
      </div>
    </div>
  `;
}

function legend(color, label) {
  return `<span class="legend-pill"><span class="legend-dot" style="background:${color}"></span>${label}</span>`;
}

function sheetStat(value, label) {
  return `<div class="sheet-stat"><strong>${value}</strong><span>${label}</span></div>`;
}

function routeOption(option, mode, time, co2, points, recommended) {
  return `
    <div class="route-option ${recommended ? "recommended" : ""}">
      <div>
        <span class="chip ${recommended ? "chip-ai" : "chip-blue"}">${recommended ? "Recommended by AI" : option}</span>
        <h3>${mode}</h3>
        <p>${time} · ${co2}</p>
      </div>
      <div class="route-points">
        <strong>${points}</strong>
        <span>${points === "No points" ? "No reward" : "Green Points"}</span>
      </div>
    </div>
  `;
}

function missionItem(iconName, title, desc, reward, status, tone) {
  const statusClass = status === "Completed" ? "status-good" : "status-warn";
  return `
    <div class="mission-item">
      <div class="mission-icon ${tone}"><span class="icon ${iconName}"></span></div>
      <div>
        <h3>${title}</h3>
        <p>${desc}</p>
        <p><strong>${reward}</strong></p>
      </div>
      <span class="status-pill ${statusClass}">${status}</span>
    </div>
  `;
}

function merchant(initials, name, desc, points) {
  return `
    <div class="merchant-card">
      <div class="merchant-logo">${initials}</div>
      <div>
        <h3>${name}</h3>
        <p>${desc}</p>
      </div>
      <span class="points-tag">${points}</span>
    </div>
  `;
}

function receiptRow(label, value) {
  return `<div class="receipt-row"><span>${label}</span><strong>${value}</strong></div>`;
}

function bar(label, height) {
  return `<div class="bar-col"><div class="bar" style="height:${height}px"></div><span>${label}</span></div>`;
}

function rewardItem(title, desc, points, action) {
  return `
    <div class="reward-item">
      <div>
        <h3>${title}</h3>
        <p>${desc}</p>
        <span class="points-tag">${points}</span>
      </div>
      <button class="btn btn-secondary">${action}</button>
    </div>
  `;
}

function reason(text) {
  return `<div class="reason-item"><span class="check-dot"></span>${text}</div>`;
}

function successMetric(value, label) {
  return `<div class="success-metric"><strong>${value}</strong><span>${label}</span></div>`;
}

function renderSwatches() {
  const target = document.querySelector("#brand-swatches");
  target.innerHTML = colors
    .map(
      ([hex, label, tone]) =>
        `<div class="swatch ${tone || ""}" style="background:${hex}">${label}<br />${hex}</div>`,
    )
    .join("");
}

function renderScreens() {
  const target = document.querySelector("#screens");
  target.innerHTML = screens
    .map(
      (screen) => `
        <article>
          <div class="phone-frame">
            <div class="phone-screen ${screen.className || ""}">
              <div class="screen-content">${screen.content}</div>
            </div>
          </div>
          <p class="type-13" style="text-align:center;margin:12px 0 0;font-weight:800;">${screen.title}</p>
        </article>
      `,
    )
    .join("");
}

function bindRewardTabs() {
  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.closest(".screen-stack");
      panel.querySelectorAll("[data-tab]").forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");

      const list = panel.querySelector("[data-reward-list]");
      if (button.dataset.tab === "donate") {
        list.innerHTML = [
          rewardItem("Support local tree planting", "Grow more urban shade in dense districts", "200 pts", "Donate"),
          rewardItem("Ocean plastic reduction", "Fund plastic collection near Hong Kong waters", "250 pts", "Donate"),
          rewardItem("Community water refill project", "Help support one community refill station in Hong Kong.", "200 pts", "Donate"),
          rewardItem("Environmental education NGO", "Sponsor school workshops on low-carbon habits", "180 pts", "Donate"),
        ].join("");
      } else {
        list.innerHTML = [
          rewardItem("HK$5 eco merchant coupon", "Valid at selected low-carbon merchants", "300 pts", "Redeem"),
          rewardItem("Reusable cup discount", "Save HK$3 when you bring your own cup", "180 pts", "Redeem"),
          rewardItem("Public transport reward", "Extra points for MTR or bus trips", "250 pts", "Redeem"),
          rewardItem("Green cafe offer", "Upgrade to oat milk with lower impact", "220 pts", "Redeem"),
        ].join("");
      }
    });
  });
}

renderSwatches();
renderScreens();
bindRewardTabs();
