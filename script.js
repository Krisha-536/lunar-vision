async function getMoonPhase() {
    const dateInput = document.getElementById("date").value;

    if (!dateInput) {
        alert("Please select a date.");
        return;
    }

    const apiKey = "aef476d57f9840ec81a83b01dc325863";

    try {
        const response = await fetch(
            `https://api.ipgeolocation.io/astronomy?apiKey=${apiKey}&date=${dateInput}`
        );

        const data = await response.json();

        let phase = data.moon_phase.toLowerCase();
        phase = phase
            .replaceAll("_", " ")
            .split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

        const illumination = Math.abs(data.moon_illumination_percentage);

        let score = 0;

        if (illumination > 75) score += 5;
        else if (illumination > 40) score += 3;
        else score += 1;

        if (phase.includes("Full")) score += 5;
        else if (phase.includes("Gibbous")) score += 4;
        else if (phase.includes("Quarter")) score += 3;
        else score += 2;

        let insightText = "";
        if (illumination > 75) {
            insightText = "Bright moonlight. Good visibility for observation.";
        } else if (illumination > 40) {
            insightText = "Moderate illumination. Balanced conditions.";
        } else {
            insightText = "Low illumination. Ideal for deep sky observation.";
        }

        document.getElementById("phaseCard").innerHTML = `Phase: ${phase}`;
        document.getElementById("illumCard").innerHTML = `Illumination: ${illumination}%`;
        document.getElementById("riseCard").innerHTML = `Moonrise: ${data.moonrise}`;
        document.getElementById("setCard").innerHTML = `Moonset: ${data.moonset}`;

        document.getElementById("insight").innerText =
            `Observation Score: ${score}/10 - ${insightText}`;

    } catch (error) {
        console.log(error);
        alert("Error fetching data. Check API key.");
    }
}

function showCompare() {
    document.getElementById("date2").style.display = "inline-block";
}

async function compareMoon() {
    const date1 = document.getElementById("date").value;
    const date2 = document.getElementById("date2").value;

    if (!date1 || !date2) {
        alert("Please select both dates.");
        return;
    }

    const apiKey = "aef476d57f9840ec81a83b01dc325863";

    try {
        const res1 = await fetch(`https://api.ipgeolocation.io/astronomy?apiKey=${apiKey}&date=${date1}`);
        const data1 = await res1.json();

        const res2 = await fetch(`https://api.ipgeolocation.io/astronomy?apiKey=${apiKey}&date=${date2}`);
        const data2 = await res2.json();

        const illum1 = Math.abs(data1.moon_illumination_percentage);
        const illum2 = Math.abs(data2.moon_illumination_percentage);

        let result = "";

        if (illum1 > illum2) {
            result = "First date has better moon visibility.";
        } else if (illum2 > illum1) {
            result = "Second date has better moon visibility.";
        } else {
            result = "Both dates have similar visibility.";
        }

        document.getElementById("insight").innerText = result;

    } catch (error) {
        console.log(error);
    }
}