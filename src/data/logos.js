// Company logos live in src/assets/logos/<id>.png.
// To add one later (or from the admin panel), drop a PNG with the company id as its name.
const files = import.meta.glob('../assets/logos/*.png', { eager: true, import: 'default' });

export const logos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.png', ''), url]),
);

export const getLogo = (id) => logos[id] || null;
