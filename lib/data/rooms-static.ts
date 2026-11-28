import roomsDataJson from '@/lib/data/rooms-data.json';
import { withBasePath } from '@/lib/asset-path';
import type { CatalogRoom, City } from '@/lib/data/rooms-catalog';

const staticRooms = roomsDataJson as CatalogRoom[];

export function getRoomsByCity(city: City): CatalogRoom[] {
  return staticRooms
    .filter((room) => room.city === city)
    .sort((left, right) => left.sortOrder - right.sortOrder || left.name.ru.localeCompare(right.name.ru, 'ru'))
    .map((room) => ({
      ...room,
      images: room.images.map(withBasePath),
    }));
}
