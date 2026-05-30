// --- Audit Presets by Niche ---
const AUDIT_PRESETS = {
    restaurant: {
        score: 65,
        speed: "4.8s",
        speedStatus: "bad",
        responsive: "Responsive (Pass)",
        responsiveStatus: "good",
        ssl: "HTTPS Secure",
        sslStatus: "good",
        cta: "Missing",
        ctaStatus: "bad",
        findings: [
            { type: "bad", text: "Site takes 4.8 seconds to load on mobile connections. Modern users bounce after 3 seconds." },
            { type: "bad", text: "No direct Call-To-Action (CTA) booking button visible on initial load. Restricts customer conversions." },
            { type: "good", text: "CSS layout adapts correctly to mobile screens." },
            { type: "good", text: "Valid SSL certificate verified. Data transmission is encrypted." }
        ],
        pitches: {
            email: {
                subject: "Improving mobile conversions for Chicago Pizza House",
                body: `Hi Michael,

I recently ran a speed and optimization audit on chicagopizzahouse.com and wanted to share a couple of key findings that might be affecting your online orders.

Your website adapts nicely to mobile screens, but I noticed two critical bottlenecks:
1. Load Speed: The homepage takes 4.8 seconds to load on standard mobile networks (ideal is under 2.0s). Research shows that a 2-second delay can double your bounce rate.
2. Missing Call-To-Action: There is no direct "Book Table" or "Order Now" button visible above the fold on mobile screens, forcing users to scroll.

At A1 Tech Solution, we build high-performance, custom web systems that load under 1.5s. More importantly, we integrate AI calling agents that automate table bookings and take phone orders directly into your POS, running 24/7.

Would you be open to a brief 5-minute call next Tuesday to see a visual demo of how this could work for Chicago Pizza House?

Best regards,

[Your Name]
A1 Tech Solution Team`
            },
            linkedin: {
                subject: "LinkedIn Message Connection",
                body: `Hi Michael, I checked out chicagopizzahouse.com. The menu looks incredible, but I noticed the mobile page takes about 4.8s to load, which might cause hungry visitors to click away. We build lightweight, high-speed Next.js frontends and voice bots that automate restaurant reservations. Are you open to a quick demo sometime this week?`
            }
        }
    },
    medical: {
        score: 45,
        speed: "6.2s",
        speedStatus: "bad",
        responsive: "Not Responsive (Fail)",
        responsiveStatus: "bad",
        ssl: "HTTPS Secure",
        sslStatus: "good",
        cta: "Present",
        ctaStatus: "good",
        findings: [
            { type: "bad", text: "Website homepage takes 6.2 seconds to load. Heavy unoptimized images detected." },
            { type: "bad", text: "Lacks CSS viewport scaling. Mobile users must pinch-to-zoom to read clinical hours." },
            { type: "good", text: "Contact button is clearly visible in the header." },
            { type: "good", text: "Valid SSL certificate verified. Protects client metadata." }
        ],
        pitches: {
            email: {
                subject: "Mobile usability and page speed audit for your clinic",
                body: `Hi Michael,

I hope you're having a great week. I ran a quick mobile compatibility test on your clinic's website, chicagopizzahouse.com, and noticed some usability roadblocks that could be turning away prospective patients.

While it's great that your phone number is clearly visible on the page, the site is facing two key issues:
1. No Mobile Optimization: The website layout does not scale for mobile viewports. Visitors have to pinch and zoom to read service listings and clinical hours.
2. Load Latency: The site takes 6.2s to load on mobile connections, mainly due to unoptimized assets.

A1 Tech Solution builds fully responsive web systems and custom HIPAA-friendly intake pipelines. We also deploy AI phone receptionists that handle dental scheduling, FAQs, and database logs automatically so your staff doesn't get bogged down on calls.

Are you available for a quick chat next week to review these mobile fixes?

Best regards,

[Your Name]
A1 Tech Solution`
            },
            linkedin: {
                subject: "LinkedIn Connection Request",
                body: `Hi Michael, noticed that chicagopizzahouse.com takes 6.2s to load and isn't fully responsive on mobile screens, which affects search rankings. We build fast, mobile-responsive portals for clinics and integrate AI booking systems to automate patient intake. Would you be open to checking out a quick 3-minute video demo?`
            }
        }
    },
    "home-services": {
        score: 55,
        speed: "3.2s",
        speedStatus: "warn",
        responsive: "Responsive (Pass)",
        responsiveStatus: "good",
        ssl: "Not Secured (HTTP)",
        sslStatus: "bad",
        cta: "Missing",
        ctaStatus: "bad",
        findings: [
            { type: "bad", text: "Lacks SSL certificate. Browsers display 'Not Secure' warnings to customers." },
            { type: "bad", text: "No direct click-to-call phone button above the fold on mobile screens." },
            { type: "warn", text: "Mobile load speed is 3.2 seconds. Slightly above recommendation." },
            { type: "good", text: "Responsive viewport settings configured correctly." }
        ],
        pitches: {
            email: {
                subject: "Critical security warning and lead capture check: chicagopizzahouse.com",
                body: `Hi Michael,

I recently audited chicagopizzahouse.com and noticed a critical security warning that might be deterring customers from contacting your business.

Your website has a mobile-responsive layout, but there is one major issue:
- Lacks SSL Encryption: The site is running on standard HTTP, meaning browsers display a bold "Not Secure" warning in the address bar. This can trigger security alerts that scare away high-intent leads looking for local services.
- Speed and CTAs: The site takes 3.2s to load, and it's missing a quick click-to-call button in the hero section for instant quotes.

A1 Tech Solution builds secure, lightning-fast sites. We also create n8n webhook automations that sync incoming quotes directly to CRMs, notify your field technicians via SMS, and trigger outreach immediately.

Would you be open to securing your domain and scheduling a short demo of our automation pipelines?

Best regards,

[Your Name]
A1 Tech Solution`
            },
            linkedin: {
                subject: "LinkedIn Messaging Connection",
                body: `Hi Michael, noticed that chicagopizzahouse.com is loading without SSL encryption, showing 'Not Secure' warnings to visitors. We specialize in building secure, high-speed sites for service businesses and setting up automation workflows to capture leads instantly. Would you be open to a quick call to review a security fix?`
            }
        }
    }
};

