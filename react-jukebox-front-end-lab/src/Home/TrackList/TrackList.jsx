import { Link} from "react-router-dom"

const TrackList = ({tracks=[],handlePlay,handleDeleteTrack}) => {
  return (
        <div className="sidebar-container"> 
          <h1>Track List</h1>
          <div className="list-container">
            {!tracks.length ? (
              <h2>No Tracks Avaliable!</h2>
            ) : (
              <ul>
              {tracks.map((track) => {
                return (
                  <li key={track._id}>
                    <div className="track-info">
                      <h3>{track.title}</h3>
                      <p>{track.length} minutes</p>
                      <p>Album: {track.album}</p>
                      <p>By {track.artist}</p>
                    </div>
                    
                    <div className="track-actions">
                      <button onClick={() => handlePlay(track)}>
                      Play
                    </button>
                    <Link to={`/edit-track/${track._id}`}>
                      <button>Edit</button>
                    </Link>
                    <button onClick={() => handleDeleteTrack(track._id)}>
                      Delete
                    </button>
                    </div>
                  </li>
                );
              })}
          </ul>
            )}
          </div>
        </div>
        
  )
}

export default TrackList;