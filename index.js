function fetchColorScheme(hex, mode) {
    fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}&count=5`)
        .then((res) => res.json())
        .then((data) => console.log(data));
}

document.getElementById('generate-scheme-btn').addEventListener('click', () => {
    const selectedColorHex = document.getElementById('color').value.slice(1); // Using slice() to remove leading #
    const selectedMode = document.getElementById('scheme-mode').value;

    fetchColorScheme(selectedColorHex, selectedMode);
});
