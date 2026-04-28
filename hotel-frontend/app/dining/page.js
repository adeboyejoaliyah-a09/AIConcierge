'use client';

const DINING = [
  { name: 'The Orchid Restaurant', icon: '🌸', type: 'Fine Dining', hours: 'Breakfast 6:30–10:30 AM | Lunch 12–3 PM | Dinner 7–11 PM', desc: 'Our signature restaurant blends contemporary cuisine with classical techniques. Head Chef Arnaud Blanc crafts seasonal tasting menus using locally-sourced ingredients and globally inspired flavours.', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80', highlights: ['Award-winning Chef', 'Seasonal Tasting Menu', 'Vegetarian & Vegan Options', 'Private Dining Room'] },
  { name: 'The Amber Lounge', icon: '🥂', type: 'Bar & Lounge', hours: 'Daily 11 AM – 2 AM', desc: 'A sophisticated cocktail bar serving hand-crafted drinks, premium spirits, and small plates. The perfect setting for pre-dinner cocktails or a nightcap with live jazz every Friday and Saturday evening.', image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=900&q=80', highlights: ['Craft Cocktails', 'Live Jazz Fri & Sat', 'Premium Spirits', 'Shared Plates'] },
  { name: 'Rooftop Terrace', icon: '🌅', type: 'Al Fresco Dining', hours: 'Daily 12 PM – 10 PM', desc: 'Dine under the stars with breathtaking panoramic views of the city skyline. The Rooftop Terrace serves an exclusive menu of grilled specialities, fresh salads, and champagne by the glass.', image: 'https://images.unsplash.com/photo-1560053608-13721e0d68a2?auto=format&fit=crop&w=900&q=80', highlights: ['City Panorama', 'Champagne Selection', 'Grilled Specialities', 'Sunset Dining'] },
];

export default function DiningPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="eyebrow">Culinary Excellence</span>
          <h1>Fine Dining</h1>
          <p>A world of flavour awaits. From our Michelin-starred restaurant to rooftop cocktails — every meal is an event.</p>
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container">
          {DINING.map((venue, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr', gap: '4rem', alignItems: 'center', marginBottom: '6rem', direction: i % 2 !== 0 ? 'rtl' : 'ltr' }}>
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '380px', direction: 'ltr' }}>
                <img src={venue.image} alt={venue.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ direction: 'ltr' }}>
                <span className="eyebrow" style={{ marginBottom: '0.5rem', display: 'block' }}>{venue.type}</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', fontSize: '2rem', marginBottom: '0.5rem' }}>{venue.icon} {venue.name}</h2>
                <p style={{ color: 'var(--gold)', fontSize: '0.85rem', marginBottom: '1.25rem', fontWeight: 500 }}>🕐 {venue.hours}</p>
                <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, marginBottom: '1.75rem' }}>{venue.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {venue.highlights.map(h => <span key={h} className="badge badge-navy">{h}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
