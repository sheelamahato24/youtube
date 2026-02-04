import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";  // ADD THIS

export default function Videos(searchQuery) {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetchVideos();
  }, [searchQuery]);

  async function fetchVideos() {
    const API_KEY = "AIzaSyA8c7NK0krghZq6Ju1gl7YQrVnj-OsnMpw";
    const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=IN&maxResults=20&key=${API_KEY}`;
    
    const res = await fetch(url);
    const data = await res.json();
    setVideos(data.items);
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
      {videos.map((video) => (
        <div 
          key={video.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "10px",
            cursor: "pointer"
          }}
        >

          <Link to={`/watch/${video.id}`}>
            <img 
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
              style={{ width: "100%", borderRadius: "8px" }}
            />
          </Link>

          <h4 style={{ marginTop: "10px" }}>
            {video.snippet.title.length > 50
              ? video.snippet.title.slice(0, 50) + "..."
              : video.snippet.title}
          </h4>

          <p style={{ color: "gray", fontSize: "14px" }}>
            {video.snippet.channelTitle}
          </p>

          <p style={{ fontSize: "13px", color: "#555" }}>
            {video.statistics?.viewCount} views
          </p>
        </div>
      ))}
    </div>
  );
}