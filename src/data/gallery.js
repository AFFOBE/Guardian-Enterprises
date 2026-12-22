/*
  Gallery photos, managed from the admin panel.
  `src` can be an uploaded image (stored inline) or any image URL.
  Defaults use Unsplash placeholders — replace with the client's own photos.
*/
import { contentValue } from '../services/content';

const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const galleryDefaults = [
  { cat: 'Events', title: 'Annual Investor Meet', src: u('1540575467063-178a50c2df87'), tall: true },
  { cat: 'Workshops', title: 'Financial planning workshop', src: u('1552664730-d307ca884978') },
  { cat: 'Clients', title: 'Client success celebration', src: u('1600880292203-757bb62b4baf') },
  { cat: 'Events', title: 'Investor awareness seminar', src: u('1515187029135-18ee286d815b') },
  { cat: 'Clients', title: 'One-on-one portfolio review', src: u('1454165804606-c3d57bc86b40'), tall: true },
  { cat: 'Team', title: 'Our research desk', src: u('1522071820081-009f0129c71c') },
  { cat: 'Events', title: 'Market outlook keynote', src: u('1505373877841-8d25f7d46678') },
  { cat: 'Workshops', title: 'Mutual fund training session', src: u('1542744173-8e7e53415bb0'), tall: true },
  { cat: 'Office', title: 'Head office', src: u('1497366216548-37526070297c') },
  { cat: 'Office', title: 'Client lounge', src: u('1556761175-b413da4baf72') },
  { cat: 'Team', title: 'Team strategy session', src: u('1521737604893-d14cc237f11d') },
  { cat: 'Events', title: 'Panel discussion', src: u('1475721027785-f74eccf877e2') },
];

export const getGallery = () => contentValue('gallery.photos', galleryDefaults);
