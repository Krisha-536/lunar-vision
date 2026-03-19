async function getMoonPhase() {
    const dateInput = document.getElementById("date").value;

    if (!dateInput) {
        document.getElementById("result").innerHTML = "Please select a date.";
        return;
    }

    const apiKey = "aef476d57f9840ec81a83b01dc325863";

    try {
        const response = await fetch(
            `https://api.ipgeolocation.io/astronomy?apiKey=${apiKey}&date=${dateInput}`
        );

        const data = await response.json();

        // FIX PHASE FORMATTING
        let phase = data.moon_phase.toLowerCase();

        phase = phase
            .replaceAll("_", " ")
            .split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

        // FIX ILLUMINATION
        const illumination = Math.abs(data.moon_illumination_percentage);

        document.getElementById("result").innerHTML = `
            <h2>${phase}</h2>
            <p>Illumination: ${illumination}%</p>
        `;

    } catch (error) {
        document.getElementById("result").innerHTML = "Error fetching data.";
        console.log(error);
    }
}
