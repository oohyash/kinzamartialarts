(function () {
  "use strict";
  const C = window.KINZA;
  const A = window.KINZA_APP;
  if (!C || !A) return;

  let currentStep = 1;
  const selectedPrograms = new Set();
  let hasMedical = false;
  let lastWaMessage = "";

  // Prefill ?program= if present
  const qProg = new URLSearchParams(location.search).get("program");
  if (qProg && C.programs.some((p) => p.id === qProg)) {
    selectedPrograms.add(qProg);
  }

  function calcAge(dobStr) {
    if (!dobStr) return null;
    const dob = new Date(dobStr);
    if (Number.isNaN(dob.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    return age >= 0 && age <= 100 ? age : null;
  }

  function populateSelect(el, items, includePlaceholder) {
    if (!el) return;
    const prev = el.value;
    const opts = includePlaceholder
      ? [`<option value="">${A.esc(A.t(C.text.admissionPage.selectOpt))}</option>`]
      : [];
    items.forEach((it) => {
      opts.push(`<option value="${A.esc(it.value)}">${A.esc(A.t(it.label))}</option>`);
    });
    el.innerHTML = opts.join("");
    if (prev) el.value = prev;
  }

  function renderAdmissionLabels() {
    // Stepper
    const stepper = document.getElementById("adm-stepper");
    if (stepper) {
      stepper.innerHTML = C.text.admissionPage.steps
        .map((s, idx) => {
          const n = idx + 1;
          const cls = n === currentStep ? "active" : n < currentStep ? "done" : "";
          return `<div class="step-pill ${cls}">${A.esc(A.t(s))}</div>`;
        })
        .join("");
    }

    // Program chips (preserve selection)
    const chips = document.getElementById("a-prog-chips");
    if (chips) {
      chips.innerHTML = C.programs
        .map(
          (p) =>
            `<button type="button" class="chip-opt" data-pid="${A.esc(p.id)}" aria-pressed="${selectedPrograms.has(p.id)}">${A.esc(A.t(p.name))}</button>`
        )
        .join("");
    }

    // Selects (preserve current values)
    populateSelect(document.getElementById("a-gender"), C.formOptions.genders, true);
    populateSelect(document.getElementById("a-blood"), C.formOptions.bloodGroups, true);
    populateSelect(document.getElementById("a-exp"), C.formOptions.experience, false);
    populateSelect(document.getElementById("a-heard"), C.formOptions.heardFrom, true);

    const batchItems = [];
    C.batches.groups.forEach((g) => {
      g.slots.forEach((s) => {
        const timeStr = A.formatSlotTime(s.start, s.end);
        batchItems.push({
          value: `${g.name.en} – ${s.name.en} (${timeStr})`,
          label: {
            en: `${g.name.en} – ${s.name.en} (${timeStr})`,
            hi: `${g.name.hi} – ${s.name.hi} (${timeStr})`,
            mr: `${g.name.mr} – ${s.name.mr} (${timeStr})`
          }
        });
      });
    });
    populateSelect(document.getElementById("a-batch"), batchItems, true);

    // Rules list inside dropdown
    const rl = document.getElementById("adm-rules-list");
    if (rl) {
      rl.innerHTML = C.rules.map((r) => `<li>${A.esc(A.t(r))}</li>`).join("");
    }

    updateAgeBadge();
  }

  function updateAgeBadge() {
    const dob = document.getElementById("a-dob")?.value;
    const badge = document.getElementById("a-age-badge");
    if (!badge) return;
    const age = calcAge(dob);
    badge.textContent =
      age !== null
        ? `(${A.t(C.text.admissionPage.ageAuto)} ${age} ${A.t(C.text.admissionPage.years)})`
        : "";
  }

  function showStep(n) {
    currentStep = n;
    [1, 2, 3].forEach((i) => {
      const el = document.getElementById(`adm-step-${i}`);
      if (el) el.hidden = i !== n;
    });
    document.getElementById("adm-prev").hidden = n === 1;
    document.getElementById("adm-next").hidden = n === 3;
    document.getElementById("adm-submit").hidden = n !== 3;
    renderAdmissionLabels();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setErr(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg || "";
    return !msg;
  }

  function validateStep(step) {
    let ok = true;
    const e = C.text.errors;
    if (step === 1) {
      const name = document.getElementById("a-name").value.trim();
      const gender = document.getElementById("a-gender").value;
      const dob = document.getElementById("a-dob").value;
      const age = calcAge(dob);
      const batch = document.getElementById("a-batch").value;

      ok = setErr("err-a-name", name ? "" : A.t(e.required)) && ok;
      ok = setErr("err-a-gender", gender ? "" : A.t(e.required)) && ok;
      ok =
        setErr(
          "err-a-dob",
          !dob ? A.t(e.required) : age === null || age < 4 || age > 80 ? A.t(e.age) : ""
        ) && ok;
      ok = setErr("err-a-progs", selectedPrograms.size ? "" : A.t(e.program)) && ok;
      ok = setErr("err-a-batch", batch ? "" : A.t(e.required)) && ok;
    } else if (step === 2) {
      const guard = document.getElementById("a-guardian").value.trim();
      const mob = document.getElementById("a-mobile").value.trim();
      const wa = document.getElementById("a-wa").value.trim();
      const email = document.getElementById("a-email").value.trim();
      const addr = document.getElementById("a-address").value.trim();
      const emgN = document.getElementById("a-emg-name").value.trim();
      const emgP = document.getElementById("a-emg-phone").value.trim();

      ok = setErr("err-a-guardian", guard ? "" : A.t(e.required)) && ok;
      ok = setErr("err-a-mobile", /^[6-9]\d{9}$/.test(mob) ? "" : A.t(e.phone)) && ok;
      ok = setErr("err-a-wa", /^[6-9]\d{9}$/.test(wa) ? "" : A.t(e.phone)) && ok;
      ok =
        setErr(
          "err-a-email",
          !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : A.t(e.email)
        ) && ok;
      ok = setErr("err-a-address", addr ? "" : A.t(e.required)) && ok;
      ok = setErr("err-a-emg-name", emgN ? "" : A.t(e.required)) && ok;
      ok = setErr("err-a-emg-phone", /^[6-9]\d{9}$/.test(emgP) ? "" : A.t(e.phone)) && ok;
    } else if (step === 3) {
      const medTxt = document.getElementById("a-med-details").value.trim();
      const agree = document.getElementById("a-agree").checked;
      ok =
        setErr("err-a-med", hasMedical && !medTxt ? A.t(e.required) : "") && ok;
      ok = setErr("err-a-agree", agree ? "" : A.t(e.rules)) && ok;
    }
    return ok;
  }

  function buildWhatsAppMessage() {
    const msgLang = C.formMessageLanguage === "auto" ? A.getLang() : "en";
    const m = (v) => A.tl(v, msgLang);
    const valOrDash = (v) => (v && String(v).trim() ? String(v).trim() : "-");

    const dob = document.getElementById("a-dob").value;
    const age = calcAge(dob);
    const progNames = [...selectedPrograms]
      .map((id) => {
        const p = C.programs.find((x) => x.id === id);
        return p ? m(p.name) : id;
      })
      .join(", ");

    const genderVal = document.getElementById("a-gender").value;
    const genderObj = C.formOptions.genders.find((g) => g.value === genderVal);
    const expVal = document.getElementById("a-exp").value;
    const expObj = C.formOptions.experience.find((x) => x.value === expVal);
    const heardVal = document.getElementById("a-heard").value;
    const heardObj = C.formOptions.heardFrom.find((x) => x.value === heardVal);

    return [
      "*KINZA MARTIAL ARTS – ADMISSION FORM*",
      `👤 Name: ${valOrDash(document.getElementById("a-name").value)}`,
      `⚧ Gender: ${genderObj ? m(genderObj.label) : valOrDash(genderVal)}`,
      `🎂 DOB: ${valOrDash(dob)} (Age: ${age ?? "-"})`,
      `🩸 Blood Group: ${valOrDash(document.getElementById("a-blood").value)}`,
      `🏫 School/Work: ${valOrDash(document.getElementById("a-school").value)}`,
      `🥋 Programs: ${valOrDash(progNames)}`,
      `🕒 Batch: ${valOrDash(document.getElementById("a-batch").value)}`,
      `📌 Experience: ${expObj ? m(expObj.label) : valOrDash(expVal)}`,
      `🎗 Previous Belt: ${valOrDash(document.getElementById("a-prevbelt").value)}`,
      `👨‍👩‍👧 Guardian: ${valOrDash(document.getElementById("a-guardian").value)}`,
      `📱 Mobile: ${valOrDash(document.getElementById("a-mobile").value)}`,
      `💬 WhatsApp: ${valOrDash(document.getElementById("a-wa").value)}`,
      `📧 Email: ${valOrDash(document.getElementById("a-email").value)}`,
      `🏠 Address: ${valOrDash(document.getElementById("a-address").value)}`,
      `🚨 Emergency: ${valOrDash(document.getElementById("a-emg-name").value)} (${valOrDash(document.getElementById("a-emg-phone").value)})`,
      `🩺 Medical Condition: ${hasMedical ? m(C.text.admissionPage.yes) + " – " + valOrDash(document.getElementById("a-med-details").value) : m(C.text.admissionPage.no)}`,
      `📣 Heard From: ${heardObj ? m(heardObj.label) : valOrDash(heardVal)}`,
      `📅 Start Date: ${valOrDash(document.getElementById("a-start").value)}`,
      `✅ Rules Accepted: Yes`
    ].join("\n");
  }

  // Event listeners
  document.getElementById("a-dob")?.addEventListener("change", updateAgeBadge);

  document.getElementById("a-prog-chips")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pid]");
    if (!b) return;
    const id = b.dataset.pid;
    if (selectedPrograms.has(id)) selectedPrograms.delete(id);
    else selectedPrograms.add(id);
    b.setAttribute("aria-pressed", String(selectedPrograms.has(id)));
    setErr("err-a-progs", "");
  });

  const sameCb = document.getElementById("a-same-wa");
  const mobInput = document.getElementById("a-mobile");
  const waInput = document.getElementById("a-wa");
  if (sameCb && mobInput && waInput) {
    sameCb.addEventListener("change", () => {
      if (sameCb.checked) waInput.value = mobInput.value;
    });
    mobInput.addEventListener("input", () => {
      if (sameCb.checked) waInput.value = mobInput.value;
    });
  }

  document.getElementById("a-med-toggle")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-med]");
    if (!b) return;
    hasMedical = b.dataset.med === "yes";
    document.querySelectorAll("#a-med-toggle .chip-opt").forEach((x) => {
      x.setAttribute("aria-pressed", String(x === b));
    });
    const wrap = document.getElementById("a-med-wrap");
    if (wrap) wrap.hidden = !hasMedical;
  });

  document.getElementById("adm-next")?.addEventListener("click", () => {
    if (validateStep(currentStep)) showStep(currentStep + 1);
  });
  document.getElementById("adm-prev")?.addEventListener("click", () => {
    showStep(currentStep - 1);
  });

  document.getElementById("adm-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    lastWaMessage = buildWhatsAppMessage();
    document.getElementById("adm-form").hidden = true;
    document.getElementById("adm-success").hidden = false;
    A.openWA(lastWaMessage);
  });

  document.getElementById("adm-resend")?.addEventListener("click", () => {
    if (lastWaMessage) A.openWA(lastWaMessage);
  });
  document.getElementById("adm-edit-again")?.addEventListener("click", () => {
    document.getElementById("adm-success").hidden = true;
    document.getElementById("adm-form").hidden = false;
  });

  A.registerRenderer(renderAdmissionLabels);
  renderAdmissionLabels();
})();
