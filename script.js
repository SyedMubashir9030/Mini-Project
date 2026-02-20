let currentLevel = 1;

/**
 * SOUND MANAGER
 * Browser policy requires a user gesture (click) to play sound.
 * checkAnswer() acts as that gesture.
 */
function playSound(id) {
    const sound = document.getElementById(id);
    if (sound) {
        sound.currentTime = 0; // Rewind to start
        sound.play().catch(e => console.log("Sound interaction blocked until first click."));
    }
}

function playTyping() {
    // Only play if not already playing to avoid overlapping "noise"
    const typing = document.getElementById('sfx-typing');
    if (typing.paused) {
        typing.volume = 0.2;
        typing.play().catch(() => {});
    }
}

/**
 * THE ENGINE: LOGIC [cite: 12]
 */
function checkAnswer() {
    const input = document.getElementById('user-input').value.trim();
    
    // Level 1 Logic [cite: 13, 14]
    if (currentLevel === 1 && input === "2026") {
        playSound('sfx-success');
        unlockLevel(2, "> POWER FAILURE: Connection unstable. Plug in your charger or verify battery flow to continue[cite: 17].");
        initBatteryLevel();
    } 
    // Level 4 Logic 
    else if (currentLevel === 4 && input.toUpperCase() === "GHOST_77") {
        playSound('sfx-success');
        showVictory();
    }
    else {
        // Denial Feedback 
        playSound('sfx-denied');
        const terminal = document.getElementById('terminal');
        terminal.classList.add('border-red-600', 'bg-red-950/20');
        setTimeout(() => {
            terminal.classList.remove('border-red-600', 'bg-red-950/20');
        }, 500);
    }
}

function unlockLevel(level, newRiddle) {
    currentLevel = level;
    document.getElementById('level-display').innerText = `Level ${level}: ${getLevelTitle(level)}`;
    document.getElementById('riddle').innerText = newRiddle;
    document.getElementById('user-input').value = "";
}

function getLevelTitle(level) {
    const titles = { 2: "Energy Sync", 3: "Kinetic Bypass", 4: "Deep Web" };
    return titles[level] || "Classified";
}

/**
 * THE SPECIALIST: HARDWARE & APIS [cite: 15, 16]
 */
function initBatteryLevel() {
    navigator.getBattery().then(function(battery) {
        const updateStatus = () => {
            const statusText = `Battery: ${Math.round(battery.level * 100)}% ${battery.charging ? '(Charging)' : '(Disconnected)'}`;
            document.getElementById('battery-status').innerText = statusText;
            
            // Level 2 Unlock Condition [cite: 17]
            if (battery.charging && currentLevel === 2) {
                playSound('sfx-beep');
                unlockLevel(3, "> ENCRYPTION DETECTED: Physically SHAKE the device to disrupt the firewall[cite: 17].");
                startAccelerometer();
            }
        };
        updateStatus();
        battery.addEventListener('chargingchange', updateStatus);
    });
}

function startAccelerometer() {
    const handleMotion = (event) => {
        let acc = event.accelerationIncludingGravity;
        let force = Math.abs(acc.x) + Math.abs(acc.y);

        // Level 3 Unlock Condition [cite: 17]
        if (force > 30 && currentLevel === 3) {
            playSound('sfx-success');
            window.removeEventListener('devicemotion', handleMotion);
            unlockLevel(4, "> SIGNAL INTERCEPTED: The bypass key is hidden in the YouTube static.");
        }
    };

    // Permission request for iOS devices
    if (typeof DeviceMotionEvent.requestPermission === 'function') {
        DeviceMotionEvent.requestPermission().then(state => {
            if (state === 'granted') window.addEventListener('devicemotion', handleMotion);
        });
    } else {
        window.addEventListener('devicemotion', handleMotion);
    }
}

function showVictory() {
    document.getElementById('game-content').innerHTML = `
        <div class="text-center py-10">
            <h2 class="text-4xl glow-green animate-bounce">ROOT ACCESS GRANTED</h2>
            <p class="text-sm opacity-70 mt-4 uppercase font-bold tracking-widest">System Overload Defeated.</p>
        </div>
    `;
    document.getElementById('threat-level').innerText = "● SYSTEM STABLE";
    document.getElementById('threat-level').className = "text-green-500 font-bold";
}