// --- DOM Elements ---
const leadUrlInput = document.getElementById('lead-url');
const leadOwnerInput = document.getElementById('lead-owner');
const leadNicheSelect = document.getElementById('lead-niche');
const channelBtns = document.querySelectorAll('.channel-btn');
const btnAudit = document.getElementById('btn-audit');
const scraperLog = document.getElementById('scraper-log');

// Scorecard UI
const placeholderDash = document.getElementById('dashboard-placeholder');
const contentDash = document.getElementById('dashboard-content');
const gaugePercentage = document.getElementById('gauge-percentage');
const gaugeFillVal = document.getElementById('gauge-fill-val');
const metricSpeed = document.getElementById('metric-speed');
const metricResponsive = document.getElementById('metric-responsive');
const metricSsl = document.getElementById('metric-ssl');
const metricCta = document.getElementById('metric-cta');
const findingsList = document.querySelector('.findings-list');

// Pitch UI
const placeholderPitch = document.getElementById('pitch-placeholder');
const contentPitch = document.getElementById('pitch-content');
const metaRecipient = document.getElementById('meta-recipient');
const metaSubject = document.getElementById('meta-subject');
const emailMetaHeader = document.getElementById('email-meta');
const pitchText = document.getElementById('pitch-text');
const btnCopy = document.getElementById('btn-copy');

// --- Global State ---
let currentChannel = 'email';
let auditRunning = false;
let currentPresetData = null;

// --- Initialize App ---
function init() {
    btnAudit.addEventListener('click', runAuditSimulation);
    
    channelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            channelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentChannel = btn.dataset.channel;
            updatePitchOutput();
        });
    });
    
    btnCopy.addEventListener('click', copyPitchToClipboard);
}

// --- Run Audit Simulation ---
function runAuditSimulation() {
    if (auditRunning) return;
    
    const url = leadUrlInput.value.trim();
    const owner = leadOwnerInput.value.trim();
    
    if (!url) {
        alert("Please enter a prospect website URL.");
        return;
    }
    if (!owner) {
        alert("Please enter the name of the decision maker.");
        return;
    }
    
    auditRunning = true;
    btnAudit.disabled = true;
    btnAudit.innerHTML = `<span class="spinner"></span> Running Scraper...`;
    
    // Disable inputs
    leadUrlInput.disabled = true;
    leadOwnerInput.disabled = true;
    leadNicheSelect.disabled = true;
    
    // Hide results & show placeholders
    placeholderDash.classList.remove('hidden');
    contentDash.classList.add('hidden');
    placeholderPitch.classList.remove('hidden');
    contentPitch.classList.add('hidden');
    btnCopy.disabled = true;
    
    // Reset Log console
    scraperLog.innerHTML = '';
    
    // Fetch preset based on niche selection
    const niche = leadNicheSelect.value;
    const preset = AUDIT_PRESETS[niche];
    currentPresetData = preset;
    
    // Simulated Scraper logs
    const logs = [
        { text: `Launching headless Puppeteer worker...`, type: 'running', delay: 200 },
        { text: `Navigating to ${url}...`, type: 'running', delay: 600 },
        { text: `DOM parsed. Page Title: "Chicago Style Pizza & Local Italian Eatery"`, type: 'system', delay: 1100 },
        { text: `Analyzing resources... Loaded 42 CSS and JS scripts.`, type: 'system', delay: 1600 },
        { text: `Checking viewport metadata and CSS @media rules...`, type: 'system', delay: 2100 },
        { text: `Auditing SSL TLS handshake parameters via OpenSSL...`, type: 'system', delay: 2600 },
        { text: `Measuring mobile performance parameters via Lighthouse API...`, type: 'running', delay: 3100 },
        { text: `Scraping completed! Extracting findings...`, type: 'done', delay: 3800 }
    ];
    
    logs.forEach(log => {
        setTimeout(() => {
            addScraperLog(log.text, log.type);
            if (log.type === 'done') {
                displayAuditResults(url, owner, preset);
            }
        }, log.delay);
    });
}

