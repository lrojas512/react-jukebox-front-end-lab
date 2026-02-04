const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/tracks`;


//Show all songs
const index = async () => {
    try {
       const res = await fetch(BASE_URL);
        return res.json(); 
    } catch (err) {
        console.log(err);
    }
};

//Add new Tracks

const create = async (trackData) => {
    try {
        const res = await fetch(BASE_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(trackData),
        });
        return res.json();
    } catch (err) {
        console.log(err);
    }
}

//Update

const update = async (trackId,trackData) => {
    try {
      const res = await fetch(`${BASE_URL}/${trackId}`, {
            method: "PUT",
            headers: { "Content-type": "application/json"},
            body: JSON.stringify(trackData),
        })
        return res.json();  
    } catch (err) {
        console.log(err);
    }
    
};

// Delete
const deleteTrack = async(trackId) => {
    try {
        const res = await fetch (`${BASE_URL}/${trackId}`, {
            method:"DELETE",
        });
        return res.json();
    } catch(err) {
        console.log(err);
    }
}

export {
    index,
    create,
    update,
    deleteTrack,
}