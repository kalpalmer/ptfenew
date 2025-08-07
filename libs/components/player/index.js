import PropTypes from "prop-types";
 
export const Youtube = ({ embedId }) => (
  <div className="video-responsive rounded-xl h-full">
    <iframe
      src={`https://www.youtube.com/embed/${embedId}`}
      width="692"
      height="389"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      title="Embedded youtube"
      allowFullScreen
    />
  </div>
);
 
Youtube.propTypes = {
  embedId: PropTypes.string.isRequired
};
 
export default Youtube;