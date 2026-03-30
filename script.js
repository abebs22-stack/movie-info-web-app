let main = document.getElementById("mainContainer")
let input = document.getElementById("input");
let search = document.getElementById("button");
let bigPoster = document.getElementById("empty");
let miniPoster = document.getElementById("mini");
let info = document.getElementById("infomore")
let loadingIcon = document.getElementById("loader");
let error = document.getElementById("error");
let end = document.getElementById("end");

const kingdom = "ea609d97";


const getMovieInfo = async(movieName) =>{
   try {
    let response = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=${kingdom}`)

    if (!response.ok){
        throw new Error("something went wrong, check the server or your network")
    }
    let data = await response.json();
    return data;
    
   } catch (error) {
    console.error(error);
    return null;
   } 
};
const showMovieInfo = (data)=>{
   if (data.Poster === "N/A" || !data.Poster){
    error.innerHTML = "";
    bigPoster.style.backgroundImage = `url("./images/noPoster.png")`;
    miniPoster.src = "./images/noPoster.png";
    miniPoster.style.display = "inline-block";
    miniPoster.style.boxShadow = "box-shadow: 19px 30px 20px #000000;"
    info.style.display = "inline-block";
    info.style.padding = "0 10px 0 28px";
    info.innerHTML = `<br><hr><h1><pre>  Title:  ${data.Title}</pre></h1><hr>

        <br><hr><h2><strong><pre>    Year:</strong>   ${data.Year}</pre></h2><hr>

        <br><hr><h2><strong><pre>    Genre:</strong>    ${data.Genre}</pre></h2><hr>

        <br><hr><h2><strong><pre>    Rating:</strong>    ${data.imdbRating}</pre></2h><hr>

        <br><hr><h3><strong>Plot:</strong>${data.Plot}</h3><hr>`
}else{
     error.innerHTML = "";
    bigPoster.style.backgroundImage = `url(${data.Poster})`;
    miniPoster.src = data.Poster;
    miniPoster.style.display = "inline-block";
    miniPoster.style.boxShadow = "box-shadow: 19px 30px 20px #000000;"
    info.style.display = "inline-block";
    info.style.padding = "0 10px 0 28px";
    info.innerHTML = `<br><hr><h1><pre>  Title:  ${data.Title}</pre></h1><hr>

        <br><hr><h2><strong><pre>    Year:</strong>   ${data.Year}</pre></h2><hr>

        <br><hr><h2><strong><pre>    Genre:</strong>    ${data.Genre}</pre></h2><hr>

        <br><hr><h2><strong><pre>    Rating:</strong>    ${data.imdbRating}</pre></2h><hr>

        <br><hr><h3><strong>Plot:</strong>${data.Plot}</h3><hr>`
}};
    

const showError = (message) =>{
    error.innerHTML = `
        <p style = "color:red; position: relative; left:787px; top:-33px; font-size:22px">${message}</P>`;

    
    
};

search.addEventListener("click",async(e)=>{
    e.preventDefault();

    let movieName = input.value.trim();

    if (!movieName){
        bigPoster.style.backgroundImage = `url()`;
        miniPoster.style.display = "none";
        info.style.display = "none";
        showError('place enter a movie name');
        return;
    }
    loadingIcon.style.display = "inline-block";
    try{
        const data = await getMovieInfo(movieName);
        
        if (data){
            showMovieInfo(data);
        }else{
            showError("movie not found. please check the movie name you entered.");
        }
    }catch(error){
        showError("something went wrong. try again later.");
    }finally{
        loadingIcon.style.display = "none";
        input.value ="";
    }});
