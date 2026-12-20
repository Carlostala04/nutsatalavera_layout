import React from "react";
import Waze from "../assets/Waze";
import GoogleMaps from "../assets/GoogleMaps";
import "../styles/place-item.css";
export default function PlaceItem({
  place_type,
  place_name,
  place_address,
  place_schedule_day,
  place_schedule_time,
  place_map_waze,
  place_map_google,
}) {
  return (
    <article className="place-item-container">
      <div className="place-container">
        <p className="place-type-text">{place_type}</p>
        <h3 className="place-name-text">{place_name}</h3>
      </div>
      <div className="address-container">
        <p className="address-text">{place_address}</p>
      </div>
      <div className="schedule-container">
        <h6 className="schedule-day-text">{place_schedule_day}</h6>
        <p className="schedule-time-text">{place_schedule_time}</p>
      </div>
      <div className="map-container">
        <a className="map-icon" href={place_map_waze}>
          <Waze />
        </a>
        <a className="map-icon" href={place_map_google}>
          <GoogleMaps />
        </a>
      </div>
    </article>
  );
}
