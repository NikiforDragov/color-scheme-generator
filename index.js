document.getElementById('generate-scheme-btn').addEventListener('click', () => {
    const selectedColorHex = document.getElementById('color').value.slice(1); // Using slice() to remove leading #
    const selectedMode = document.getElementById('scheme-mode').value;

    fetch(
        `https://www.thecolorapi.com/scheme?hex=${selectedColorHex}&mode=${selectedMode}&count=5`,
    )
        .then((res) => res.json())
        .then((data) => console.log(data));
});
