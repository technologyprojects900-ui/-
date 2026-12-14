let current = 0;
const pages = document.querySelectorAll('.page');
const pageNum = document.getElementById('page-num');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// دالة إيقاف جميع الأصوات وإعادة الأزرار لحالتها الأصلية
function stopAllAudio(exceptAudio = null, exceptBtn = null) {
  document.querySelectorAll('audio').forEach(aud => {
    if (aud !== exceptAudio) {
      aud.pause();
      aud.currentTime = 0;
    }
  });

  document.querySelectorAll('.voice-btn').forEach(btn => {
    if (btn !== exceptBtn) {
      btn.classList.remove('playing');
      btn.querySelector('.icon').textContent = '▶';
      btn.querySelector('.label').textContent = 'استمع';
    }
  });
}

// التنقل بين الصفحات
function changePage(step) {
  stopAllAudio();

  pages[current].classList.remove('active');
  current += step;

  if (current < 0) current = 0;
  if (current >= pages.length) current = pages.length - 1;

  pages[current].classList.add('active');
  pageNum.textContent = (current + 1) + " / " + pages.length;

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === pages.length - 1;
}
function toggleAudio(audioId, btn) {
  const targetAudio = document.getElementById(audioId);
  const isPlaying = !targetAudio.paused;

  stopAllAudio(targetAudio, btn);

  if (isPlaying) {
    targetAudio.pause();
    btn.classList.remove('playing');
    btn.querySelector('.icon').textContent = '▶';
    btn.querySelector('.label').textContent = 'استمع';
  } else {
    targetAudio.play().catch(() => {
      alert('تأكد من وجود ملف الصوت في نفس مجلد المشروع وأن اسمه صحيح.');
    });
    btn.classList.add('playing');
    btn.querySelector('.icon').textContent = '❚❚';
    btn.querySelector('.label').textContent = 'إيقاف';

    targetAudio.onended = () => {
      btn.classList.remove('playing');
      btn.querySelector('.icon').textContent = '▶';
      btn.querySelector('.label').textContent = 'استمع';
    };
  }
}
document.addEventListener('contextmenu', function (e) {
  e.preventDefault();
});

document.addEventListener('dragstart', function (e) {
  e.preventDefault();
});
document.addEventListener('keydown', function (e) {
  if (
    e.key === 'F12' ||
    (e.ctrlKey && e.shiftKey && ['I', 'J', 'C', 'i', 'j', 'c'].includes(e.key)) ||
    (e.ctrlKey && ['U', 'u', 'S', 's'].includes(e.key))
  ) {
    e.preventDefault();
  }
});