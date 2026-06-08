import "./shows.css";
import "./data.js";
import { useState } from "react";
import EpisodeList from "../episodes/EpisodeList.jsx";
import EpisodeDetails from "../episodes/EpisodeDetails.jsx";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({ show, episode }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  if ((!show, episode)) {
    //if not selected we want to do this otherwise
    return (
      <section className="show-details">
        <p>Select a show to learn more.</p>
      </section>
    );
  }

  return (
    <div className="show-details">
      <Header>{show}</Header>
      <EpisodeList
        selectedEpisode={selectedEpisode}
        setSelectedEpisode={setSelectedEpisode}
        name={show.name}
        genre={show.genre}
        episodes={show.episodes}
      />

      <EpisodeDetails
        episode={selectedEpisode}
        number={episode.number}
        title={episode.title}
        description={episode.description}
      />
    </div>
  );
}
