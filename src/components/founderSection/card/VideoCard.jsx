import React from 'react'
import videoCard from './videoCard'

const VideoCard = () => {
  return (
    <video
      src={videoCard.video}
      controls
      className="w-full max-w-[600px] h-auto rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
    ></video>
  );
};



export default VideoCard