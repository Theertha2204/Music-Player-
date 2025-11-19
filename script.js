let nowPlaying=document.querySelector(".nowPlaying");
let trackArt=document.querySelector(".trackArt")
let trackName=document.querySelector(".trackName")
let trackArtist=document.querySelector(".trackArtist")

let playPauseBtn=document.querySelector(".playPauseTrack")
let nextBtn=document.querySelector("nextTrack")
let prevBtn=document.querySelector("prevTrack")

let seekSlider=document.querySelector(".seekSlider")
let volumeSlider=document.querySelector(".volumeSlider")
let currentTime=document.querySelector(".currentTime")
let totalDuration=document.querySelector(".totalDuration")
let wave=document.querySelector(".wave")
let randomIcon=document.querySelector(".fa-random")
let currentTrack=document.createElement("audio")

let trackIndex=0;
let isPlaying=false;
let isRandom=false;
let updateTimer;

const musicList=[
    {
        img:"images/deep.jpg",
        name:"Deep Abstract",
        artist:"wid cards",
        music:"music/deep-abstract-ambient_snowcap-401656.mp3"
    }
    ,
     {
        img:"images/dream.jpg",
        name:"Dreams In Pattern",
        artist:"Alan Walker",
        music:"music/dreams-in-patterns-164484 (1).mp3"
    },
       {
        img:"images/hype.jpg",
        name:"hype-drill-music-438398",
        artist:"Ed Sheeran",
        music:"music/hype-drill-music-438398.mp3"
    }

]

loadTrack(trackIndex);
function loadTrack(trackIndex)
{
    clearInterval(updateTimer)
    reset();
     
    currentTrack.src=musicList[trackIndex].music;
    currentTrack.load();

    trackArt.style.backgroundImage= "url(" + musicList[trackIndex].img + ")" ;
    trackName.textContent=musicList[trackIndex].name;
    trackArtist.textContent=musicList[trackIndex].artist;


    nowPlaying.textContent="Playing Music" +(trackIndex + 1) + " of " + musicList.length;
    updateTimer=setInterval(setUpdate,1000);
    currentTrack.addEventListener('ended' ,nextTrack);
    random_bg_color();

}


function random_bg_color()
{
    let hex=['0','1','2','3','4','5','6','7','8','9','a','b','c','d','e'];
    let a;

    function populate(a)
    {
        for(let i=0;i<6;i++)
        {
            let x=Math.round(Math.random() *14);
            let y=hex[x];
            a+=y;
        }
        return a;
    }
    let color1=populate('0');
    let color2=populate('0');
    var angle='to right';

    let gradient='linear-gradient('+ angle + ',' +color1+ ',' + color2 + ')';
    document.body.style.background=gradient;
}
function reset(){
    currentTime.textContent="00:00"
    totalDuration.textContent="00:00"
    seekSlider.value=0
}
function randomTrack()
{
    isRandom ? pauseRandom() : playRandom();
}
function playRandom()
{
    isRandom=true;
    randomIcon.classList.add('randomActive');
}
function pauseRandom()
{
    isRandom=false
    randomIcon.classList.remove('randomActive')
}
function repeatTrack()
{
    let currentIndex=trackIndex
    loadTrack(currentIndex)
    playTrack()
}
function playPauseTrack()
{
    isPlaying ? PauseTrack() : playTrack()
}
function playTrack(){
    currentTrack.play()
    isPlaying=true
    trackArt.classList.add('rotate')
    wave.classList.add('loader')
    playPauseBtn.innerHTML='<i class="fa fa-pause-circle fa-5x"></i>'
}
function PauseTrack(){
    currentTrack.pause()
    isPlaying=false
    trackArt.classList.remove('rotate')
    wave.classList.remove('loader')
     playPauseBtn.innerHTML='<i class="fa fa-play-circle fa-5x"></i>'
}
function nextTrack()
{
    if(trackIndex<musicList.length -1 && isRandom=== false)
    {
        trackIndex==1;
    }
    else if(trackIndex< musicList.length-1 && isRandom === true)
    {
        let randomIndex=Number.parseInt(Math.random() * musicList.length)
        trackIndex=randomIndex
    }
    else{
        trackIndex=0
    }
    loadTrack(trackIndex)
    playTrack()
}
function prevTrack()
{
    if(trackIndex>0)
    {
        trackIndex -=1
    }
    else{
        trackIndex= musicList.length -1
    }
    loadTrack(trackIndex)
    playTrack()
}
 function seekTo()
 {
    let seekto=currentTrack.duration* (seekSlider.value/100)
    currentTrack.currentTime=seekto;
 }
 function setVolume()
 {
    currentTrack.volume=volumeSlider.value/100
 }
function setUpdate()
{
    let seekPosition=0;
    if(!isNaN(currentTrack.duration))
    {
        seekPosition=currentTrack.currentTime*(100/currentTrack.duration)
        seekSlider.value=seekPosition

        let currentMinutes=Math.floor(currentTrack.currentTime/60)
        let currentSecond=Math.floor(currentTrack.currentTime- currentMinutes*60)
        let durationMinute =Math.floor(currentTrack.duration/60)
        let durationSecond=Math.floor(currentTrack.duration-durationMinutes*60)

        if(currentSecond<10)
        {
            currentSecond="0" + currentSecond
        }
        if(durationSecond<10)
        {
            durationSecond="0" + durationSecond
        }
           if(currentMinutes<10)
        {
            currentMinutes="0" +currentMinutes
        }
             if(durationMinutes<10)
        {
           durationMinutes="0" +durationMinutes
        }


        currentTime.textContent=currentMinutes+ ":" + currentSecond
        totalDuration.textContent=durationMinute + ":" + durationMinute
    }
}







