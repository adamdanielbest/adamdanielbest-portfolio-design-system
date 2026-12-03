function formatDates(entry) {
  if (entry.start === entry.end) return String(entry.start);
  const end = entry.current ? 'Present' : entry.end;
  return `${entry.start} – ${end}`;
}

function renderTimeline(entries) {
  return entries.map((entry, i) => {
    const current = i === 0 ? ' timeline-item--current' : '';
    const dates = formatDates(entry);
    const company = entry.company.replace(/&/g, '&amp;');
    const title = entry.title.replace(/&/g, '&amp;');
    return `<li class="timeline-item${current}">
        <span class="timeline-item__icon" aria-hidden="true"></span>
        <div class="timeline-item__body">
          <span class="timeline-item__company">${company}</span>
          <span class="timeline-item__meta">${title} · ${dates}</span>
        </div>
      </li>`;
  }).join('\n      ');
}

export async function loadTimeline() {
  const res = await fetch('/data/career.json');
  const entries = await res.json();
  const html = renderTimeline(entries);
  document.querySelectorAll('.js-timeline').forEach(ol => {
    ol.innerHTML = html;
  });
}
