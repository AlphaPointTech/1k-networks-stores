import React from "react";
import styled from "styled-components";
import { Map, TileLayer, Marker, Popup } from "react-leaflet";

import { Grid, Container } from "@material-ui/core";

import colors from "../../configs/colors";

import PresenceContent from "../../assets/content/PresenceContent";

const Presence = () => {
  return (
    <Holder>
      <Header>
        <Heading>Presence</Heading>
        <Divider />
      </Header>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <p>We aim to cover the entire Haryana by end of this year.</p>
        </Grid>
        <Grid item xs={12} md={8}>
          <MapHolder>
            <StyledMap
              center={[28.37589406, 76.83090895]}
              zoom={10}
              zoomControl={false}
            >
              <TileLayer
                attribution='&amp;copy <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {(() => {
                return PresenceContent.locations.map((location, index) => {
                  return (
                    <Marker position={location.latLng} key={index}>
                      <Popup>{location.name}</Popup>
                    </Marker>
                  );
                });
              })()}
            </StyledMap>
          </MapHolder>
        </Grid>
      </Grid>
    </Holder>
  );
};

export default Presence;

const Holder = styled(Container)`
  padding-top: 50px;
  padding-bottom: 50px;
`;

const Header = styled.div`
  margin-bottom: 20px;
`;

const Heading = styled.h3`
  font-size: 30px;
  line-height: 1px;
`;

const MapHolder = styled.div`
  width: 100%;
  height: 400px;
`;

const StyledMap = styled(Map)`
  width: 100%;
  height: 100%;
`;

const Divider = styled.div`
  background-color: ${colors.secondary};
  height: 5px;
  width: 60px;
  display: block;
`;
