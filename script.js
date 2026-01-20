
// // GET THE BUTTON ELEMENT
// let button = document.getElementById("btn")
// // CREATE AN ARRAY CONTAINING ALL THE HEXADECIMAL NUMBER SYSTEM VALUES
// let hexaDecimalNumberSystem = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F']

// // GET ALL THE ELEMENTS FROM THE HTML FILE
// let firstColorBox = document.getElementById("first-color-box")
// let firstHexCode = document.getElementById("first-hex-code")

// let secondColorBox = document.getElementById("second-color-box")
// let secondHexCode = document.getElementById("second-hex-code")

// let thirdColorBox = document.getElementById("third-color-box")
// let thirdHexCode = document.getElementById("third-hex-code")

// // how do we get a random value from the hexaDecimalNumberSystem array
// // we can use Math.random() and Math.floor()
// function generateRandomNumber(){
//     let result = Math.floor(Math.random() * hexaDecimalNumberSystem.length);

//     return result;
// }
// console.log (generateRandomNumber());

// button.addEventListener("click", function() {
//     let hexCodeForFirstBox = "#";
//     // generate 6 random values from the hexaDecimalNumberSystem array
//     for ( let i=0; i<6; i++){
//         hexCodeForFirstBox +=hexaDecimalNumberSystem[generateRandomNumber() ]
//     }
//     // concatenate those values with the "#" to make a valid hex code
//     // set the background color of the firstColorBox to the generated hex code
    
//     firstColorBox.style.backgroundColor = hexCodeForFirstBox;
//     firstHexCode.textContent = hexCodeForFirstBox;

//     let hexCodeForSecondBox = "#";
// for (let i=0; i<6; i++){
//     hexCodeForSecondBox +=hexaDecimalNumberSystem[generateRandomNumber()]
// }
// secondColorBox.style.backgroundColor = hexCodeForSecondBox;
// secondHexCode.textContent = hexCodeForSecondBox;

// let hexCodeForThirdBox = "#";
// for (let i=0; i<6; i++){
//     hexCodeForThirdBox+=hexaDecimalNumberSystem[generateRandomNumber()]
// }
// thirdColorBox.style.backgroundColor = hexCodeForThirdBox;
// thirdHexCode.textContent = hexCodeForThirdBox 
// }


// )  



// BUTTON
const button = document.getElementById("btn");

// COLOR BOXES
const boxes = [
  {
    box: document.getElementById("first-color-box"),
    text: document.getElementById("first-hex-code"),
  },
  {
    box: document.getElementById("second-color-box"),
    text: document.getElementById("second-hex-code"),
  },
  {
    box: document.getElementById("third-color-box"),
    text: document.getElementById("third-hex-code"),
  },
  {
    box: document.getElementById("fourth-color-box"),
    text: document.getElementById("fourth-hex-code"),
  },
  {
    box: document.getElementById("fifth-color-box"),
    text: document.getElementById("fifth-hex-code"),
  },
];

// RANDOM NUMBER
function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// HSL → HEX
function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;

  const k = n => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = n =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

  return (
    "#" +
    [f(0), f(8), f(4)]
      .map(x => Math.round(255 * x).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

// HEX → RGB
function hexToRgb(hex) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

// CONTRAST TEXT COLOR
function getContrastColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128 ? "#000000" : "#FFFFFF";
}

// COPY TO CLIPBOARD
function copyColor(textEl, color) {
  navigator.clipboard.writeText(color);
  textEl.textContent = "Copied!";
  setTimeout(() => (textEl.textContent = color), 800);
}

// GENERATE TETRADIC PALETTE
button.addEventListener("click", () => {
  const baseHue = random(0, 359);
  const saturation = random(60, 80);
  const lightness = random(45, 60);

  const hues = [
    baseHue,
    (baseHue + 60) % 360,
    (baseHue + 180) % 360,
    (baseHue + 240) % 360,
    baseHue,
  ];

  const lightnessValues = [
    lightness,
    lightness,
    lightness,
    lightness,
    Math.min(lightness + 20, 85), // lighter variant
  ];

  boxes.forEach((item, index) => {
    const color = hslToHex(
      hues[index],
      saturation,
      lightnessValues[index]
    );

    item.box.style.backgroundColor = color;
    item.text.textContent = color;
    item.text.style.color = getContrastColor(color);

    item.box.onclick = () => copyColor(item.text, color);
  });
});



