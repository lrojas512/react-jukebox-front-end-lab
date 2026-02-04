const NowPlaying = (props) => {
    if(!props.track) return null;

    return (
        <div className='now-playing'>
            <h2>Now Playing:</h2>
            <h3>{props.track.title}</h3>
            <p>Artist: {props.track.artist}</p>
        </div>

    )
};


export default NowPlaying;