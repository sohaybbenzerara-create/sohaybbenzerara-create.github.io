function calculateLifespan() {
    const temp = parseFloat(document.getElementById('tempInput').value);
    const maxTemp = parseFloat(document.getElementById('materialSelect').value);
    const resultCard = document.getElementById('resultCard');
    
    if (isNaN(temp)) {
        alert("Please enter a valid temperature.");
        return;
    }

    resultCard.classList.remove('hidden', 'green', 'yellow', 'red', 'black');
    
    // Logic: Warning starts at 60% of max temp
    const warningThreshold = maxTemp * 0.6;
    let status, hours, zoneClass, advice;

    if (temp <= warningThreshold) {
        status = "Optimal";
        hours = "Continuous Operation";
        zoneClass = "green";
        advice = "Operating well within the material's thermal stability range.";
    } 
    else if (temp > warningThreshold && temp < maxTemp) {
        // Calculate remaining hours based on proximity to failure
        // Formula: (Max - Current) / (Rate factor)
        // This gives more hours for steel than for plastic
        const factor = maxTemp / 100; 
        const calculatedHours = (maxTemp - temp) * factor;
        
        status = "Warning: Thermal Stress";
        hours = calculatedHours.toFixed(1) + " Hours";
        zoneClass = "yellow";
        advice = "Material is approaching its softening/yield point.";
    } 
    else if (temp >= maxTemp && temp < maxTemp * 1.2) {
        status = "CRITICAL LIMIT";
        hours = "0.2 Hours";
        zoneClass = "red";
        advice = "Structural failure imminent. Immediate cooling required.";
    } 
    else {
        status = "DANGER: MELT/FAILURE";
        hours = "0 Hours";
        zoneClass = "black";
        advice = "Material limits exceeded. Permanent damage likely.";
    }

    document.getElementById('statusText').innerText = status;
    document.getElementById('hourDisplay').innerText = hours;
    document.getElementById('adviceText').innerText = advice;
    resultCard.classList.add(zoneClass);
}