import { useEffect, useRef, useState } from 'react';
import { stores } from '@/data/stores';
import { MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

declare global {
  interface Window {
    google: any;
  }
}

const StoreLocator = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const [googleMapsKey, setGoogleMapsKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const loadGoogleMapsScript = (apiKey: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (window.google && window.google.maps) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google Maps'));
      document.head.appendChild(script);
    });
  };

  const initializeMap = async (apiKey: string) => {
    if (!mapContainer.current || !apiKey) return;

    setIsLoading(true);

    try {
      await loadGoogleMapsScript(apiKey);

      // Initialize map centered on Nantes
      map.current = new window.google.maps.Map(mapContainer.current, {
        center: { lat: 47.218371, lng: -1.553621 },
        zoom: 10,
        styles: [
          {
            featureType: 'all',
            elementType: 'geometry',
            stylers: [{ color: '#f5f5f5' }]
          },
          {
            featureType: 'water',
            elementType: 'geometry',
            stylers: [{ color: '#e9e9e9' }]
          }
        ]
      });

      // Geocode each store address and add markers
      const geocoder = new window.google.maps.Geocoder();
      const infoWindow = new window.google.maps.InfoWindow();

      for (const store of stores) {
        try {
          const result = await geocoder.geocode({ address: store.address });
          
          if (result.results && result.results.length > 0) {
            const location = result.results[0].geometry.location;

            const marker = new window.google.maps.Marker({
              position: location,
              map: map.current,
              title: store.name,
              icon: {
                path: window.google.maps.SymbolPath.CIRCLE,
                scale: 10,
                fillColor: 'hsl(var(--primary))',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2,
              }
            });

            marker.addListener('click', () => {
              infoWindow.setContent(`
                <div style="padding: 8px;">
                  <h3 style="font-weight: 600; font-size: 16px; margin-bottom: 4px;">${store.name}</h3>
                  <p style="font-size: 14px; color: #666;">${store.address}</p>
                </div>
              `);
              infoWindow.open(map.current!, marker);
            });
          }
        } catch (error) {
          console.error(`Error geocoding ${store.name}:`, error);
        }
      }

      setIsLoading(false);
      setShowKeyInput(false);
    } catch (error) {
      console.error('Error loading Google Maps:', error);
      setIsLoading(false);
    }
  };

  const handleSubmitKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (googleMapsKey.trim()) {
      initializeMap(googleMapsKey.trim());
    }
  };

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

        {showKeyInput && (
          <div className="max-w-md mx-auto mb-8 p-6 bg-card rounded-lg shadow-lg border">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Configuration de la carte
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Veuillez entrer votre clé API Google Maps pour afficher la carte interactive.
              <br />
              <a 
                href="https://developers.google.com/maps/documentation/javascript/get-api-key" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Obtenir une clé API Google Maps →
              </a>
            </p>
            <form onSubmit={handleSubmitKey} className="space-y-4">
              <Input
                type="text"
                placeholder="AIzaSy..."
                value={googleMapsKey}
                onChange={(e) => setGoogleMapsKey(e.target.value)}
                className="font-mono text-sm"
              />
              <Button type="submit" className="w-full" disabled={!googleMapsKey.trim()}>
                Afficher la carte
              </Button>
            </form>
          </div>
        )}

        <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ height: showKeyInput ? '400px' : '600px' }}>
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

        {!showKeyInput && (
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
