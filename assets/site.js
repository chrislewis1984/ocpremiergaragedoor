/* OC Premier Garage Door Service — Interactive Triage, ZIP Checker & Lead Intake Config
 * =========================================================================
 * QUICK DEPLOY CONFIGURATION (Edit these 3 lines to go live with a buyer):
 *   PHONE_DISPLAY : e.g. a real local number in "(XXX) XXX-XXXX" format (leave "" to show callback CTAs)
 *   PHONE_HREF    : e.g. "tel:+1XXXXXXXXXX" (leave "" to jump to dispatch form)
 *   FORM_ENDPOINT : e.g. "https://formspree.io/f/xxxx" or GHL webhook URL
 * ========================================================================= */
const SITE_CONFIG = {
  PHONE_DISPLAY: "",
  PHONE_HREF: "",
  FORM_ENDPOINT: "https://formspree.io/f/xzegkole"
};

const TRIAGE_DATA = [{"id": "spring", "short_label": "Broken Spring", "urgency": "High", "eta": "Same-day", "estimate": "$175–$400", "title": "Broken Garage Door Spring", "guidance": "A loud bang followed by a door that is very heavy or won't lift usually means a broken spring.", "safety_tip": "Do not try to lift the door or adjust springs yourself; springs are under high tension."}, {"id": "stuck-open", "short_label": "Door Stuck Open", "urgency": "High", "eta": "Same-day", "estimate": "$150–$400", "title": "Garage Door Stuck Open", "guidance": "A door stuck open can be a security issue. It may be off track, have a broken spring, or a cable problem.", "safety_tip": "Keep people away from the door and secure the garage another way overnight if possible."}, {"id": "offtrack", "short_label": "Off Track / Crooked", "urgency": "High", "eta": "Same-day", "estimate": "$150–$400", "title": "Door Off Track or Crooked", "guidance": "A crooked or jammed door may have bent tracks, broken rollers, or loose cables.", "safety_tip": "Stop using the opener until the door is inspected."}, {"id": "opener", "short_label": "Opener Not Working", "urgency": "Medium", "eta": "Same-day to next-day", "estimate": "$125–$350", "title": "Opener Not Responding", "guidance": "Check the power outlet, remote batteries, and whether the safety sensor lights are on before requesting repair.", "safety_tip": "If the opener runs but the door doesn't move, the spring may be broken."}, {"id": "cable", "short_label": "Snapped Cable", "urgency": "High", "eta": "Same-day", "estimate": "$125–$350", "title": "Snapped or Frayed Cable", "guidance": "A snapped cable can leave the door hanging unevenly and unstable.", "safety_tip": "Stay clear of the door and do not attempt to reattach cables."}, {"id": "noisy", "short_label": "Noisy / Needs Tune-Up", "urgency": "Low", "eta": "Scheduled visit", "estimate": "$90–$200", "title": "Noisy Door or Routine Tune-Up", "guidance": "Grinding or squeaking often comes from worn rollers or dry hinges and can be handled with maintenance.", "safety_tip": "Schedule service before worn parts fail completely."}];
const ZIP_COVERAGE = {"92602": {"area": "Irvine", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92603": {"area": "Irvine", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92604": {"area": "Irvine", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92606": {"area": "Irvine", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92612": {"area": "Irvine", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92614": {"area": "Irvine", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92618": {"area": "Irvine", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92620": {"area": "Irvine", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92801": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92802": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92804": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92805": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92806": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92807": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92808": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92867": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92868": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92869": {"area": "Anaheim & Orange", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92646": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92647": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92648": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92649": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92660": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92661": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92663": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92625": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92627": {"area": "Huntington Beach, Newport Beach & Costa Mesa", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92701": {"area": "Santa Ana & Tustin", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92703": {"area": "Santa Ana & Tustin", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92704": {"area": "Santa Ana & Tustin", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92705": {"area": "Santa Ana & Tustin", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92706": {"area": "Santa Ana & Tustin", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92707": {"area": "Santa Ana & Tustin", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92780": {"area": "Santa Ana & Tustin", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92782": {"area": "Santa Ana & Tustin", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92691": {"area": "Mission Viejo & Lake Forest", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92692": {"area": "Mission Viejo & Lake Forest", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92630": {"area": "Mission Viejo & Lake Forest", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}, "92610": {"area": "Mission Viejo & Lake Forest", "note": "Submit the request form with this ZIP to be matched with an available local garage door technician."}};

(function () {
  "use strict";

  // 1. Upgrade dynamic phone/callback CTAs if PHONE_DISPLAY & PHONE_HREF are configured
  if (SITE_CONFIG.PHONE_DISPLAY && SITE_CONFIG.PHONE_HREF) {
    document.querySelectorAll("[data-cta-phone]").forEach(function (el) {
      el.setAttribute("href", SITE_CONFIG.PHONE_HREF);
      el.textContent = "Call " + SITE_CONFIG.PHONE_DISPLAY;
    });
  }

  // 2. Mobile navigation drawer
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. Interactive Emergency Triage Widget
  var triageBtns = document.querySelectorAll("[data-triage-id]");
  var triagePanel = document.getElementById("triage-result");
  function renderTriage(id) {
    var item = TRIAGE_DATA.find(function (x) { return x.id === id; }) || TRIAGE_DATA[0];
    if (!item || !triagePanel) return;
    triageBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-triage-id") === item.id));
    });
    triagePanel.innerHTML =
      '<div class="triage-meta">' +
        '<span class="tag tag-urgent">Urgency: ' + escapeHtml(item.urgency) + '</span>' +
        '<span class="tag">Typical ETA Guide: ' + escapeHtml(item.eta) + '</span>' +
        '<span class="tag">Est. Range: ' + escapeHtml(item.estimate) + '</span>' +
      '</div>' +
      '<h3 style="margin-bottom:6px">' + escapeHtml(item.title) + '</h3>' +
      '<p style="margin-bottom:10px">' + escapeHtml(item.guidance) + '</p>' +
      '<p class="muted" style="font-size:0.88rem;margin-bottom:14px"><strong>Next step:</strong> ' + escapeHtml(item.safety_tip) + '</p>' +
      '<a class="btn btn-primary btn-sm" href="#dispatch-form" data-prefill-issue="' + escapeHtml(item.title) + '">Start Request for ' + escapeHtml(item.short_label) + '</a>';

    var prefillLink = triagePanel.querySelector("[data-prefill-issue]");
    if (prefillLink) {
      prefillLink.addEventListener("click", function () {
        var sel = document.getElementById("issue-select");
        if (sel) {
          for (var i = 0; i < sel.options.length; i++) {
            if (sel.options[i].value === item.title || sel.options[i].text === item.title) {
              sel.selectedIndex = i;
              break;
            }
          }
        }
      });
    }
  }
  if (triageBtns.length && triagePanel) {
    triageBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderTriage(btn.getAttribute("data-triage-id"));
      });
    });
    renderTriage(triageBtns[0].getAttribute("data-triage-id"));
  }

  // 4. Interactive ZIP / Area Coverage Checker
  var zipForm = document.getElementById("zip-checker-form");
  var zipInput = document.getElementById("zip-checker-input");
  var zipOut = document.getElementById("zip-checker-output");
  if (zipForm && zipInput && zipOut) {
    zipForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = (zipInput.value || "").trim().toLowerCase();
      var digits = raw.replace(/[^0-9]/g, "").slice(0, 5);
      var match = null;
      if (digits && ZIP_COVERAGE[digits]) {
        match = { zip: digits, info: ZIP_COVERAGE[digits] };
      } else if (raw.length >= 3) {
        var keys = Object.keys(ZIP_COVERAGE);
        for (var i = 0; i < keys.length; i++) {
          if (ZIP_COVERAGE[keys[i]].area.toLowerCase().indexOf(raw) !== -1) {
            match = { zip: keys[i], info: ZIP_COVERAGE[keys[i]] };
            break;
          }
        }
      }
      if (match) {
        zipOut.innerHTML =
          '<span class="tag tag-ok" style="margin-bottom:8px">Covered Area</span>' +
          '<div><strong>Yes — we cover ' + escapeHtml(match.info.area) + ' (' + escapeHtml(match.zip) + ').</strong> ' +
          escapeHtml(match.info.note) + '</div>';
        var formZip = document.getElementById("zip-input");
        if (formZip) formZip.value = match.zip;
      } else {
        zipOut.innerHTML =
          '<span class="tag tag-urgent" style="margin-bottom:8px">Check Nearby Availability</span>' +
          '<div>We did not find an exact match for "' + escapeHtml(raw || "that entry") +
          '" in our primary ZIP list. Submit your ZIP in the dispatch form and we will confirm if a nearby local pro can cover your location.</div>';
      }
    });
  }

  // 5. Dispatch / Quote Intake Form Handler
  document.querySelectorAll("form[data-dispatch-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var statusEl = form.querySelector(".form-status");
      var fd = new FormData(form);
      var payload = {
        service: String(fd.get("issue") || "").trim(),
        zip: String(fd.get("zip") || "").trim(),
        name: String(fd.get("name") || "").trim(),
        phone: String(fd.get("phone") || "").trim(),
        urgency: String(fd.get("urgency") || "").trim(),
        notes: String(fd.get("notes") || "").trim(),
        page: window.location.pathname,
        submitted_at: new Date().toISOString()
      };
      if (!payload.zip || !payload.name || !payload.phone) {
        if (statusEl) {
          statusEl.className = "form-status warn";
          statusEl.textContent = "Please complete your ZIP code, name, and callback phone number.";
        }
        return;
      }
      try { sessionStorage.setItem("last_dispatch_request", JSON.stringify(payload)); } catch (_) {}

      if (SITE_CONFIG.FORM_ENDPOINT) {
        if (statusEl) {
          statusEl.className = "form-status ok";
          statusEl.textContent = "Sending your dispatch request...";
        }
        fetch(SITE_CONFIG.FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        }).then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          if (statusEl) {
            statusEl.className = "form-status ok";
            statusEl.textContent = "Request received for ZIP " + payload.zip + ". An available local specialist will reach out to " + payload.phone + " with availability and an upfront estimate.";
          }
          form.reset();
        }).catch(function () {
          if (statusEl) {
            statusEl.className = "form-status warn";
            statusEl.textContent = "We could not reach the dispatch endpoint right now. Please try again in a moment.";
          }
        });
      } else {
        if (statusEl) {
          statusEl.className = "form-status ok";
          statusEl.className = "form-status warn";
            statusEl.textContent = "Online requests are not active on this site yet, so your details were NOT sent. Please try again later.";
        }
        form.reset();
      }
    });
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
