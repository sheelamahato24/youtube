import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Play.css";

const API_KEY = "AIzaSyA8c7NK0krghZq6Ju1gl7YQrVnj-OsnMpw";

// ===== NUMBER FORMAT (K / M) =====
const formatNumber = (num) => {
  if (!num) return "0";
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(".0", "") + "M";
  if (num >= 1_000) return (num / 1_000).toFixed(1).replace(".0", "") + "K";
  return num.toString();
};

export default function Play( searchQuery) {
  const { id } = useParams();

  const [video, setVideo] = useState(null);
  const [channel, setChannel] = useState(null);

  const [apiComments, setApiComments] = useState([]);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loadingComments, setLoadingComments] = useState(false);

  // ===== LOCAL STORAGE =====
  const [liked, setLiked] = useState(JSON.parse(localStorage.getItem(`liked_${id}`)) || false);
  const [disliked, setDisliked] = useState(JSON.parse(localStorage.getItem(`disliked_${id}`)) || false);
  const [extraLikes, setExtraLikes] = useState(Number(localStorage.getItem(`extraLikes_${id}`)) || 0);

  const [subscribed, setSubscribed] = useState(JSON.parse(localStorage.getItem(`subscribed_${id}`)) || false);
  const [notification, setNotification] = useState(localStorage.getItem(`notification_${id}`) || "All");
  const [bellOpen, setBellOpen] = useState(false);

  const [myComment, setMyComment] = useState("");
  const [myComments, setMyComments] = useState(JSON.parse(localStorage.getItem(`myComments_${id}`)) || []);

  // ===== FETCH VIDEO & CHANNEL =====
  useEffect(() => {
    fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${id}&key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        const v = data.items[0];
        setVideo(v);

        fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${v.snippet.channelId}&key=${API_KEY}`)
          .then((res) => res.json())
          .then((data) => setChannel(data.items[0]));
      });
  }, [id]);

  // ===== FETCH COMMENTS =====
  useEffect(() => {
    setApiComments([]);
    setNextPageToken(null);
    fetchComments();
  }, [id]);

  const fetchComments = () => {
    if (loadingComments) return;

    setLoadingComments(true);

    let url = `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${id}&maxResults=10&key=${API_KEY}`;
    if (nextPageToken) url += `&pageToken=${nextPageToken}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setApiComments((prev) => [...prev, ...(data.items || [])]);
        setNextPageToken(data.nextPageToken || null);
        setLoadingComments(false);
      })
      .catch(() => setLoadingComments(false));
  };

  // ===== SAVE LOCAL STORAGE =====
  useEffect(() => {
    localStorage.setItem(`liked_${id}`, liked);
    localStorage.setItem(`disliked_${id}`, disliked);
    localStorage.setItem(`extraLikes_${id}`, extraLikes);
    localStorage.setItem(`subscribed_${id}`, subscribed);
    localStorage.setItem(`notification_${id}`, notification);
    localStorage.setItem(`myComments_${id}`, JSON.stringify(myComments));
  }, [liked, disliked, extraLikes, subscribed, notification, myComments, id]);

  // ===== LIKE / DISLIKE =====
  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setExtraLikes(extraLikes - 1);
    } else {
      setLiked(true);
      setExtraLikes(extraLikes + 1);
      if (disliked) setDisliked(false);
    }
  };

  const handleDislike = () => {
    if (disliked) {
      setDisliked(false);
    } else {
      setDisliked(true);
      if (liked) {
        setLiked(false);
        setExtraLikes(extraLikes - 1);
      }
    }
  };

  const handleSubscribe = () => {
    setSubscribed(!subscribed);
    setBellOpen(false);
  };

  // ===== ADD COMMENT =====
  const addComment = () => {
    if (!myComment.trim()) return;
    setMyComments([{ name: "You", text: myComment }, ...myComments]);
    setMyComment("");
  };

  if (!video || !channel) return null;

  const finalLikes = Number(video.statistics.likeCount) + extraLikes;
  const finalSubscribers = Number(channel.statistics.subscriberCount) + (subscribed ? 1 : 0);
  const totalComments = Number(video.statistics.commentCount);


    const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );


  return (
    <div className="play-container">
      <iframe
        className="video-frame"
        src={`https://www.youtube.com/embed/${id}`}
        title="YouTube video"
        allowFullScreen
      />

      <h2 className="video-title">{video.snippet.title}</h2>
      <div className="video-stats">{formatNumber(video.statistics.viewCount)} views</div>

      <div className="channel-row">
        <div className="channel-info">
          <img src={channel.snippet.thumbnails.default.url} className="channel-avatar" alt="" />
          <div>
            <b>{channel.snippet.title}</b>
            <p className="subscriber-count">{formatNumber(finalSubscribers)} subscribers</p>
          </div>
        </div>

        {/* ===== ACTION BUTTONS ===== */}
        <div className="action-buttons">
          <button
            onClick={handleLike}
          >
            👍 {formatNumber(finalLikes)}
          </button>
          <button
            onClick={handleDislike}
          >
            👎
          </button>

          <div className="subscribe-bell">
            {!subscribed ? (
              <button className="subscribe-btn" onClick={handleSubscribe}>
                Subscribe
              </button>
            ) : (
              <button className="subscribed-btn">
                Subscribed
                <span className="bell-icon" onClick={() => setBellOpen(!bellOpen)}>
                  🔔
                </span>
              </button>
            )}

            {subscribed && bellOpen && (
              <div className="bell-dropdown">
                <Option label="All" onClick={() => setNotification("All")} />
                <Option label="Personalized" onClick={() => setNotification("Personalized")} />
                <Option label="None" onClick={() => setNotification("None")} />
                <hr />
                <Option label="Unsubscribe" danger onClick={handleSubscribe} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="comments-section">
        <h3>{formatNumber(totalComments)} Comments</h3>
      </div>

      <div className="add-comment">
        <input
          value={myComment}
          onChange={(e) => setMyComment(e.target.value)}
          placeholder="Add a comment..."
        />
        <button onClick={addComment}>Comment</button>
      </div>

      {myComments.map((c, i) => (
        <div key={i} className="user-comment">
          <b>{c.name}</b>
          <p>{c.text}</p>
        </div>
      ))}

      {apiComments.map((item, i) => (
        <div key={i} className="user-comment">
          <b>{item.snippet.topLevelComment.snippet.authorDisplayName}</b>
          <p dangerouslySetInnerHTML={{ __html: item.snippet.topLevelComment.snippet.textDisplay }} />
        </div>
      ))}

      {nextPageToken && (
        <button className="load-more-btn" onClick={fetchComments}>
          {loadingComments ? "Loading..." : "Load more comments"}
        </button>
      )}
    </div>
  );
}

function Option({ label, onClick, danger }) {
  return (
    <div onClick={onClick} className={`option ${danger ? "danger" : ""}`}>
      {label}
    </div>
  );
}
