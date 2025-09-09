let progress=document.getElementById("progress");
let song=document.getElementById("song");
let controlicon=document.getElementById("controlicon");

song.onloadedmetadata=function(){
    progress.max=song.onduration;
    progress.value=song.currentTime;

}

controlicon.addEventListener('click',function(){
    if(controlicon.classList.contains("fa-pause")){
        song.pause();
        controlicon.classList.remove("fa-pause");
        controlicon.classList.add("fa-play");
    }
    else{
        song.play();
        controlicon.classList.remove("fa-play");
        controlicon.classList.add("fa-pause");
    }
})

if(song.play()){
    setInterval(() => {
        progress.value=song.currentTime
        
    }, 500);
}
progress.onchange=function(){
    song.play();
    song.currentTime=progress.value;
    controlicon.classList.remove("fa-play");
    controlicon.classList.add("fa-pause");
}