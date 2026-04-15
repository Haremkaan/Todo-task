// Fixed due date — change this to any ISO 8601 UTC string // 
const DUE_DATE = new Date('2026-04-18T18:00:00Z');

// Element references //
const card     = document.getElementById('todo-card');
const titleEl  = document.getElementById('todo-title');
const statusEl = document.getElementById('todo-status');
const timeEl   = document.getElementById('todo-time-remaining');
const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const editBtn  = document.getElementById('edit-btn');
const deleteBtn = document.getElementById('delete-btn');

 // Time Remaining //

function computeTimeRemaining() {
  const now    = Date.now();
  const diffMs = DUE_DATE.getTime() - now;
  const absMs  = Math.abs(diffMs);

  const totalMins = Math.round(absMs / 60_000);
  const totalHrs  = Math.round(absMs / 3_600_000);
  const totalDays = Math.round(absMs / 86_400_000);

  if (diffMs < 0) {
    if (totalMins < 2)  return { text: 'Due now!',                                                    cssClass: 'soon'   };
    if (totalHrs  < 1)  return { text: `Overdue by ${totalMins} minute${totalMins !== 1 ? 's' : ''}`, cssClass: 'overdue' };
    if (totalHrs  < 24) return { text: `Overdue by ${totalHrs} hour${totalHrs !== 1 ? 's' : ''}`,     cssClass: 'overdue' };
                        return { text: `Overdue by ${totalDays} day${totalDays !== 1 ? 's' : ''}`,    cssClass: 'overdue' };
  }

  if (totalMins < 2)   return { text: 'Due now!',                                                    cssClass: 'soon' };
  if (totalMins < 60)  return { text: `Due in ${totalMins} minute${totalMins !== 1 ? 's' : ''}`,     cssClass: 'soon' };
  if (totalHrs  < 24)  return { text: `Due in ${totalHrs} hour${totalHrs !== 1 ? 's' : ''}`,         cssClass: 'soon' };
  if (totalDays === 1) return { text: 'Due tomorrow',                                                 cssClass: 'ok'   };
                       return { text: `Due in ${totalDays} days`,                                     cssClass: 'ok'   };
}

function renderTimeRemaining() {
  if (!timeEl) return;
  const { text, cssClass } = computeTimeRemaining();
  timeEl.className = `time-remaining ${cssClass}`;
  timeEl.textContent = text;
}

renderTimeRemaining();
setInterval(renderTimeRemaining, 60_000);

// ─── Checkbox Toggle ──────────────────────────────────────────────

checkbox.addEventListener('change', function () {
  const isComplete = this.checked;

  card.classList.toggle('done', isComplete);
  titleEl.classList.toggle('strikethrough', isComplete);

  if (isComplete) {
    statusEl.textContent = 'Done';
    statusEl.setAttribute('aria-label', 'Status: Done');
    statusEl.className = 'badge status-done';
  } else {
    statusEl.textContent = 'In Progress';
    statusEl.setAttribute('aria-label', 'Status: In Progress');
    statusEl.className = 'badge status-inprogress';
  }
});

//  Edit Button //

editBtn.addEventListener('click', function () {
  console.log('edit clicked');
});

//  Delete Button //

deleteBtn.addEventListener('click', function () {
  alert('Delete clicked');
});