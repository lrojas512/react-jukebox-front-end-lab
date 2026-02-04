import {useState, useEffect} from "react"
import { useNavigate, useParams } from "react-router-dom"

const TrackForm = ({tracks =[], handleAddTrack, handleUpdateTrack }) => {
    const navigate = useNavigate()
    const { trackId } = useParams();

    const [formData, setFormData] = useState({
        title: "",
        artist: "",
        album: "",
        length: ""

    })

    useEffect(() =>{
        if(trackId && tracks.length) {
            const trackToEdit = tracks.find((t)=>t._id === trackId);
            if (trackToEdit) {
                setFormData(trackToEdit);
            }
        }
    }, [trackId,tracks])

    const handleChange = (e) => {
        setFormData({...formData,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = async (e) =>{
        e.preventDefault();
        if (trackId){
            await handleUpdateTrack(trackId,formData)

        } else{
            await handleAddTrack(formData)

        }
        navigate('/')
    }
  return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title
        <input 
        type="text"
        name="title"
        value={formData.title}
        onChange = {handleChange}
         />
         </label>
        <label htmlFor="artist">Artist
        <input 
        type="text"
        name="artist"
        value={formData.artist}
        onChange = {handleChange}
         />
         </label>
        <label htmlFor="album">Album
        <input 
        type="text"
        name="album"
        value={formData.album}
        onChange = {handleChange}
         />
         </label>
        <label htmlFor="length">Length
        <input 
        type="text"
        name="length"
        value={formData.length}
        onChange = {handleChange}
         />
         </label>

         <button type="submit">{trackId ? "Update Track" : "Add Track"}</button>
    </form>
  )
}

export default TrackForm