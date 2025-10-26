'use client';
import React, { useEffect, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Input } from 'antd';

type StoreLatLngProps = {
  lat?: GLfloat;
  lng?: GLfloat;
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  locationOnChange: (lat: any, lng: any) => void;
  getAddress?: (address: string) => void;
  height?: number;
};

export default function StoreLatLng({
  lat = 47.918199,
  lng = 106.91755,
  locationOnChange,
  height = 300,
  getAddress,
}: StoreLatLngProps) {
  const [search, setSearch] = useState<string>('');
  const location = {
    lat: lat,
    lng: lng,
  };
  const [didMounted, setDidMounted] = useState<boolean>(false);
  const initMap = async () => {
    const loader = new Loader({
      apiKey: 'AIzaSyCsHi0WjGoxOnNmo0naDDpZyUzFK10hPZ0',
      version: 'weekly',
    });

    const MapObject = (await loader.importLibrary('maps')) as google.maps.MapsLibrary;
    const MarkerObject = await loader.importLibrary('marker');
    const PlaceObject = await loader.importLibrary('places');
    const map = new MapObject.Map(document.getElementById('map') as HTMLElement, {
      center: location,
      zoom: 13,
    });

    const marker = new MarkerObject.Marker({
      map: map,
      position: location,
      draggable: true,
    });
    marker.addListener('dragend', () => {
      const position = marker.getPosition() as google.maps.LatLng;
      locationOnChange(position.lat(), position.lng());
    });
    const input = document.getElementById('placeSearch') as HTMLInputElement;
    const searchBox = new PlaceObject.SearchBox(input);
    searchBox.addListener('places_changed', () => {
      const places = searchBox.getPlaces();
      if (places && places?.length > 0) {
        const place = places[0];
        marker.setPosition(place.geometry?.location as google.maps.LatLng);
        locationOnChange(place.geometry?.location?.lat(), place.geometry?.location?.lng());
        map.setCenter(place.geometry?.location as google.maps.LatLng);
        setSearch(place.formatted_address!);
        if (getAddress) {
          getAddress(place.formatted_address!);
        }
      } else {
        return false;
      }
    });
    setDidMounted(true);
  };
  useEffect(() => {
    if (!didMounted) {
      initMap();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [didMounted]);
  return (
    <>
      <Input
        id="placeSearch"
        className="w-full"
        type="text"
        placeholder="Search Box"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <div id="map" style={{ height: height }} />
    </>
  );
}
