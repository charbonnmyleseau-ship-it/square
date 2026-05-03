const main = document.createElement("div");
main.id = "main";
main.style.display = "flex";
main.style.flexWrap = "wrap";
main.style.width = "1280px"; 
main.style.height = "1280px";
document.body.appendChild(main);

function colourselector() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);
    return `rgb(${red}, ${green}, ${blue})`;
}

function createGrid(squaresPerSide) {
    main.innerHTML = "";

    const totalSquares = squaresPerSide * squaresPerSide;
    const slotSize = 1280 / squaresPerSide;
    // Using 8px margin and 2px border from your source code
    const margin = 8; 
    const borderThickness = 2;
    // Subtracting margin (16px total) and border (4px total) from the slot
    const finalSize = slotSize - (margin * 2) - (borderThickness * 2);

    let count = 0;
    while (count < totalSquares) {
        const one = document.createElement("div");
        one.classList.add("squares");
        
        // Initial Transparent Style
        one.style.width = `${finalSize}px`;
        one.style.height = `${finalSize}px`;
        one.style.margin = `${margin}px`;
        one.style.border = `${borderThickness}px solid black`; 
        one.style.backgroundColor = "transparent";
        one.style.boxSizing = "border-box";
        
        one.isLocked = false;

        // Hover Preview
        one.addEventListener("mouseenter", () => {
            if (!one.isLocked) {
                one.style.backgroundColor = colourselector();
                one.style.opacity = "0.5";
            }
        });


        // Reset to Transparent on  Click[cite: 5]
        one.addEventListener("click", () => {
            one.isLocked = false;
            one.style.backgroundColor = "transparent";
            one.style.opacity = "1";
        });

        main.appendChild(one);
        count++;
    }
}

const btn = document.querySelector('#btn');
btn.addEventListener('click', () => {
    let userInput = prompt("Enter squares per side (max 100):");
    if (userInput === null) return;

    let grid = Number(userInput);
    if (!isNaN(grid) && grid >= 1 && grid <= 100) {
        createGrid(grid);
    } else {
        alert("Please enter a valid number between 1 and 100.");
    }
});
//center button content

// This selects the div that wraps your button
const header = document.querySelector('div');
header.style.display = "flex";
header.style.justifyContent = ""; // This centers it horizontally
header.style.alignItems = "center";      // This centers it vertically (if the div has height)
header.style.padding = "20px";
           // Adds some breathing room above the grid
createGrid(16);