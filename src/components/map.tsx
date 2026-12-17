import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, MapPin} from 'lucide-react';
import {company} from '@/lib/company';
import {pick, useLanguage} from '@/lib/i18n';

type MapsNamespace = {
  Map: new (element: HTMLElement, options: Record<string, unknown>) => unknown;
  Marker: new (options: Record<string, unknown>) => {setMap: (map: unknown) => void};
};

type MapsWindow = Window & {
  google?: {maps?: MapsNamespace};
  __unumdorMapsInit?: () => void;
  gm_authFailure?: () => void;
};

let pending: Promise<MapsNamespace> | null = null;
const authFailures = new Set<() => void>();

function loadMaps(): Promise<MapsNamespace> {
  if (pending) return pending;
  const key = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'];
  const channel = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID'] ?? '';
  if (!key) return Promise.reject(new Error('Google Maps browser key is not configured'));
  const host = window as MapsWindow;
  host.gm_authFailure = () => {
    for (const fail of authFailures) fail();
  };
  pending = new Promise<MapsNamespace>((resolve, reject) => {
    host.__unumdorMapsInit = () => {
      const maps = host.google?.maps;
      if (maps) resolve(maps);
      else reject(new Error('Google Maps did not finish initializing'));
    };
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=__unumdorMapsInit&channel=${encodeURIComponent(channel)}`;
    script.async = true;
    script.defer = true;
    script.onerror = () => reject(new Error('Google Maps could not be loaded'));
    document.head.appendChild(script);
  });
  return pending;
}

export function CompanyMap() {
  const {lang} = useLanguage();
  const holder = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let marker: {setMap: (map: unknown) => void} | undefined;
    const fail = () => {
      if (!cancelled) setStatus('error');
    };
    authFailures.add(fail);
    loadMaps()
      .then((maps) => {
        if (cancelled || !holder.current) return;
        const center = {lat: company.location.lat, lng: company.location.lng};
        const map = new maps.Map(holder.current, {
          center,
          zoom: 15,
          clickableIcons: false,
          mapTypeControl: false,
          streetViewControl: false,
          rotateControl: false,
          fullscreenControl: true,
          gestureHandling: 'cooperative',
          styles: [{featureType: 'poi', stylers: [{visibility: 'off'}]}],
        });
        marker = new maps.Marker({position: center, map, title: 'UNUMDOR'});
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
      authFailures.delete(fail);
      marker?.setMap(null);
    };
  }, []);

  return (
    <section className="contact-map" aria-label={pick(lang, 'UNUMDOR manzili xaritada', 'Адрес UNUMDOR на карте', 'UNUMDOR location on the map')}>
      <div ref={holder} className="contact-map-canvas" role="application" />
      {status !== 'ready' && (
        <div className="contact-map-fallback">
          <MapPin size={26} />
          <p>{status === 'loading'
            ? pick(lang, 'Xarita yuklanmoqda…', 'Карта загружается…', 'Loading the map…')
            : pick(lang, 'Xarita yuklanmadi. Manzilni ochish uchun havolani bosing.', 'Карта не загрузилась. Откройте адрес по ссылке.', 'The map could not load. Open the address with the link.')}</p>
        </div>
      )}
      <a className="contact-map-link" href={company.mapsUrl} target="_blank" rel="noreferrer">
        {pick(lang, 'Google Maps’da ochish', 'Открыть в Google Maps', 'Open in Google Maps')}
        <ArrowUpRight size={15} />
      </a>
    </section>
  );
}
