import React, { useState } from "react";
import ReactPlayer from "react-player";
import movieTrailer from "movie-trailer"; 

function Trailer() {

  const [video, setVideo] = useState("");
  const [url, setUrl] = useState("https://www.youtube.com/");

  function submitHandler()  {
    movieTrailer(video)
      .then((res) => {
        if (res) {
          setUrl(res);
        } else {
          alert("Trailer not found");
        }
      })
      .catch((err) => console.error("Error fetching trailer:", err));
  };

  return (
    <div>
      <h1>Movie Trailer</h1>
      <label>Search any Movie Trailer</label>
      <br /><br />
      <input
        type="text"
        onChange={(e) => setVideo(e.target.value)}
        placeholder="Enter movie name"
      />
      <br /><br />
      <button onClick={submitHandler}>Search Trailer</button>
      <br /><br />
      <ReactPlayer  src={url} controls={true} />
    </div>
  );
}

export default Trailer;
