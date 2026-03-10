document.addEventListener('DOMContentLoaded', () => {
  // Set Date
  const dateSpan = document.querySelector('.date-picker span');
  if (dateSpan) {
    const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    dateSpan.textContent = today;
  }

  // Generate Mock Chart Data (Weekly Attendance)
  const chartContainer = document.getElementById('attendanceChartContainer');
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const values = [75, 82, 90, 85, 95, 60]; // percentages
  
  if (chartContainer) {
    days.forEach((day, index) => {
      const wrap = document.createElement('div');
      wrap.className = 'bar-wrap';
      
      const bar = document.createElement('div');
      bar.className = 'bar';
      
      // Animate height on load
      setTimeout(() => {
        bar.style.height = `${values[index]}%`;
      }, 300 * index);
      
      const label = document.createElement('div');
      label.className = 'bar-label';
      label.textContent = day;
      
      wrap.appendChild(bar);
      wrap.appendChild(label);
      chartContainer.appendChild(wrap);
    });
  }

  // Simulate AI Real-time Detection
  const aiToggles = document.querySelectorAll('.ai-toggle');
  aiToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      if(btn.style.boxShadow === 'none') {
        btn.style.boxShadow = 'var(--glow-purple)';
        btn.style.background = 'rgba(155, 81, 224, 0.1)';
      } else {
        btn.style.boxShadow = 'none';
        btn.style.background = 'transparent';
      }
    });
  });

  // Random Data Pulse simulation
  setInterval(() => {
    // Randomly update the total present count
    const totalPresentEl = document.querySelector('.glowing-green h2');
    if (totalPresentEl) {
      let current = parseInt(totalPresentEl.textContent.replace(',', ''));
      // Randomly fluctuation +/- 2
      let newCount = current + Math.floor(Math.random() * 5) - 2;
      if (newCount > 4000) newCount = 4000; // max threshold
      totalPresentEl.textContent = newCount.toLocaleString();
    }
  }, 4000);
});
