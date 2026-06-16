'use strict';

/* ══════════════════════════════════════════════════════════
   SERVICE CONFIGS — each service is fully independent
   ══════════════════════════════════════════════════════════ */
const SERVICES = {

  ocd: {
    slug:         'ocd',
    displayName:  'OCD',
    pathwayName:  'OCD Pathway',
    programFull:  'MantraCare OCD Care Program',
    certLabel:    'OCD Care Program',
    authorizedBy: 'MantraCare OCD Program',
    emoji:        '🧠',
    badgeText:    '🎉 OCD Pathway Complete',
    tagline:      'Every step forward is a step toward freedom.',
    quote: 'It takes immense courage to face your fears, challenge your thoughts, and choose healing — every single day. You showed up for yourself, and that is nothing short of extraordinary.',
    colors: {
      primary:   '#2A5298',
      secondary: '#41B8E4',
      dark:      '#1E2C6E',
      cardBg:    'linear-gradient(135deg, #1E2C6E 0%, #2A5298 60%, #41B8E4 100%)',
    }
  },

  therapy: {
    slug:         'therapy',
    displayName:  'Therapy',
    pathwayName:  'Therapy Pathway',
    programFull:  'MantraCare Therapeutic Growth Program',
    certLabel:    'Therapy Program',
    authorizedBy: 'MantraCare Therapy Program',
    emoji:        '💜',
    badgeText:    '🎉 Therapy Pathway Complete',
    tagline:      'Healing through every session.',
    quote: 'Healing is not linear, but every step you took, every session you showed up for, and every moment of vulnerability was an act of incredible strength. You are growing — and we are proud of you.',
    colors: {
      primary:   '#7B3FA0',
      secondary: '#C084FC',
      dark:      '#3B0764',
      cardBg:    'linear-gradient(135deg, #3B0764 0%, #7B3FA0 60%, #C084FC 100%)',
    }
  },

  lgbtq: {
    slug:         'lgbtq',
    displayName:  'LGBTQ+',
    pathwayName:  'LGBTQ+ Counselling Pathway',
    programFull:  'MantraCare LGBTQ+ Affirmative Care Program',
    certLabel:    'LGBTQ+ Counselling Program',
    authorizedBy: 'MantraCare LGBTQ+ Program',
    emoji:        '🏳️‍🌈',
    badgeText:    '🎉 LGBTQ+ Pathway Complete',
    tagline:      'You are seen. You are celebrated.',
    quote: 'Being authentically yourself in a world that asks you to hide is an act of radical courage. You chose to show up, explore, and embrace your truth. We see you. We celebrate you.',
    colors: {
      primary:   '#C026A0',
      secondary: '#0EA5E9',
      dark:      '#701860',
      cardBg:    'linear-gradient(135deg, #4C1D95 0%, #C026A0 50%, #0EA5E9 100%)',
    }
  },

  coach: {
    slug:         'coach',
    displayName:  'Executive Coaching',
    pathwayName:  'Executive Coaching Pathway',
    programFull:  'MantraCare Leadership Excellence Program',
    certLabel:    'Executive Coaching Program',
    authorizedBy: 'MantraCare Coaching Program',
    emoji:        '🏆',
    badgeText:    '🎉 Coaching Pathway Complete',
    tagline:      'Leading with purpose and excellence.',
    quote: 'Great leaders are not born — they are built through commitment, self-reflection, and the courage to evolve. You invested in yourself and your growth. That is true leadership.',
    colors: {
      primary:   '#374151',
      secondary: '#D4A017',
      dark:      '#111827',
      cardBg:    'linear-gradient(135deg, #111827 0%, #374151 60%, #D4A017 100%)',
    }
  }

};

/* ══════════════════════════════════════════════════════════
   STATE
   ══════════════════════════════════════════════════════════ */
let currentService = null;   // set by router

/* ════════════════════════════════════════════════════════
   ROUTER  — reads window.location.pathname
   Users always arrive via a service link (/ocd, /therapy, /lgbtq, /coach)
   ════════════════════════════════════════════════════════ */
function route() {
  let path = window.location.pathname.replace(/\/$/, '');
  
  // Strip subpath /certificate if present
  if (path.startsWith('/certificate')) {
    path = path.slice('/certificate'.length);
  }
  
  const slug = path.replace('/', '');
  const service = SERVICES[slug];

  if (service && slug !== '') {
    currentService = service;
    applyServiceTheme(service);
    populateLanding(service);
    showScreen('landing');
  } else {
    // Fallback: unknown path or empty slug — show a neutral message
    document.body.innerHTML = `
      <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;
                  justify-content:center;font-family:Inter,sans-serif;background:#f5f7fb;
                  color:#3D3D5C;text-align:center;padding:24px">
        <img src="mantracare-logo.png" style="height:44px;margin-bottom:28px" />
        <h2 style="font-size:22px;font-weight:700;margin-bottom:10px">Invalid Link</h2>
        <p style="font-size:15px;color:#8898b0">Please access this page via your MantraCare service app.</p>
      </div>`;
  }
}

