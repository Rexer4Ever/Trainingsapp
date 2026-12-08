function renderHomeDashboard() {
      const progLabel = appState.program === "12m" ? "12-Monatsprogramm" : "12-Wochenprogramm";
      const phaseNames = {
        w1_2: "Woche 1–2 (Kraftausdauer)",
        p1: "Phase 1 (Woche 1–4)",
        p2: "Phase 2 (Woche 5–8)",
        p3: "Phase 3 (Woche 9–12)"
      };
      const isPhased = !!PHASE_SCHEDULES[appState.phase];
      const offset = isPhased ? PHASE_SCHEDULES[appState.phase].weekOffset : 0;
      const displayWeek = appState.week + offset;
      const btLabel = isPhased ? ` • ${PHASE_SCHEDULES[appState.phase][appState.bodyType].label}` : "";

      document.getElementById("homeStatusSummary").textContent =
        `${progLabel} • ${phaseNames[appState.phase]} • Woche ${displayWeek}${btLabel}`;
    }

    function toggleSimpleAccordion(accId, arrowId) {
      const acc = document.getElementById(accId);
      acc.classList.toggle("open");
      document.getElementById(arrowId).textContent = acc.classList.contains("open") ? "▲" : "▼";
    }

    function changeProgram() {
      appState.program = document.getElementById("programSelect").value;
      saveState();
      renderWorkout();
      renderHomeDashboard();
    }

    function changePhase() {
      appState.phase = document.getElementById("phaseSelect").value;
      const maxWeek = appState.phase === "w1_2" ? 2 : 4;
      if (appState.week > maxWeek) appState.week = 1;
      const validTabs = PHASE_TABS[appState.phase];
      if (validTabs && !validTabs.some(t => t.key === appState.split)) {
        appState.split = "tag1";
      }
      saveState();
      syncControlsUI();
      renderWorkout();
      renderHomeDashboard();
    }

    function setBodyType(bt) {
      appState.bodyType = bt;
      saveState();
      syncControlsUI();
      renderWorkout();
      renderHomeDashboard();
    }

    function setWeek(weekNum) {
      appState.week = weekNum;
      saveState();
      syncControlsUI();
      renderWorkout();
      renderHomeDashboard();
    }

    function setSplit(splitKey) {
      appState.split = splitKey;
      saveState();
      syncControlsUI();
      renderWorkout();
    }

    function syncControlsUI() {
      document.getElementById("programSelect").value = appState.program;
      document.getElementById("phaseSelect").value = appState.phase;

      const isPhased = !!PHASE_SCHEDULES[appState.phase];
      document.getElementById("bodyTypeWrap").style.display = isPhased ? "block" : "none";
      document.getElementById("weekScheduleAccordion").style.display = isPhased ? "block" : "none";
      document.getElementById("splitTabsWrap").style.display = isPhased ? "grid" : "none";
      document.getElementById("infoAccordion").style.display = isPhased ? "none" : "block";

      ["ektomorph", "mesomorph", "endomorph"].forEach(bt => {
        const el = document.getElementById("bt-" + bt);
        if (el) el.classList.toggle("active", appState.bodyType === bt);
      });

      const weekGrid = document.getElementById("weekSelectorGrid");
      const totalWeeks = isPhased ? 4 : 2;
      const offset = isPhased ? PHASE_SCHEDULES[appState.phase].weekOffset : 0;
      weekGrid.className = "segmented " + (isPhased ? "cols-4" : "");
      let weekBtnsHtml = "";
      for (let w = 1; w <= totalWeeks; w++) {
        const displayWeek = w + offset;
        const subText = offset > 0 ? `<small>${appState.phase.toUpperCase()}-W${w}</small>` : "";
        weekBtnsHtml += `<button class="seg-btn ${appState.week === w ? 'active' : ''}" onclick="setWeek(${w})">Woche ${displayWeek}${subText}</button>`;
      }
      weekGrid.innerHTML = weekBtnsHtml;

      if (isPhased) {
        const tabs = PHASE_TABS[appState.phase] || [];
        if (!tabs.some(t => t.key === appState.split)) appState.split = "tag1";
        document.getElementById("splitTabsWrap").innerHTML = tabs.map(t => `
          <button class="split-tab ${appState.split === t.key ? 'active' : ''}" onclick="setSplit('${t.key}')">
            <small>${t.sub}</small><span>${t.label}</span>
          </button>
        `).join("");
      }
    }

    // ==========================================
    // RENDER 7-DAY SCHEDULE (PHASE 1, 2 & 3)
    // ==========================================
    function renderPhaseWeekSchedule() {
      const phaseData = PHASE_SCHEDULES[appState.phase];
      const schedObj = phaseData[appState.bodyType];
      const displayWeek = appState.week + phaseData.weekOffset;
      const days = schedObj.weeks[appState.week] || [];

      document.getElementById("weekScheduleTitle").textContent =
        `📅 Wochenplan ${schedObj.label} – Woche ${displayWeek} (Tag 1–7)`;

      const container = document.getElementById("weekDaysContainer");
      container.innerHTML = days.map(d => {
        const checkKey = `${appState.program}_${appState.phase}_${appState.bodyType}_w${appState.week}_d${d.day}`;
        const isDone = !!appState.dayChecks[checkKey];

        let tasksHtml = "";
        if (d.train) {
          tasksHtml += `<span class="day-train-link" onclick="jumpToSplit('${d.split}')">🏋️ ${d.train}</span>`;
        }
        if (d.cardio) {
          tasksHtml += `<span class="day-cardio-text" style="cursor:pointer;" onclick="jumpToSplit('cardio')">🏃 ${d.cardio}</span>`;
        }
        if (!d.train && !d.cardio) {
          tasksHtml += `<span class="day-rest-text">🛌 Ruhetag</span>`;
        }

        const dietBadge = d.diet
          ? `<span class="diet-pill ${d.diet === 'Ladetag' ? 'diet-ladetag' : 'diet-lowcarb'}">${d.diet}</span>`
          : "";
        const carbsBadge = d.carbsEvening
          ? `<span class="diet-pill" style="font-size:10px; padding:2px 6px; ${d.carbsEvening === 'Ja' ? 'background:var(--success-soft); color:var(--success); border:1px solid rgba(16,185,129,0.3);' : 'background:var(--surface); color:var(--text-muted); border:1px solid var(--border);'}">🌙 Carbs abends: ${d.carbsEvening}</span>`
          : "";

        return `
          <div class="day-row ${isDone ? 'day-done' : ''}">
            <span class="day-badge">Tag ${d.day}</span>
            <div class="day-tasks">${tasksHtml}</div>
            <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
              ${dietBadge}
              ${carbsBadge}
            </div>
            <button class="check-btn" onclick="toggleDayCheck('${checkKey}')">✓</button>
          </div>
        `;
      }).join("");
    }

    function toggleDayCheck(key) {
      appState.dayChecks[key] = !appState.dayChecks[key];
      saveState();
      renderPhaseWeekSchedule();
    }

    function jumpToSplit(splitKey) {
      setSplit(splitKey);
      document.getElementById("exerciseContainer").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // ==========================================
    // RENDER WORKOUT OR CARDIO
    // ==========================================
    function renderWorkout() {
      const container = document.getElementById("exerciseContainer");
      const progressWrap = document.getElementById("progressWrap");
      const isPhased = !!PHASE_SCHEDULES[appState.phase];

      if (isPhased) {
        renderPhaseWeekSchedule();
        if (appState.split === "cardio") {
          progressWrap.style.display = "none";
          renderPhaseCardio(container);
          return;
        }
      }

      progressWrap.style.display = "flex";
      const splitKey = appState.phase === "w1_2" ? "w1_2" : `${appState.phase}_${appState.split}`;
      const splitData = WORKOUT_SPLITS[splitKey];
      const weekKey = "w" + appState.week;

      container.innerHTML = "";
      let totalSets = 0;
      let doneSets = 0;

      splitData.exercises.forEach(ex => {
        const spec = ex[weekKey] || ex.w1;
        const card = document.createElement("div");
        card.className = "exercise-card";

        let allDoneForEx = true;
        let setsHtml = "";

        if (spec.type === "mobility") {
          totalSets += 1;
          const logKey = `${appState.program}_${appState.phase}_w${appState.week}_${ex.id}_s0`;
          const entry = appState.logs[logKey] || { done: false };
          if (entry.done) doneSets += 1;
          else allDoneForEx = false;

          setsHtml = `
            <div class="mobility-note" style="${entry.done ? 'background: var(--success-soft); border: 1px solid rgba(16,185,129,0.35);' : ''}">
              <span><strong>${spec.reps}</strong> (1x pro Woche)</span>
              <button class="check-btn" style="${entry.done ? 'background: var(--success); border-color: var(--success); color: #071b13;' : ''}" onclick="toggleSetDone('${logKey}')">✓</button>
            </div>
          `;
        } else {
          const isPyramid = Array.isArray(spec.pyramid);
          const numSets = isPyramid ? spec.pyramid.length : spec.sets;

          setsHtml = `<div class="sets-list">`;
          for (let i = 0; i < numSets; i++) {
            totalSets += 1;
            const logKey = `${appState.program}_${appState.phase}_w${appState.week}_${ex.id}_s${i}`;
            const entry = appState.logs[logKey] || { weight: "", reps: "", done: false };
            if (entry.done) doneSets += 1;
            else allDoneForEx = false;

            const secondPlaceholder = isPyramid
              ? `Ziel: ${spec.pyramid[i]}`
              : (spec.type === "time" ? "Sek." : `Ziel: ${spec.reps}`);

            setsHtml += `
              <div class="set-row ${entry.done ? 'done' : ''}">
                <span class="set-num">Satz ${i + 1}</span>
                <input class="set-input" type="number" inputmode="decimal" placeholder="kg" value="${entry.weight || ''}" onchange="updateSetInput('${logKey}', 'weight', this.value)" />
                <input class="set-input" type="text" placeholder="${secondPlaceholder}" value="${entry.reps || ''}" onchange="updateSetInput('${logKey}', 'reps', this.value)" />
                <button class="check-btn" onclick="toggleSetDone('${logKey}', ${ex.restSec}, '${ex.name.replace(/'/g, "\\'")}')">✓</button>
              </div>
            `;
          }
          setsHtml += `</div>`;
        }

        if (allDoneForEx) card.classList.add("completed");

        const timerBtnHtml = ex.restSec > 0
          ? `<button class="timer-trigger" onclick="startTimer(${ex.restSec}, '${ex.name.replace(/'/g, "\\'")}')">⏱ ${ex.restLabel}</button>`
          : "";

        const plusKgBadge = spec.plusKg
          ? `<span class="plus-kg-tag">⚡ ${spec.plusKg} steigern</span>`
          : "";

        const goalDisplay = Array.isArray(spec.pyramid)
          ? `${spec.label} (Pyramide)`
          : `${spec.sets} × ${spec.reps}${spec.plusKg ? ' ' + spec.plusKg : ''}`;

        const metaHtml = spec.type === "mobility"
          ? `<div class="ex-meta"><span class="meta-badge">Zeitpunkt: <strong>${spec.reps}</strong></span></div>`
          : `<div class="ex-meta">
               <span class="meta-badge">Ziel: <strong>${goalDisplay}</strong></span>
               <span class="meta-badge">Intensität: <strong>${ex.intensity}${ex.intensity.includes('%') ? ' 1RM' : ''}</strong></span>
               <span class="meta-badge">Pause: <strong>${ex.restLabel}</strong></span>
             </div>`;

        card.innerHTML = `
          <div class="ex-top">
            <div>
              <div class="tag-row">
                <span class="muscle-tag">${ex.muscle}</span>
                ${plusKgBadge}
              </div>
              <div class="ex-title">${ex.name}</div>
            </div>
            ${timerBtnHtml}
          </div>
          ${metaHtml}
          ${setsHtml}
        `;

        container.appendChild(card);
      });

      document.getElementById("progressText").textContent = `${doneSets} / ${totalSets} Sätze`;
      const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
      document.getElementById("progressFill").style.width = pct + "%";
    }

    function renderPhaseCardio(container) {
      const phaseData = PHASE_SCHEDULES[appState.phase];
      const schedObj = phaseData[appState.bodyType];
      const displayWeek = appState.week + phaseData.weekOffset;
      const days = schedObj.weeks[appState.week] || [];
      const cardioDays = days.filter(d => d.cardio);

      const plannedHtml = cardioDays.length
        ? cardioDays.map(d => `<span class="meta-badge">Tag ${d.day}: <strong>${d.cardio}</strong></span>`).join("")
        : `<span class="meta-badge">Keine Cardio-Einheit in dieser Woche</span>`;

      if (appState.phase === "p1") {
        container.innerHTML = `
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">Dein Plan – Woche ${displayWeek} (${schedObj.label})</span></div>
            <div class="ex-title" style="margin-bottom: 10px;">Geplante Cardio-Einheiten</div>
            <div class="ex-meta">${plannedHtml}</div>
          </div>
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">LISS Cardio</span></div>
            <div class="ex-title" style="margin-bottom: 8px;">Crosstrainer oder zügiger Spaziergang</div>
            <div class="ex-meta">
              <span class="meta-badge">Intensität: <strong>70% Hf Max</strong></span>
              <span class="meta-badge">Pause: <strong>Durchgehend (X)</strong></span>
              <span class="meta-badge">Dauer: <strong>Siehe Wochenplan</strong></span>
            </div>
          </div>
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">HIIT Intervalltraining (Phase 1)</span></div>
            <div class="ex-title" style="margin-bottom: 8px;">Crosstrainer (10 Sek. Vollgas / 50 Sek. langsam)</div>
            <div class="ex-meta">
              <span class="meta-badge">Belastung: <strong>10 Sec. Vollgas</strong></span>
              <span class="meta-badge">Erholung: <strong>50 Sec. langsam</strong></span>
              <span class="meta-badge">Dauer: <strong>Siehe Wochenplan</strong></span>
            </div>
            <div class="hiit-box">
              <div style="font-size: 13px; font-weight: 700;">⏱ HIIT-Timer starten (10s Vollgas / 50s langsam):</div>
              <div class="hiit-btns cols-3">
                <button class="hiit-start-btn" onclick="startIntervalTimer(8*60, 10, 50, 'HIIT')">8 Min. (8 Runden)</button>
                <button class="hiit-start-btn" onclick="startIntervalTimer(10*60, 10, 50, 'HIIT')">10 Min. (10 Runden)</button>
                <button class="hiit-start-btn" onclick="startIntervalTimer(12*60, 10, 50, 'HIIT')">12 Min. (12 Runden)</button>
              </div>
            </div>
          </div>
        `;
      } else if (appState.phase === "p2") {
        container.innerHTML = `
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">Dein Plan – Woche ${displayWeek} (${schedObj.label})</span></div>
            <div class="ex-title" style="margin-bottom: 10px;">Geplante Cardio-Einheiten</div>
            <div class="ex-meta">${plannedHtml}</div>
          </div>
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">HIIT Intervalltraining (Phase 2)</span></div>
            <div class="ex-title" style="margin-bottom: 8px;">Crosstrainer (20 Sek. Vollgas / 40 Sek. langsam)</div>
            <div class="ex-meta">
              <span class="meta-badge">Belastung: <strong>20 Sec. Vollgas</strong></span>
              <span class="meta-badge">Erholung: <strong>40 Sec. langsam</strong></span>
              <span class="meta-badge">Dauer: <strong>Siehe Wochenplan</strong></span>
            </div>
            <div class="hiit-box">
              <div style="font-size: 13px; font-weight: 700;">⏱ HIIT-Timer starten (20s Vollgas / 40s langsam):</div>
              <div class="hiit-btns cols-4">
                <button class="hiit-start-btn" onclick="startIntervalTimer(8*60, 20, 40, 'HIIT')">8 Min.</button>
                <button class="hiit-start-btn" onclick="startIntervalTimer(10*60, 20, 40, 'HIIT')">10 Min.</button>
                <button class="hiit-start-btn" onclick="startIntervalTimer(12*60, 20, 40, 'HIIT')">12 Min.</button>
                <button class="hiit-start-btn" onclick="startIntervalTimer(15*60, 20, 40, 'HIIT')">15 Min.</button>
              </div>
            </div>
          </div>
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">Tabata</span></div>
            <div class="ex-title" style="margin-bottom: 8px;">Mountainclimbers</div>
            <div class="ex-meta">
              <span class="meta-badge">Intensität: <strong>Körpergewicht (20s Vollgas)</strong></span>
              <span class="meta-badge">Pause: <strong>10 Sec.</strong></span>
              <span class="meta-badge">Dauer: <strong>4 Minuten (8 Runden)</strong></span>
            </div>
            <div class="hiit-box">
              <div style="font-size: 13px; font-weight: 700;">🔥 Tabata-Timer starten (20s Vollgas / 10s Pause):</div>
              <div class="hiit-btns" style="grid-template-columns: 1fr;">
                <button class="hiit-start-btn" onclick="startIntervalTimer(4*60, 20, 10, 'Tabata')">4 Min. Tabata starten (8 Runden)</button>
              </div>
            </div>
          </div>
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">LISS Cardio</span></div>
            <div class="ex-title" style="margin-bottom: 8px;">Schneller Spaziergang oder Crosstrainer</div>
            <div class="ex-meta">
              <span class="meta-badge">Intensität: <strong>65% - 70% Hf Max</strong></span>
              <span class="meta-badge">Pause: <strong>Durchgehend (X)</strong></span>
              <span class="meta-badge">Dauer: <strong>Siehe Wochenplan</strong></span>
            </div>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">Dein Plan – Woche ${displayWeek} (${schedObj.label})</span></div>
            <div class="ex-title" style="margin-bottom: 10px;">Geplante Cardio-Einheiten</div>
            <div class="ex-meta">${plannedHtml}</div>
          </div>
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">LISS Cardio (Phase 3)</span></div>
            <div class="ex-title" style="margin-bottom: 8px;">Gehen auf dem Laufband mit Steigung</div>
            <div class="ex-meta">
              <span class="meta-badge">Intensität: <strong>65% - 70% Hf Max</strong></span>
              <span class="meta-badge">Pause: <strong>Durchgehend (X)</strong></span>
              <span class="meta-badge">Dauer: <strong>Siehe Wochenplan</strong></span>
            </div>
          </div>
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">Tabata (Phase 3)</span></div>
            <div class="ex-title" style="margin-bottom: 8px;">Burpees</div>
            <div class="ex-meta">
              <span class="meta-badge">Intensität: <strong>Körpergewicht (20s Vollgas)</strong></span>
              <span class="meta-badge">Pause: <strong>10 Sec.</strong></span>
              <span class="meta-badge">Dauer: <strong>4 Minuten (8 Runden)</strong></span>
            </div>
            <div class="hiit-box">
              <div style="font-size: 13px; font-weight: 700;">🔥 Burpees Tabata-Timer starten (20s Vollgas / 10s Pause):</div>
              <div class="hiit-btns" style="grid-template-columns: 1fr;">
                <button class="hiit-start-btn" onclick="startIntervalTimer(4*60, 20, 10, 'Tabata Burpees')">4 Min. Tabata starten (8 Runden)</button>
              </div>
            </div>
          </div>
          <div class="exercise-card">
            <div class="tag-row"><span class="muscle-tag">HIIT Intervalltraining (Phase 3)</span></div>
            <div class="ex-title" style="margin-bottom: 8px;">Crosstrainer (20 Sek. Vollgas / 40 Sek. Langsam)</div>
            <div class="ex-meta">
              <span class="meta-badge">Belastung: <strong>20 Sec. Vollgas</strong></span>
              <span class="meta-badge">Erholung: <strong>40 Sec. Langsam</strong></span>
              <span class="meta-badge">Dauer: <strong>Siehe Wochenplan</strong></span>
            </div>
            <div class="hiit-box">
              <div style="font-size: 13px; font-weight: 700;">⏱ HIIT-Timer starten (20s Vollgas / 40s langsam):</div>
              <div class="hiit-btns cols-4">
                <button class="hiit-start-btn" onclick="startIntervalTimer(8*60, 20, 40, 'HIIT')">8 Min.</button>
                <button class="hiit-start-btn" onclick="startIntervalTimer(10*60, 20, 40, 'HIIT')">10 Min.</button>
                <button class="hiit-start-btn" onclick="startIntervalTimer(12*60, 20, 40, 'HIIT')">12 Min.</button>
                <button class="hiit-start-btn" onclick="startIntervalTimer(15*60, 20, 40, 'HIIT')">15 Min.</button>
              </div>
            </div>
          </div>
        `;
      }
    }
