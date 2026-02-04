import { Link} from "react-router-dom"

const TrackList = ({tracks=[],handlePlay,handleDelete}) => {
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
                    <h3>{track.title}</h3>
                    <p>{track.length}</p>
                    <p>{track.album}</p>
                    <p>{track.artist}</p>

                    <button onClick={() => handlePlay(track)}>
                      Play
                    </button>
                    <Link to={`/edit-track/${track._id}`}>
                      <button>Edit</button>
                    </Link>
                    <button onClick={() => handleDelete(track._id)}>
                      Delete
                    </button>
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