// --- Display Audit Results ---
function displayAuditResults(url, owner, preset) {
    auditRunning = false;
    btnAudit.disabled = false;
    btnAudit.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Run Audited Scrape`;
    
    // Re-enable inputs
    leadUrlInput.disabled = false;
    leadOwnerInput.disabled = false;
    leadNicheSelect.disabled = false;
    
    // Show UI panels
    placeholderDash.classList.add('hidden');
    contentDash.classList.remove('hidden');
    placeholderPitch.classList.add('hidden');
    contentPitch.classList.remove('hidden');
    btnCopy.disabled = false;
    
    // Update Score Circle Gauge
    let currentScore = 0;
    const interval = setInterval(() => {
        if (currentScore < preset.score) {
            currentScore++;
            gaugePercentage.textContent = `${currentScore}%`;
            gaugeFillVal.setAttribute('stroke-dasharray', `${currentScore}, 100`);
            
            // Dynamic color shift depending on score
            if (currentScore < 50) {
                gaugeFillVal.style.stroke = "var(--color-red)";
            } else if (currentScore < 75) {
                gaugeFillVal.style.stroke = "var(--color-gold)";
            } else {
                gaugeFillVal.style.stroke = "var(--color-emerald)";
            }
        } else {
            clearInterval(interval);
        }
    }, 15);
    
    // Update Metrics
    metricSpeed.textContent = preset.speed;
    metricSpeed.className = `val ${preset.speedStatus}`;
    
    metricResponsive.textContent = preset.responsive;
    metricResponsive.className = `val ${preset.responsiveStatus}`;
    
    metricSsl.textContent = preset.ssl;
    metricSsl.className = `val ${preset.sslStatus}`;
    
    metricCta.textContent = preset.cta;
    metricCta.className = `val ${preset.ctaStatus}`;
    
    // Update findings list
    findingsList.innerHTML = '';
    preset.findings.forEach(finding => {
        const li = document.createElement('li');
        li.className = `finding ${finding.type}`;
        
        const iconSvg = finding.type === 'good' 
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="finding-icon"><polyline points="20 6 9 17 4 12"/></svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="finding-icon"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
            
        li.innerHTML = `
            ${iconSvg}
            <span class="finding-text">${finding.text}</span>
        `;
        findingsList.appendChild(li);
    });
    
    // Update generated pitch
    updatePitchOutput();
}

// --- Update Pitch Output Text ---
function updatePitchOutput() {
    if (!currentPresetData) return;
    
    const owner = leadOwnerInput.value.trim();
    const url = leadUrlInput.value.trim().replace(/^https?:\/\//i, '');
    
    // Get pitch text from preset data
    const pitch = currentPresetData.pitches[currentChannel];
    
    // Replace placeholders dynamically
    let formattedBody = pitch.body
        .replace(/\[Name\]/g, owner)
        .replace(/chicagopizzahouse\.com/g, url)
        .replace(/\[Your Name\]/g, "A1 Software Specialist");
        
    let formattedSubject = pitch.subject
        .replace(/chicagopizzahouse\.com/g, url);
        
    pitchText.value = formattedBody;
    
    // Update headers in email meta
    if (currentChannel === 'email') {
        emailMetaHeader.classList.remove('hidden');
        metaRecipient.textContent = `${owner} (${url})`;
        metaSubject.textContent = formattedSubject;
    } else {
        emailMetaHeader.classList.add('hidden'); // Hide subject line for LinkedIn messages
    }
}

// --- Copy Pitch Text ---
function copyPitchToClipboard() {
    pitchText.select();
    pitchText.setSelectionRange(0, 99999); // For mobile devices
    
    navigator.clipboard.writeText(pitchText.value).then(() => {
        const originalText = btnCopy.innerHTML;
        btnCopy.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;
        btnCopy.style.borderColor = "var(--color-emerald)";
        btnCopy.style.color = "var(--color-emerald)";
        
        setTimeout(() => {
            btnCopy.innerHTML = originalText;
            btnCopy.removeAttribute('style');
        }, 1500);
    });
}

// --- Scraper Console Output ---
function addScraperLog(text, type = 'system') {
    const entry = document.createElement('div');
    entry.className = `log-line ${type}`;
    
    const label = type === 'system' ? '[PUPPETEER]' : (type === 'done' ? '[COMPLETED]' : '[AUDIT]');
    entry.innerHTML = `<span class="log-label">${label}</span> ${text}`;
    
    scraperLog.appendChild(entry);
    scraperLog.scrollTop = scraperLog.scrollHeight;
}

// Run app
window.addEventListener('DOMContentLoaded', init);
