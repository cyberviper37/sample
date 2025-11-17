// Celsius → Fahrenheit
document.getElementById("celsius").addEventListener("input", function() {
    let c = parseFloat(this.value);
    if (isNaN(c)) {
        document.getElementById("fahrenheitResult").innerText = "";
        return;
    }
    let f = (c * 9/5) + 32;
    document.getElementById("fahrenheitResult").innerText = f.toFixed(2) + " °F";
});

// Km → Miles
document.getElementById("km").addEventListener("input", function() {
    let km = parseFloat(this.value);
    if (isNaN(km)) {
        document.getElementById("milesResult").innerText = "";
        return;
    }
    let miles = km * 0.621371;
    document.getElementById("milesResult").innerText = miles.toFixed(3) + " miles";
});

// Kg → Pounds
document.getElementById("kg").addEventListener("input", function() {
    let kg = parseFloat(this.value);
    if (isNaN(kg)) {
        document.getElementById("poundsResult").innerText = "";
        return;
    }
    let lbs = kg * 2.20462;
    document.getElementById("poundsResult").innerText = lbs.toFixed(3) + " lbs";
});
