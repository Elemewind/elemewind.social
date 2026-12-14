/* Reusable controls. Subjects supply prompts, outcomes and a save callback. */
(function () {
  "use strict";

  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const result = (title, text) => `<strong>${escape(title)}</strong><p>${escape(text)}</p>`;

  let activitySerial=0;
  function classify(root, activity, initial, update) {
    const uid=++activitySerial;
    const choices = [...(initial ?? [])];
    root.innerHTML = `<div class="activity-stack">${activity.items.map((item, index) => `
      <div class="activity-item">
        <label for="classify-${uid}-${index}">${escape(item.prompt)}</label>
        <select id="classify-${uid}-${index}">
          <option value="">Choose a category</option>
          ${activity.categories.map((name, value) => `<option value="${value}">${escape(name)}</option>`).join("")}
        </select>
        <div class="activity-status" role="status"></div>
      </div>`).join("")}</div>`;
    root.querySelectorAll("select").forEach((select, index) => {
      const item = activity.items[index];
      const output = select.nextElementSibling;
      const show = () => {
        const value = select.value === "" ? null : Number(select.value);
        output.innerHTML = value === null ? "" : result(
          value === item.answer ? "That's it." : "Try a different category.",
          item.feedback[value]
        );
      };
      select.value = choices[index] ?? "";
      show();
      select.addEventListener("change", () => {
        choices[index] = select.value;
        update(choices);
        show();
      });
    });
  }

  function compare(root, activity, initial, update) {
    const options = activity.options;
    root.innerHTML = `<div class="activity-buttons" role="group" aria-label="${escape(activity.title)}">
      ${options.map(option => `<button type="button" aria-pressed="false">${escape(option.label)}</button>`).join("")}
    </div><div class="activity-output" role="status"></div>`;
    const buttons = [...root.querySelectorAll("button")];
    const output = root.querySelector(".activity-output");
    const show = index => {
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      const option = options[index];
      const layout = activity.flow ? "activity-flow" : activity.map ? "activity-map" : "";
      const diagram = activity.map && option ? `<div class="activity-landscape" aria-hidden="true">
        ${activity.map.map((sprite, i) => `<div class="landscape-tile ${option.cells[i][2] ? "in-view" : ""}">
          <span class="art art-${escape(sprite)}"></span></div>`).join("")}
      </div>` : "";
      output.innerHTML = option ? `${result(option.title, option.feedback)}
      ${diagram}
      <dl class="activity-diagram ${layout}">
        ${option.cells.map(([label, text, emphasis]) => `
          <div class="${emphasis ? "emphasis" : ""}"><dt>${escape(label)}</dt><dd>${escape(text)}</dd></div>`).join("")}
      </dl>` : "";
    };
    buttons.forEach((button, index) => button.addEventListener("click", () => {
      show(index);
      update(index);
    }));
    show(initial);
  }

  function allocate(root, activity, initial, update) {
    const uid=++activitySerial;
    const { total, plans } = activity;
    root.innerHTML = `<label for="activity-range-${uid}">${escape(activity.sliderLabel)}</label>
      <input type="range" id="activity-range-${uid}" min="0" max="${total}" step="1">
      <div class="activity-output" role="status"></div>`;
    const slider = root.querySelector("input");
    const output = root.querySelector(".activity-output");
    slider.value = initial ?? activity.start;
    const show = () => {
      const first = Number(slider.value);
      const amounts = [first, total - first];
      const outcomes = plans.map((plan, index) => plan.values[amounts[index]]);
      const net = outcomes.reduce((sum, [benefit, harm]) => sum + benefit - harm, 0);
      slider.setAttribute("aria-valuetext", plans.map((plan, index) => `${amounts[index]} for ${plan.name}`).join(", "));
      output.innerHTML = `<div class="allocation-bar" aria-hidden="true"><span style="width:${first / total * 100}%"></span></div>
        <dl class="activity-diagram">${plans.map((plan, i) => {
          const [benefit, harm, people, effect] = outcomes[i];
          return `<div><dt>${escape(plan.name)} · ${amounts[i]} credits</dt><dd>
            ${people} people reached · +${benefit} benefit · −${harm} harm<br>${escape(effect)}
          </dd></div>`;
        }).join("")}</dl><p><strong>Illustrative net welfare ${net}</strong> · ${outcomes.reduce((sum, row) => sum + row[2], 0)} people reached</p>`;
    };
    slider.addEventListener("input", () => {
      show();
      update(Number(slider.value));
    });
    show();
  }

  function branch(root, activity, initial, update) {
    let path = [...(initial ?? [])];
    const show = () => {
      const visited = [];
      let scene = activity.start;
      for (const index of path) {
        const option = activity.scenes[scene].options[index];
        visited.push(option);
        scene = option.next;
      }
      const current = activity.scenes[scene];
      root.innerHTML = `<div class="activity-path">
        ${visited.map(option => `<div class="activity-item">${result(option.label, option.feedback)}</div>`).join("")}
      </div><div class="activity-output" tabindex="-1">
        ${result(current.title, current.text)}
        ${current.options ? `<div class="activity-buttons">${current.options.map((option, index) =>
          `<button type="button" data-path="${index}">${escape(option.label)}</button>`).join("")}</div>` : ""}
      </div>${path.length ? '<button type="button" data-path="back">← Change last choice</button>' : ""}`;
    };
    root.addEventListener("click", event => {
      const button = event.target.closest("[data-path]");
      if (!button) return;
      path = button.dataset.path === "back" ? path.slice(0, -1) : [...path, Number(button.dataset.path)];
      update(path);
      show();
      root.querySelector(".activity-output").focus();
    });
    show();
  }

  const renderers = { classify, compare, allocate, branch };

  window.LoreActivities = {
    mount(root, activity, initial, update) {
      root.innerHTML = `<h3>${escape(activity.title)}</h3><p>${escape(activity.prompt)}</p>
        <div class="activity-controls"></div>`;
      renderers[activity.type](root.querySelector(".activity-controls"), activity, initial, update);
    }
  };
})();
