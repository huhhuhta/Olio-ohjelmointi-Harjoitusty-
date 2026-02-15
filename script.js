class Sensor {
    constructor(mittaustulos, aikaleima) {
        this.mittaustulos = mittaustulos;
        this.aikaleima = aikaleima;
    }
}

class SensorGroup {
    constructor(sensorit) {
        this.sensorit = sensorit;
    }

    static async lueTiedosto() {
        const response = await fetch('sensorit.json');
        const sensoritData = await response.json();
        const sensorit = sensoritData.map(s => new Sensor(s.mittaustulos, s.aikaleima));
        return new SensorGroup(sensorit);
    }

    laskePienin() {
        return Math.min(...this.sensorit.map(s => s.mittaustulos));
    }

    laskeSuurin() {
        return Math.max(...this.sensorit.map(s => s.mittaustulos));
    }

    laskeKeskiarvo() {
        const summa = this.sensorit.reduce((acc, s) => acc + s.mittaustulos, 0);
        return (summa / this.sensorit.length).toFixed(2);
    }

    haeSensorinTiedot(index) {
        return this.sensorit[index] || null;
    }
}

class SensorApp {
    constructor() {
        this.sensoriryhma = null;
    }

    async kaynnista() {
        this.sensoriryhma = await SensorGroup.lueTiedosto();
        console.log("Sensoriryhmä ladattu");
    }

    naytaYhteenveto() {
        if (!this.sensoriryhma) {
            alert("Sensorit eivät ole vielä ladattuja");
            return;
        }
        document.getElementById('tulokset').innerHTML = `
            <h2>Yhteenveto:</h2>
            <p>Pienin arvo: ${this.sensoriryhma.laskePienin()} °C</p>
            <p>Suurin arvo: ${this.sensoriryhma.laskeSuurin()} °C</p>
            <p>Keskiarvo: ${this.sensoriryhma.laskeKeskiarvo()} °C</p>
        `;
    }

    naytaSensorinTiedot() {
        if (!this.sensoriryhma) {
            alert("Sensorit eivät ole vielä ladattuja!");
            return;
        }
        let sensorIndex = prompt("Anna sensorin indeksi (0-3):");

        if (sensorIndex >= 0 && sensorIndex < this.sensoriryhma.sensorit.length) {
            const sensor = this.sensoriryhma.haeSensorinTiedot(sensorIndex);
            document.getElementById('tulokset').innerHTML = `
                <h2>Sensorin Tiedot:</h2>
                <p>Mittaustulos: ${sensor.mittaustulos} °C</p>
                <p>Aikaleima: ${sensor.aikaleima}</p>
            `;
        } else {
            alert("Virheellinen sensorin indeksi");
        }
    }
}

const sovellus = new SensorApp();
sovellus.kaynnista();

document.getElementById('yhteenveto-btn').addEventListener('click', () => sovellus.naytaYhteenveto());
document.getElementById('sensori-btn').addEventListener('click', () => sovellus.naytaSensorinTiedot());