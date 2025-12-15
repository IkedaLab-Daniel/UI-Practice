// elements
const sucessmodal = document.querySelector('#send-modal')
const submitButton = document.querySelector('#send')
const closeButton = document.querySelector('#close')
const musicNoteOn = document.querySelector('.note-stop')
const musicNoteOff = document.querySelector('.note-play')

// audios
const bgMusic = new Audio('Cherry.mp3')
const clickSound = new Audio('buttonclicksound.mp3')
var backgroundMusic = false

// functions
function openPage(evt, pageName) {
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tab-content");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }
  document.getElementById(pageName).style.display = "block";
  // click sound
  clickSound.play()
}

function toggleMusic(){
  if (backgroundMusic == false){
    bgMusic.play()
    backgroundMusic = true
    musicNoteOff.style.display = "block"
    musicNoteOn.style.display = "none"
  } else {
    bgMusic.pause()
    backgroundMusic = false
    musicNoteOff.style.display = "none"
    musicNoteOn.style.display = "block"
  }
}

// event listeners
submitButton.addEventListener("click", () => {
  sucessmodal.style.display = "block"
})

closeButton.addEventListener("click", () => {
  sucessmodal.style.display = "none"
})

musicNoteOn.addEventListener("click", toggleMusic)
musicNoteOff.addEventListener("click", toggleMusic)