/* ════════════════════════════════════════════════════════
   SCREEN MANAGER
   ════════════════════════════════════════════════════════ */
function showScreen(id) {
  ['landing', 'certificate-view'].forEach(s => {
    document.getElementById(s).classList.add('hidden');
  });
  document.getElementById(id).classList.remove('hidden');
}

/* ══════════════════════════════════════════════════════════
   THEME APPLICATION  — CSS custom properties
   ══════════════════════════════════════════════════════════ */
function applyServiceTheme(svc) {
  const root = document.documentElement;
  root.style.setProperty('--svc-primary',   svc.colors.primary);
  root.style.setProperty('--svc-secondary', svc.colors.secondary);
  root.style.setProperty('--svc-dark',      svc.colors.dark);

  // Update page title & meta
  document.getElementById('page-title').textContent =
    `MantraCare – ${svc.displayName} Certificate`;
  document.getElementById('page-meta').setAttribute('content',
    `Complete your ${svc.pathwayName} and download your certificate from MantraCare.`);
}

/* ══════════════════════════════════════════════════════════
   POPULATE LANDING PAGE
   ══════════════════════════════════════════════════════════ */
function populateLanding(svc) {
  document.getElementById('landing-badge').textContent         = svc.badgeText;
  document.getElementById('landing-pathway-name').textContent  = svc.pathwayName;
  // Clear previous name input
  document.getElementById('user-name-input').value = '';
  document.getElementById('name-error').classList.add('hidden');
}

/* ══════════════════════════════════════════════════════════
   POPULATE CERTIFICATE
   ══════════════════════════════════════════════════════════ */
function populateCertificate(svc, userName) {
  document.getElementById('cert-service-label').textContent  = svc.certLabel;
  document.getElementById('cert-pathway-name').textContent   = svc.pathwayName;
  document.getElementById('cert-pathway-sub').textContent    = svc.programFull;
  document.getElementById('cert-name-display').textContent   = userName;
  document.getElementById('cert-quote').textContent          = `"${svc.quote}"`;
  document.getElementById('cert-authorized-by').textContent  = svc.authorizedBy;
  document.getElementById('cert-tagline').textContent        = `${svc.tagline}  |  mantracare.org`;
  document.getElementById('cert-date').textContent           = today();

  // Service colour band (thin strip at very top inside frame)
  const band = document.getElementById('cert-svc-band');
  band.style.background = `linear-gradient(90deg, ${svc.colors.dark}, ${svc.colors.primary}, ${svc.colors.secondary}, ${svc.colors.primary}, ${svc.colors.dark})`;
}

/* ══════════════════════════════════════════════════════════
   GENERATE CERTIFICATE
   ══════════════════════════════════════════════════════════ */
