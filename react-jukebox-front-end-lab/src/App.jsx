import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate} from 'react-router-dom'
import './App.css'
import * as trackService from './services/trackService'
import TrackForm from './TrackForm/TrackForm'
import Home from './Home/Home'
import NowPlaying from './Home/NowPlaying/NowPlaying'

function App() {
  const [tracks, setTracks] = useState([]);
  const [playingTrack, setPlayingTrack] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTracks = async () => {
      try {
      const fetchedTracks = await trackService.index();

      if (fetchedTracks.err) {
        throw new Error(fetchedTracks.err);
      }
      
      setTracks(fetchedTracks);
    } catch (err) {
      console.log(err);
    }
    };
    fetchTracks();
  }, []);

  const handleAddTrack = async (formData) => {
    const newTrack = await trackService.create(formData);
    setTracks((prevTracks) => [...prevTracks,newTrack]);
    navigate('/');
  };

  const handlePlay = (track) => {
    setPlayingTrack(track);
  }

  const handleUpdateTrack = async (trackId, formData) =>{
    try {
      const updatedTrack = await trackService.update(trackId,formData)

      setTracks((prevTracks) => 
        prevTracks.map((track) => 
          track._id === updatedTrack._id ? updatedTrack : track
    )
    );

    navigate('/')
      
    } catch (err) {
      console.log(err);
    }
  }
  

  const handleDeleteTrack = async(trackId) => {
    try{
      const deletedTrack = await trackService.deleteTrack(trackId);

      if(deletedTrack.err) {
        throw new Error(deletedTrack.err);
      }

      setTracks((prevTracks) => prevTracks.filter((track) => track._id !== trackId));

      if(playingTrack && playingTrack._id === trackId) {
        setPlayingTrack(null);
      } 
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
    <Routes>
      <Route path = "/"
        element = {
          <Home 
            tracks={tracks} 
            handlePlay={handlePlay} 
            playingTrack={playingTrack}
            handleDeleteTrack={handleDeleteTrack}
            />}
          />
      <Route path= "/add-track"
      element = {<TrackForm handleAddTrack = {handleAddTrack}/>}
      />

      <Route path= "/edit-track/:trackId"
       element = {
        < TrackForm 
        tracks={tracks} handleUpdateTrack={handleUpdateTrack}
        />
       }
      />
      </Routes>
    </>
  );
}
export default App
