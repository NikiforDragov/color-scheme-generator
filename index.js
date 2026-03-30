function fetchColorScheme(hex, mode) {
    fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}&count=5`)
        .then((res) => res.json())
        .then((data) => {
            const colorsArr = data.colors;

            for (let i = 0; i < colorsArr.length; i++) {
                const color = colorsArr[i].hex.value;
                const container = document.getElementById(`container-${i}`);
                container.style.backgroundColor = color;
                container.innerHTML = `<span class="color-hex-span">${color}</span>`;
            }
        });
}

document.getElementById('generate-scheme-btn').addEventListener('click', () => {
    const selectedColorHex = document.getElementById('color').value.slice(1); // Using slice() to remove leading #
    const selectedMode = document.getElementById('scheme-mode').value;

    fetchColorScheme(selectedColorHex, selectedMode);
});
