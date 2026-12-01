let animFrameId = null;
let stageStartTime = 0;

function playAnimatedStage(enText, esText) {
  const stageBox = document.getElementById('movieStageWrap');
  stageBox.style.display = 'block';
  const canvas = document.getElementById('movieCanvas');
  const ctx = canvas.getContext('2d');

  const low = enText.toLowerCase();
  const sceneType = low.includes('volcan') ? 'volcano' :
                    low.includes('lab') ? 'lab' : 'jungle';
  const heroEmoji = low.includes('robot') ? '🤖' :
                    low.includes('director') ? '🎬' : '🧑‍🔬';
  const propEmoji = low.includes('dino') || low.includes('rex') ? '🦖' :
                    low.includes('bone') || low.includes('fossil') ? '🦴' : '🪨';
  const hasCamera = low.includes('camera') || low.includes('photo');
  const isRunning = low.includes('run') || low.includes('chase');

  // Extract spoken quote for speech bubble
  const quoteMatch = esText.match(/["«“](.*?)["»”]/);
  const bubbleText = quoteMatch ? quoteMatch[1] : esText.slice(0, 55) + "...";

  if (animFrameId) cancelAnimationFrame(animFrameId);
  stageStartTime = performance.now();

  function draw(now) {
    const t = (now - stageStartTime) / 1000;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Background
    if (sceneType === 'volcano') {
      ctx.fillStyle = '#3b0d11';
      ctx.fillRect(0, 0, 620, 220);
      ctx.fillStyle = '#5c2c16';
      ctx.beginPath(); ctx.moveTo(140, 220); ctx.lineTo(280, 60); ctx.lineTo(420, 220); ctx.fill();
      // Animated lava sparks
      ctx.font = '24px serif';
      ctx.fillText('🔥', 268, 55 - Math.abs(Math.sin(t * 4)) * 18);
      ctx.fillText('🌋', 265, 95);
    } else if (sceneType === 'lab') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 620, 220);
      ctx.font = '32px serif';
      ctx.fillText('🔬', 60, 165); ctx.fillText('🧪', 520, 165);
    } else {
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(0, 0, 620, 220);
      ctx.font = '44px serif';
      ctx.fillText('🌴', 40, 175); ctx.fillText('🌿', 510, 180);
    }

    // Ground strip
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 185, 620, 35);

    // 2. Animated Hero & Prop
    const bounce = Math.abs(Math.sin(t * 5)) * 8;
    const heroX = isRunning ? 140 + Math.sin(t * 2) * 50 : 180;
    ctx.font = '52px serif';
    ctx.fillText(heroEmoji, heroX, 175 - bounce);

    if (hasCamera) {
      ctx.font = '28px serif';
      ctx.fillText('📸', heroX + 42, 155 - bounce);
      if (Math.floor(t * 2) % 3 === 0) {
        ctx.fillStyle = 'rgba(255, 255, 220, 0.35)';
        ctx.beginPath(); ctx.arc(heroX + 65, 145, 28, 0, Math.PI * 2); ctx.fill();
      }
    }

    const propX = isRunning ? heroX + 160 : 410;
    ctx.font = propEmoji === '🦖' ? '64px serif' : '44px serif';
    ctx.fillText(propEmoji, propX, 175 - (propEmoji === '🦖' ? bounce * 0.6 : 0));

    // 3. Spanish Speech Bubble
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(70, 16, 480, 44, 12);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`💬 "${bubbleText}"`, 310, 43);
    ctx.textAlign = 'left';

    animFrameId = requestAnimationFrame(draw);
  }
  animFrameId = requestAnimationFrame(draw);
}
