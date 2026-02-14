const container = document.querySelector("#container");
const windowSize = 640000;
let numberofDivs = 256;

function getWidthHeight(numberofDivs) {
    let sideLength = Math.sqrt(windowSize / numberofDivs);
    return sideLength + "px";
}

function createBoxes(numberofDivs) {
    for (let i = 0; i < numberofDivs; i++) {
        var newDiv = document.createElement("div");
        newDiv.id = 'box-${i}';
        newDiv.className="box";

        newDiv.style.height = getWidthHeight(numberofDivs);
        newDiv.style.width = getWidthHeight(numberofDivs);
        newDiv.style.opacity = 1.0;
        container.appendChild(newDiv);
    }
}

createBoxes(numberofDivs);

let boxes = document.querySelectorAll(".box");


function hoverBox() {
    boxes.forEach(box => {
        box.addEventListener("mouseenter", () => {
            if (box.style.backgroundColor == "") {
                const r = Math.floor(Math.random() * 256); // Random number between 0 and 255
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);
                box.style.backgroundColor = "rgb("+r+", "+g+", "+b+")";
            }
            
        
            else {
                console.log(box.style.opacity);
                if (box.style.opacity <= 1.0 && box.style.opacity >= 0) {
                    
                    box.style.opacity = +box.style.opacity - 0.1;
                }
            }
            
        });
    });
}

hoverBox();


const resetButton = document.querySelector("#reset");
resetButton.addEventListener("click", function (e)  {

    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    createBoxes(numberofDivs);
    boxes = document.querySelectorAll(".box");
    hoverBox();
});


const sizeButton = document.querySelector("#sizer");
sizeButton.addEventListener("click", function(e) {
    let numberofDivs = window.prompt("Enter number of boxes:", "256");

    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    createBoxes(numberofDivs);
    boxes = document.querySelectorAll(".box");
    hoverBox();
});

















/*
buttons.forEach((button) => {
    button.addEventListener("click", function (e)  {
        boxes.forEach(box => {
            box.style.backgroundColor = "white";
        });
    });
});
*/


