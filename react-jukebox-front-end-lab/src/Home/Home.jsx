import {Link} from "react-router-dom"
import TrackList from "./TrackList/TrackList";
import NowPlaying from "./NowPlaying/NowPlaying";


function Home ({
    tracks = [],
    handlePlay,
    playingTrack,
    handleDeleteTrack,
}) {
    console.log("Home tracks here",tracks)
    return (
        <>
            <Link to = "/add-track">
                <button>Add New Track</button>
            </Link>
            
            <TrackList 
            tracks = {tracks} 
            handlePlay={handlePlay}
            handleDeleteTrack={handleDeleteTrack}
            />

            <NowPlaying track={playingTrack}/>
        </>
    )
}

export default Home;