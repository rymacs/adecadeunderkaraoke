(() => {
  const canvas = document.getElementById('Doodle');
  const ctx = canvas.getContext('2d');
  const toggleBtn = document.getElementById('DoodleToggle');
  const toggleText = document.getElementById('DoodleToggleText');
  const musicHint = document.getElementById('DoodleMusicHint');
  const clearBtn = document.getElementById('DoodleClear');

  let doodleEnabled = false;
  let audio = null;
  let strokes = []; // Each stroke is a list of points, kept so resizing can redraw them
  let activePointer = null;

  toggleBtn.addEventListener('click', () => {
    doodleEnabled = !doodleEnabled;
    activePointer = null;

    if (!audio) {
      audio = new Audio('music/fat-lip.mp3');
      audio.volume = 0.5;
    }

    if (doodleEnabled) {
      // Doodling still works if the browser blocks playback
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }

    canvas.classList.toggle('drawable--active', doodleEnabled);
    clearBtn.hidden = !doodleEnabled;
    toggleBtn.classList.toggle('doodle-button--active', doodleEnabled);
    toggleText.textContent = doodleEnabled ? 'Turn off doodle mode' : 'Turn on doodle mode';
    musicHint.hidden = doodleEnabled;
  });

  clearBtn.addEventListener('click', () => {
    strokes = [];
    activePointer = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  function drawSegment(from, to) {
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }

  function drawDot(point) {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  function resizeCanvas() {
    const { width, height } = canvas.getBoundingClientRect();
    const scale = window.devicePixelRatio || 1;
    const bitmapWidth = Math.round(width * scale);
    const bitmapHeight = Math.round(height * scale);
    if (canvas.width === bitmapWidth && canvas.height === bitmapHeight) {
      return;
    }

    // Changing the size clears the canvas and resets its context
    canvas.width = bitmapWidth;
    canvas.height = bitmapHeight;
    ctx.scale(scale, scale);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = 3;

    strokes.forEach(points => {
      if (points.length === 1) {
        drawDot(points[0]);
      }
      for (let i = 1; i < points.length; i++) {
        drawSegment(points[i - 1], points[i]);
      }
    });
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  canvas.addEventListener('pointerdown', event => {
    if (!doodleEnabled || activePointer !== null || event.button !== 0) {
      return;
    }
    activePointer = event.pointerId;
    canvas.setPointerCapture(event.pointerId);
    strokes.push([{ x: event.clientX, y: event.clientY }]);
  });

  canvas.addEventListener('pointermove', event => {
    if (event.pointerId !== activePointer) {
      return;
    }
    const points = strokes[strokes.length - 1];
    const point = { x: event.clientX, y: event.clientY };
    drawSegment(points[points.length - 1], point);
    points.push(point);
  });

  function stopDrawing(event) {
    if (event.pointerId === activePointer) {
      activePointer = null;
      const points = strokes[strokes.length - 1];
      if (points.length === 1) {
        drawDot(points[0]);
      }
    }
  }
  canvas.addEventListener('pointerup', stopDrawing);
  canvas.addEventListener('pointercancel', stopDrawing);
})();
