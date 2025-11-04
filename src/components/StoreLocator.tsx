import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { stores } from '@/data/stores';
import { MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const StoreLocator = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('');
  const [showTokenInput, setShowTokenInput] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const initializeMap = async (token: string) => {
    if (!mapContainer.current || !token) return;

    setIsLoading(true);
    mapboxgl.accessToken = token;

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
          )}.json?access_token=${token}&limit=1`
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
    setShowTokenInput(false);
  };

  const handleSubmitToken = (e: React.FormEvent) => {
    e.preventDefault();
    if (mapboxToken.trim()) {
      initializeMap(mapboxToken.trim());
    }
  };

  useEffect(() => {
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

        {showTokenInput && (
          <div className="max-w-md mx-auto mb-8 p-6 bg-card rounded-lg shadow-lg border">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Configuration de la carte
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Veuillez entrer votre clé API Mapbox pour afficher la carte interactive.
              <br />
              <a 
                href="https://account.mapbox.com/access-tokens/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Obtenir une clé API Mapbox →
              </a>
            </p>
            <form onSubmit={handleSubmitToken} className="space-y-4">
              <Input
                type="text"
                placeholder="pk.eyJ1Ijo..."
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
                className="font-mono text-sm"
              />
              <Button type="submit" className="w-full" disabled={!mapboxToken.trim()}>
                Afficher la carte
              </Button>
            </form>
          </div>
        )}

        <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ height: showTokenInput ? '400px' : '600px' }}>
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

        {!showTokenInput && (
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              {stores.length} points de vente disponibles
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default StoreLocator;