function generateCertificate() {
  const input  = document.getElementById('user-name-input');
  const errEl  = document.getElementById('name-error');
  const name   = input.value.trim();

  if (!name) {
    errEl.classList.remove('hidden');
    input.focus();
    return;
  }
  errEl.classList.add('hidden');

  populateCertificate(currentService, name);

  showScreen('certificate-view');
  window.startConfetti();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* =====================================================
   DOWNLOAD CERTIFICATE  — html2canvas live DOM capture
   Captures the exact rendered certificate as seen on screen
   ===================================================== */
async function downloadCertificate() {
  console.log("downloadCertificate: started");
  var btn = document.getElementById('download-btn');
  btn.disabled = true;
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation:spin 1s linear infinite"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> Generating...';

  var certEl = document.getElementById('certificate');
  var certView = document.getElementById('certificate-view');
  var originalStyle = '';
  var originalViewStyle = '';

  try {
    console.log("downloadCertificate: waiting for fonts");
    await document.fonts.ready;
    console.log("downloadCertificate: fonts ready");

    var svc = currentService;
    if (!svc) throw new Error('No service');
    if (!certEl) throw new Error('Certificate element not found');

    var userName = (document.getElementById('cert-name-display').textContent || 'Recipient').trim();
    console.log("downloadCertificate: userName is", userName);

    // Scale for high-resolution output (2x = retina quality)
    var SCALE = 2;

    // Temporarily force desktop sizes on the live element to ensure offsetHeight is calculated correctly at 960px width
    console.log("downloadCertificate: modifying live style");
    originalStyle = certEl.getAttribute('style') || '';
    certEl.style.setProperty('width', '960px', 'important');
    certEl.style.setProperty('max-width', 'none', 'important');
    certEl.style.setProperty('transform', 'none', 'important');
    certEl.style.setProperty('box-shadow', 'none', 'important');
    certEl.style.setProperty('border-radius', '0', 'important');

    if (certView) {
      originalViewStyle = certView.getAttribute('style') || '';
      certView.style.setProperty('background', '#FDFAF3', 'important');
      certView.style.setProperty('padding', '0', 'important');
    }

    // Force reflow and get the height
    var targetHeight = certEl.offsetHeight;
    console.log("downloadCertificate: targetHeight calculated as", targetHeight);

    // Use html2canvas to capture the live visible element
    console.log("downloadCertificate: calling html2canvas");
    var canvas = await html2canvas(certEl, {
      scale: SCALE,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#FDFAF3',
      logging: true,
      imageTimeout: 15000,
      width: 960,
      height: targetHeight,
      x: 0,
      y: 0,
      scrollX: 0,
      scrollY: 0,
      onclone: function(clonedDoc) {
        console.log("downloadCertificate: onclone callback triggered");
        // Inject style overrides to neutralize any responsive media queries inside html2canvas's render frame
        var style = clonedDoc.createElement('style');
        style.innerHTML = 
          '.certificate { width: 960px !important; transform: none !important; max-width: none !important; box-shadow: none !important; border-radius: 0 !important; } ' +
          '.cert-frame { margin: 28px !important; padding: 0 60px 36px !important; } ' +
          '.cert-main-title { font-size: 40px !important; } ' +
          '.cert-name { font-size: 54px !important; } ' +
          '.cert-footer { flex-direction: row !important; align-items: flex-end !important; justify-content: space-between !important; } ' +
          '.cert-footer-col { min-width: 200px !important; width: auto !important; } ' +
          '.cert-view { background: #FDFAF3 !important; padding: 0 !important; }';
        clonedDoc.head.appendChild(style);
        console.log("downloadCertificate: custom style element injected to clone head");

        var clonedCert = clonedDoc.getElementById('certificate');
        if (clonedCert) {
          clonedCert.style.transform = 'none';
          clonedCert.style.maxWidth = 'none';
          clonedCert.style.width = '960px';
          clonedCert.style.boxShadow = 'none';
          clonedCert.style.borderRadius = '0';
        }

        var clonedView = clonedDoc.getElementById('certificate-view');
        if (clonedView) {
          clonedView.style.background = '#FDFAF3';
          clonedView.style.padding = '0';
        }

        // Recursively inline computed styles containing resolved CSS variables
        function inlineStylesRecursive(src, dest) {
          if (!src || !dest) return;
          // Skip SVG elements to avoid html2canvas crash on zero-dimension path/pattern rendering
          if (src.namespaceURI === 'http://www.w3.org/2000/svg') return;
          var computed = window.getComputedStyle(src);
          var propsToCopy = [
            'color', 
            'background-color', 
            'background-image', 
            'border-color', 
            'border-top-color', 
            'border-right-color', 
            'border-bottom-color', 
            'border-left-color',
            'outline-color',
            'fill', 
            'stroke'
          ];
          propsToCopy.forEach(function(prop) {
            var val = computed.getPropertyValue(prop);
            if (val) {
              dest.style.setProperty(prop, val);
            }
          });

          var opacity = computed.getPropertyValue('opacity');
          if (opacity && opacity !== '1') {
            dest.style.setProperty('opacity', opacity);
          }

          var srcChildren = src.children;
          var destChildren = dest.children;
          if (srcChildren && destChildren) {
            for (var i = 0; i < srcChildren.length; i++) {
              if (destChildren[i]) {
                inlineStylesRecursive(srcChildren[i], destChildren[i]);
              }
            }
          }
        }

        console.log("downloadCertificate: starting inlineStylesRecursive");
        inlineStylesRecursive(certEl, clonedCert);
        console.log("downloadCertificate: inlineStylesRecursive complete");
      }
    });
    console.log("downloadCertificate: html2canvas promise resolved successfully");

    var dataUrl = canvas.toDataURL('image/png');
    console.log("downloadCertificate: dataUrl generated");

    // Debug: POST the generated base64 PNG data to the local capture server
    try {
      await fetch('http://localhost:5001/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: dataUrl })
      });
      console.log("Image sent to capture server successfully");
    } catch (e) {
      console.warn("Failed to send image to capture server:", e);
    }

    var uName = userName.replace(/\s+/g, '_');
    var link = document.createElement('a');
    link.download = 'MantraCare_' + svc.displayName + '_Certificate_' + uName + '.png';
    link.href = dataUrl;
    link.click();

  } catch(err) {
    console.error('Download failed:', err);
    alert('Could not download the certificate. Try Save as PDF instead.');
  } finally {
    // Restore original styles on live elements
    if (certEl) {
      certEl.setAttribute('style', originalStyle);
    }
    if (certView) {
      certView.setAttribute('style', originalViewStyle);
    }
    btn.disabled = false;
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg> Download PNG';
  }
}



/* ══════════════════════════════════════════════════════════
   BACK BUTTON
   ══════════════════════════════════════════════════════════ */
function goBack() {
  showScreen('landing');
}

/* ══════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════ */
function today() {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

/* ── Enter key submits ──────────────────────────────────── */
document.getElementById('user-name-input').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') generateCertificate();
});

/* ── Spin animation for loading icon ───────────────────── */
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(spinStyle);

/* ══════════════════════════════════════════════════════════
   BOOT
   ══════════════════════════════════════════════════════════ */
route();