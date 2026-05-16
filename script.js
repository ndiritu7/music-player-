const songs = [

{
    title: "WAIT FOR U",
    artist: "Future ft. Drake & Tems",
    file: "song1.mp3",
    cover: "cover1.jpg"
},

{
    title: "Heart & Mind",
    artist: "Kodak Black",
    file: "song2.mp3",
    cover: "cover2.jpg"
},

{
    title: "California Breeze",
    artist: "Lil Baby",
    file: "song3.mp3",
    cover: "cover3.jpg"
},

{
    title: "Sharing Locations",
    artist: "Meek Mill",
    file: "song4.mp3",
    cover: "cover4.jpg"
},

{
    title: "Alert",
    artist: "Lil Maina",
    file: "song5.mp3",
    cover: "cover5.jpg"
}

];

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");

const nextBtn = document.getElementById("next");

const prevBtn = document.getElementById("prev");

const title = document.getElementById("song-title");

const artist = document.getElementById("artist");

const cover = document.querySelector(".cover");

const progress = document.getElementById("progress");

let currentSong = 0;

let isPlaying = false;

function loadSong(song){

    title.textContent = song.title;

    artist.textContent = song.artist;

    audio.src = song.file;

    cover.src = song.cover;

}

loadSong(songs[currentSong]);

playBtn.addEventListener("click", () => {

    if(isPlaying){

        audio.pause();

        playBtn.textContent = "▶";

        isPlaying = false;

    }

    else{

        audio.play();

        playBtn.textContent = "⏸";

        isPlaying = true;

    }

});

nextBtn.addEventListener("click", () => {

    currentSong++;

    if(currentSong > songs.length - 1){

        currentSong = 0;

    }

    loadSong(songs[currentSong]);

    audio.play();

    playBtn.textContent = "⏸";

    isPlaying = true;

});

prevBtn.addEventListener("click", () => {

    currentSong--;

    if(currentSong < 0){

        currentSong = songs.length - 1;

    }

    loadSong(songs[currentSong]);

    audio.play();

    playBtn.textContent = "⏸";

    isPlaying = true;

});

audio.addEventListener("timeupdate", () => {

    progress.max = audio.duration;

    progress.value = audio.currentTime;

});

progress.addEventListener("input", () => {

    audio.currentTime = progress.value;

});