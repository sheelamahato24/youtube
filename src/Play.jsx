import React from "react";
import { useParams } from "react-router-dom";

export default function Play() {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <iframe
        width="700px"
        height="450"
        src={`https://www.youtube.com/embed/${id}`}
        title="YouTube video player"
        frameBorder="0"
        allowFullScreen
      ></iframe>
    </div>
  );
}
