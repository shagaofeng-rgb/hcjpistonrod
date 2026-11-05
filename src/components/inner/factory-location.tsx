"use client";

import { Map, MapPin } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { Eyebrow, Photo, factoryPhoto } from "./primitives";

export function FactoryLocation() {
  const [showMap, setShowMap] = useState(false);
  return (
    <section className="section tight mist"><div className="wrap location-box">
      <div className="split">
        <Photo src={factoryPhoto("factory-exterior")} alt="Aerial view of the XIJIU factory" />
        <div className="location-copy">
          <Eyebrow>Factory location</Eyebrow><h2>Find us in Nantong</h2><p>{site.address}</p>
          <div className="actions">
            <button className="btn secondary" type="button" aria-expanded={showMap} aria-controls="factory-map" onClick={() => setShowMap(!showMap)}>
              <Map className="ico" aria-hidden="true" />{showMap ? "Hide map" : "Show map"}
            </button>
            <a className="text-link" href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer"><MapPin className="ico" aria-hidden="true" />Open in Google Maps</a>
          </div>
        </div>
      </div>
      <div id="factory-map" hidden={!showMap}>
        {showMap && <iframe title="XIJIU factory location" src={site.googleMapsEmbedUrl} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />}
      </div>
    </div></section>
  );
}
