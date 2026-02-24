const growButton = document.getElementById('clickBtn');
const container = document.getElementById('mouseoverImage');
const image = document.getElementById('image');
const images = ["Chicken egg.jpg", "chicken embryo.jpg", "chicken hatchling.jpg", "chick.jpg", "chicken.jpg"];

clickCounter = 0;
image.src = images[0];

growButton.addEventListener('click', function() {
    clickCounter++;

    if (clickCounter == 5){
        clickCounter = 0
    }
    image.src = images[clickCounter];
    container.appendChild(image);
    customFunction();
});

function mouseOverFunction(){
    if(clickCounter == 0){
        alert("Age: Egg");
    }
    else if(clickCounter == 1){
        alert("Age: Embryo");
    }
    else if(clickCounter == 2){
        alert("Age: Hatchling");
    }
    else if(clickCounter == 3){
        alert("Age: Chick");
    }
    else if(clickCounter == 4){
        alert("Age: Chicken");
    }
    
}

function customFunction(){
    console.log("Changed the picture");
}