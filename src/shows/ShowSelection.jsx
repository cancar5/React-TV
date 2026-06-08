import "./shows.css";

/** A navbar that allows users to choose between a list of shows */
export default function ShowSelection({shows, setSelectedShow, selectedShow}) {

  return (
  <nav className="shows">
      {shows.map((shows) => (
    <a className={"show" ? "selectedShow” : “shows":}
      key={shows.name}
      onClick={() => setSelectedShow(show)}>
{shows.name}
    </a>
      ))}
  </nav>
    )}


  // see pokemon example for ternary.
  // if isSelected condition is true I want to display “pokemon-item selected, when false say “pokemon-item