import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { stores } from '@/data/stores';
import { MapPin } from 'lucide-react';

const MAPBOX_TOKEN = 'pk.eyJ1IjoiYmFybWRpZ2l0YWwiLCJhIjoiY21oa2t2cjBwMWxlODJrcXR0MjltNjdueCJ9.kX63PuIUbaTXrnOHC6gwGw';

const StoreLocator = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const initializeMap = async () => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    // Initialize map centered on Nantes
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [-1.553621, 47.218371], // Nantes coordinates
      zoom: 10,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Geocode each store address and add markers
    for (const store of stores) {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            store.address
          )}.json?access_token=${MAPBOX_TOKEN}&limit=1`
        );
        const data = await response.json();

        if (data.features && data.features.length > 0) {
          const [lng, lat] = data.features[0].center;

          // Create custom marker
          const el = document.createElement('div');
          el.className = 'custom-marker';
          el.style.width = '30px';
          el.style.height = '30px';
          el.style.cursor = 'pointer';
          
          const markerIcon = document.createElement('div');
          markerIcon.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="hsl(var(--primary))" stroke="white" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          `;
          el.appendChild(markerIcon);

          // Create popup
          const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<div class="p-2">
              <h3 class="font-semibold text-base mb-1">${store.name}</h3>
              <p class="text-sm text-muted-foreground">${store.address}</p>
            </div>`
          );

          new mapboxgl.Marker(el)
            .setLngLat([lng, lat])
            .setPopup(popup)
            .addTo(map.current!);
        }
      } catch (error) {
        console.error(`Error geocoding ${store.name}:`, error);
      }
    }

    setIsLoading(false);
  };

  useEffect(() => {
    initializeMap();
    
    return () => {
      if (map.current && map.current.getContainer()) {
        map.current.remove();
      }
    };
  }, []);

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-6 mb-12">
          <div className="flex items-center justify-center gap-3">
            <MapPin className="w-8 h-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Où Trouver Nos Produits
            </h2>
          </div>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-accent via-accent to-transparent" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez tous nos points de vente dans la région
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ height: '600px' }}>
          {isLoading && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center z-10">
              <div className="text-center space-y-3">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="text-muted-foreground">Chargement des points de vente...</p>
              </div>
            </div>
          )}
          <div ref={mapContainer} className="absolute inset-0" />
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            {stores.length} points de vente disponibles
          </p>
        </div>
      </div>
    </section>
  );
};

export default StoreLocator;
