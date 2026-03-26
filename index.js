var numberOfDrumButtons = document.querySelectorAll(".drum").length;

for (var i = 0; i < numberOfDrumButtons; i++) {

  document.querySelectorAll(".drum")[i].addEventListener("click", function() {

    var buttonInnerHTML = this.innerHTML;

    makeSound(buttonInnerHTML);

    buttonAnimation(buttonInnerHTML);

  });

}

document.addEventListener("keypress", function(event) {

  makeSound(event.key);

  buttonAnimation(event.key);

});


function makeSound(key) {
  switch (key) {
    case "w":
      var soundName = "crash";
      break;
    case "a":
      var soundName = "kick-bass";
      break;
    case "s":
      var soundName = "snare";
      break;
    case "d":
      var soundName = "tom-1";
      break;
    case "j":
      var soundName = "tom-2";
      break;
    case "k":
      var soundName = "tom-3";
      break;
    case "l":
      var soundName = "tom-4";
      break;
    default:
      console.log(key);
  }
  var soundfile = "./sounds/" + soundName + ".mp3";
  var sound = new Audio(soundfile);
  sound.play();
}


function buttonAnimation(currentKey) {

  var activeButton = document.querySelector("." + currentKey);

  activeButton.classList.add("pressed");

  setTimeout(function() {
    activeButton.classList.remove("pressed");
  }, 100);

}
