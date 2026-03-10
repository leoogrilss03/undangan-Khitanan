function openInvitation(){
  document.getElementById("cover").style.display = "none";
  document.getElementById("content").style.display = "block";

  // Putar musik
  var audio = document.getElementById("music");
  audio.currentTime = 0;
  audio.play().catch(function(err){
    console.log("Musik tidak bisa otomatis diputar:", err);
  });
}

// COUNTDOWN
var eventDate = new Date("Aug 10, 2026 09:00:00").getTime();
setInterval(function(){
  var now = new Date().getTime();
  var distance = eventDate - now;
  var days = Math.floor(distance/(1000*60*60*24));
  var hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
  var minutes = Math.floor((distance%(1000*60*60))/(1000*60));
  var seconds = Math.floor((distance%(1000*60))/1000);
  document.getElementById("timer").innerHTML =
    days+" Hari "+hours+" Jam "+minutes+" Menit "+seconds+" Detik";
},1000);

// Tombol mute/unmute
var muteBtn = document.getElementById("mute-btn");
var music = document.getElementById("music");
muteBtn.addEventListener("click", function(){
  if(music.paused){
    music.play();
    muteBtn.textContent = "🔊";
  } else {
    music.pause();
    muteBtn.textContent = "🔇";
  }
});