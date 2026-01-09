
import React, { useState, useEffect, useRef } from 'react';

const OrbitTap = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [combo, setCombo] = useState(0);
  const [message, setMessage] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  
  const gameStateRef = useRef({
    angle: 0,
    speed: 1,
    targetZoneStart: Math.PI * 0.25,
    targetZoneEnd: Math.PI * 0.45,
    animationId: null,
    planetRadius: 50,
    orbitRadius: 120,
    satelliteSize: 15,
    stars: [],
    animationState: 'orbiting', // 'orbiting', 'landing', 'flying_away'
    animationProgress: 0,
    animationStartTime: 0,
    satelliteX: 0,
    satelliteY: 0,
    zoneAnimationProgress: 0,
    newZoneStart: 0,
    newZoneEnd: 0,
    isZoneChanging: false
  });
  
  const [isLanding, setIsLanding] = useState(true);

  // Функция для генерации случайной позиции зеленой зоны
  const generateRandomZone = () => {
    const state = gameStateRef.current;
    const zoneSize = Math.PI * 0.2; // Размер зоны (примерно 36 градусов)
    const startAngle = Math.random() * (Math.PI * 2 - zoneSize);
    const endAngle = startAngle + zoneSize;
    
    return { start: startAngle, end: endAngle };
  };

  // Функция для запуска анимации смены зоны
  const startZoneChange = () => {
    const state = gameStateRef.current;
    const newZone = generateRandomZone();
    
    state.newZoneStart = newZone.start;
    state.newZoneEnd = newZone.end;
    state.isZoneChanging = true;
    state.zoneAnimationProgress = 0;
    state.zoneAnimationStartTime = Date.now();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const state = gameStateRef.current;
    
    // Генерируем звёзды один раз
    if (state.stars.length === 0) {
      for (let i = 0; i < 100; i++) {
        state.stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.3
        });
      }
    }
    
    // Анимация приземления
    setTimeout(() => setIsLanding(false), 1500);

    const drawPlanet = () => {
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, state.planetRadius);
      gradient.addColorStop(0, '#4a9eff');
      gradient.addColorStop(0.5, '#2563eb');
      gradient.addColorStop(1, '#1e40af');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, state.planetRadius, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath();
      ctx.arc(centerX - 15, centerY - 15, 20, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawOrbit = () => {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, state.orbitRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const drawTargetZone = () => {
      let zoneStart = state.targetZoneStart;
      let zoneEnd = state.targetZoneEnd;
      
      // Если идет анимация смены зоны
      if (state.isZoneChanging) {
        const currentTime = Date.now();
        const elapsed = currentTime - state.zoneAnimationStartTime;
        const duration = 800; // 0.8 секунды для смены зоны
        
        state.zoneAnimationProgress = Math.min(elapsed / duration, 1);
        
        // Плавный переход между старой и новой позицией зоны
        zoneStart = state.targetZoneStart + (state.newZoneStart - state.targetZoneStart) * state.zoneAnimationProgress;
        zoneEnd = state.targetZoneEnd + (state.newZoneEnd - state.targetZoneEnd) * state.zoneAnimationProgress;
        
        // Завершение анимации
        if (state.zoneAnimationProgress >= 1) {
          state.targetZoneStart = state.newZoneStart;
          state.targetZoneEnd = state.newZoneEnd;
          state.isZoneChanging = false;
          state.zoneAnimationProgress = 0;
        }
      }
      
      // Рисуем зону с эффектом пульсации
      const pulseIntensity = 1 + Math.sin(Date.now() * 0.005) * 0.1;
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 8 * pulseIntensity;
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 15 * pulseIntensity;
      ctx.beginPath();
      ctx.arc(centerX, centerY, state.orbitRadius, zoneStart, zoneEnd);
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const drawSatellite = () => {
      let x, y;
      
      if (state.animationState === 'orbiting') {
        x = centerX + Math.cos(state.angle) * state.orbitRadius;
        y = centerY + Math.sin(state.angle) * state.orbitRadius;
        state.satelliteX = x;
        state.satelliteY = y;
      } else if (state.animationState === 'landing') {
        // Анимация приземления - спутник движется к центру планеты
        const startX = state.satelliteX;
        const startY = state.satelliteY;
        const targetX = centerX;
        const targetY = centerY;
        
        x = startX + (targetX - startX) * state.animationProgress;
        y = startY + (targetY - startY) * state.animationProgress;
        
        // Добавляем эффект "покачивания" при приземлении
        const wobble = Math.sin(state.animationProgress * Math.PI * 4) * 3 * (1 - state.animationProgress);
        x += wobble;
      } else if (state.animationState === 'flying_away') {
        // Анимация улета - спутник движется за пределы экрана
        const startX = state.satelliteX;
        const startY = state.satelliteY;
        const direction = Math.atan2(state.satelliteY - centerY, state.satelliteX - centerX);
        const distance = 1000; // Расстояние улета
        
        x = startX + Math.cos(direction) * distance * state.animationProgress;
        y = startY + Math.sin(direction) * distance * state.animationProgress;
        
        // Добавляем вращение при улете
        const rotation = state.animationProgress * Math.PI * 8;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
      }
      
      if (state.animationState !== 'flying_away') {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(state.angle + Math.PI / 2);
      }
      
      // Изменяем размер спутника в зависимости от анимации
      let size = state.satelliteSize;
      if (state.animationState === 'landing') {
        size *= (1 - state.animationProgress * 0.3); // Уменьшаем при приземлении
      } else if (state.animationState === 'flying_away') {
        size *= (1 + state.animationProgress * 0.5); // Увеличиваем при улете
      }
      
      ctx.fillStyle = '#f59e0b';
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.rect(-size / 2, -size / 2, size, size);
      ctx.fill();
      
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-size / 2, -size / 2);
      ctx.lineTo(-size / 2 - 15, -size / 2 - 5);
      ctx.lineTo(-size / 2 - 15, -size / 2 + 5);
      ctx.fill();
      
      ctx.beginPath();
      ctx.moveTo(size / 2, -size / 2);
      ctx.lineTo(size / 2 + 15, -size / 2 - 5);
      ctx.lineTo(size / 2 + 15, -size / 2 + 5);
      ctx.fill();
      
      ctx.restore();
      ctx.shadowBlur = 0;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Рисуем статичные звёзды
      state.stars.forEach(star => {
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      
      drawOrbit();
      drawTargetZone();
      drawPlanet();
      drawSatellite();
      
      // Обработка анимаций
      if (state.animationState === 'landing') {
        const currentTime = Date.now();
        const elapsed = currentTime - state.animationStartTime;
        const duration = 1000; // 1 секунда для приземления
        
        state.animationProgress = Math.min(elapsed / duration, 1);
        
        if (state.animationProgress >= 1) {
          // Анимация приземления завершена, возвращаемся к орбите
          state.animationState = 'orbiting';
          state.animationProgress = 0;
          state.angle = 0; // Сбрасываем угол для нового витка
        }
      } else if (state.animationState === 'flying_away') {
        const currentTime = Date.now();
        const elapsed = currentTime - state.animationStartTime;
        const duration = 1500; // 1.5 секунды для улета
        
        state.animationProgress = Math.min(elapsed / duration, 1);
        
        if (state.animationProgress >= 1) {
          // Анимация улета завершена, возвращаемся к орбите
          state.animationState = 'orbiting';
          state.animationProgress = 0;
          state.angle = 0; // Сбрасываем угол для нового витка
        }
      } else {
        // Обычное движение по орбите
        state.angle += (0.02 * state.speed);
        if (state.angle > Math.PI * 2) {
          state.angle -= Math.PI * 2;
        }
      }
      
      state.animationId = requestAnimationFrame(animate);
    };

    if (gameStarted) {
      animate();
    }

    return () => {
      if (state.animationId) {
        cancelAnimationFrame(state.animationId);
      }
    };
  }, [gameStarted]);

  const handleTap = () => {
    if (!gameStarted) {
      setGameStarted(true);
      setMessage('Тапни когда спутник в зелёной зоне!');
      setTimeout(() => setMessage(''), 2000);
      return;
    }

    const state = gameStateRef.current;
    
    // Не позволяем тапать во время анимации
    if (state.animationState !== 'orbiting') {
      return;
    }
    
    let normalizedAngle = state.angle % (Math.PI * 2);
    
    if (normalizedAngle >= state.targetZoneStart && normalizedAngle <= state.targetZoneEnd) {
      const newScore = score + 10 + (combo * 5);
      const newCombo = combo + 1;
      setScore(newScore);
      setCombo(newCombo);
      setMessage(`🎯 Попал! +${10 + (combo * 5)} ${newCombo > 1 ? `(x${newCombo} комбо!)` : ''}`);
      
      state.speed += 0.15;
      setSpeed(state.speed);
      
      // Запускаем анимацию приземления
      state.animationState = 'landing';
      state.animationProgress = 0;
      state.animationStartTime = Date.now();
      
      // Запускаем смену зоны после небольшой задержки
      setTimeout(() => {
        startZoneChange();
      }, 500);
      
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.HapticFeedback.notificationOccurred('success');
      }
    } else {
      setCombo(0);
      setMessage('❌ Промах!');
      
      // Запускаем анимацию улета
      state.animationState = 'flying_away';
      state.animationProgress = 0;
      state.animationStartTime = Date.now();
      
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.HapticFeedback.notificationOccurred('error');
      }
    }
    
    setTimeout(() => setMessage(''), 1500);
  };

  const resetGame = () => {
    gameStateRef.current.speed = 1;
    gameStateRef.current.angle = 0;
    gameStateRef.current.animationState = 'orbiting';
    gameStateRef.current.animationProgress = 0;
    gameStateRef.current.isZoneChanging = false;
    gameStateRef.current.zoneAnimationProgress = 0;
    // Генерируем новую случайную зону при сбросе
    const newZone = generateRandomZone();
    gameStateRef.current.targetZoneStart = newZone.start;
    gameStateRef.current.targetZoneEnd = newZone.end;
    setScore(0);
    setSpeed(1);
    setCombo(0);
    setMessage('');
    setGameStarted(false);
  };

  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      tg.enableClosingConfirmation();
    }
  }, []);


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-white mb-2">🛰️ Orbit Tap</h1>
          <div className="flex justify-around text-white text-lg">
            <div className="bg-slate-700/50 rounded-lg px-4 py-2">
              <div className="text-sm opacity-70">Счёт</div>
              <div className="text-2xl font-bold">{score}</div>
            </div>
            <div className="bg-slate-700/50 rounded-lg px-4 py-2">
              <div className="text-sm opacity-70">Скорость</div>
              <div className="text-2xl font-bold">{speed.toFixed(1)}x</div>
            </div>
            <div className="bg-slate-700/50 rounded-lg px-4 py-2">
              <div className="text-sm opacity-70">Комбо</div>
              <div className="text-2xl font-bold">{combo}x</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            onClick={handleTap}
            className="w-full border-4 border-slate-700 rounded-2xl cursor-pointer shadow-2xl"
          />
          
          {!gameStarted && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl" onClick={handleTap}>
              <div className="text-center text-white">
                <div className="text-6xl mb-4">🌍</div>
                <div className="text-2xl font-bold mb-2">Orbit Tap</div>
                <div className="text-sm opacity-70 mb-4">Тапни для старта</div>
              </div>
            </div>
          )}
          
          {message && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-6 py-3 rounded-lg text-center font-bold text-lg shadow-lg">
              {message}
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={resetGame}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg"
          >
            🔄 Сброс
          </button>
        </div>

        <div className="mt-6 text-center text-white/60 text-sm">
          <p>💡 Тапай когда спутник в зелёной зоне</p>
          <p>Собирай комбо для больших очков!</p>
        </div>
      </div>
    </div>
  );
};

export default OrbitTap;