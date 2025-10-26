import React from 'react';
import GoogleMapReact from 'google-map-react';
export default function SimpleMap() {
  const location = {
    lat: 47.918199,
    lng: 106.91755,
  };
  const defaultProps = {
    center: location,
    zoom: 11,
  };

  return (
    // Important! Always set the container height explicitly
    <div style={{ height: '400px', width: '100%' }}>
      <GoogleMapReact
        bootstrapURLKeys={{ key: '' }}
        defaultCenter={defaultProps.center}
        defaultZoom={defaultProps.zoom}
        yesIWantToUseGoogleMapApiInternals
        onGoogleApiLoaded={({ map, maps }) => {
          new maps.Marker({
            position: location,
            map,
            title: 'Hello World!',
            draggable: true,
          });
        }}
      />
    </div>
  );
}
