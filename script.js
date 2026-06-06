let charging = false;
let battery = 2;
let seconds = 0;
let timer;

function startCharging() {
    const sessionStatus = document.getElementById("sessionStatus");
    const batteryLevel = document.getElementById("batteryLevel");
    const sessionTimer = document.getElementById("sessionTimer");

    if (!sessionStatus || !batteryLevel || !sessionTimer) return;
    if (charging) return;

    charging = true;
    battery = 2;
    seconds = 0;

    sessionStatus.innerText = "Charging started";
    batteryLevel.innerText = battery + "%";
    sessionTimer.innerText = "00:00";

    timer = setInterval(() => {
        seconds++;
        battery++;

        let mins = String(Math.floor(seconds / 60)).padStart(2, "0");
        let secs = String(seconds % 60).padStart(2, "0");

        sessionTimer.innerText = `${mins}:${secs}`;
        batteryLevel.innerText = battery + "%";

        if (battery >= 100) {
            clearInterval(timer);
            charging = false;
            sessionStatus.innerText = "Charging complete ✅";
        }
    }, 1000);
}

function emergencyCharge() {
    const sessionStatus = document.getElementById("sessionStatus");

    if (sessionStatus) {
        sessionStatus.innerText = "Emergency free charge activated";
    }

    startCharging();
}

setInterval(() => {
    const temperature = document.getElementById("temperature");
    const occupancyElement = document.getElementById("occupancy");
    const freePortsElement = document.getElementById("freePorts");
    const waitTimeElement = document.getElementById("waitTime");

    if (!temperature || !occupancyElement || !freePortsElement || !waitTimeElement) return;

    const temp = 23 + Math.floor(Math.random() * 4);
    const occupancy = 20 + Math.floor(Math.random() * 40);
    const freePorts = 8 - Math.floor(occupancy / 15);

    temperature.innerText = temp + "°C";
    occupancyElement.innerText = occupancy + "%";
    freePortsElement.innerText = freePorts + " / 8";
    waitTimeElement.innerText = occupancy > 70 ? "8 min" : "0 min";
}, 3000);

function animateCounter(id, target, duration) {
    let element = document.getElementById(id);
    if (!element) return;

    let start = 0;
    let increment = target / (duration / 20);

    let counter = setInterval(() => {
        start += increment;

        if (start >= target) {
            element.innerText = target;
            clearInterval(counter);
        } else {
            element.innerText = Math.floor(start);
        }
    }, 20);
}

window.addEventListener("load", () => {
    animateCounter("podsCount", 25, 1200);
    animateCounter("usersCount", 1240, 1500);
    animateCounter("energyCount", 5600, 1700);
    animateCounter("co2Count", 2300, 1700);
});

function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
}