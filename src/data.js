export const business = {
  name: 'Nivas Interiors',
  owner: 'Manoj Jagadeesh',
  phone: '+91 80882 32660',
  tel: 'tel:+918088232660',
  email: 'nivasinteriorskadur@gmail.com',
  place: 'Kadur, Karnataka',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3878.726600003676!2d76.0081498759822!3d13.552355986819514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbaebe46e2b9a91%3A0x7852aed53c63123a!2sNivas%20Construction%20Co.!5e0!3m2!1sen!2sin!4v1798144789795!5m2!1sen!2sin',
  instagram: 'https://www.instagram.com/nivasinteriors_by_manoj?cnvx=czdma2czM2lxYTFj',
  instagramHandle: '@nivasinteriors_by_manoj',
}

export const whatsapp = (message) => `https://wa.me/918088232660?text=${encodeURIComponent(message)}`

export const consultation = whatsapp('Hi Manoj, I would like to book a consultation for my home interiors.')

export const pages = [
  { to: '/', label: 'Home', note: 'Start here' },
  { to: '/designs', label: 'Our Designs', note: 'Rooms and styles' },
  { to: '/services', label: 'Services', note: 'What we offer' },
  { to: '/about', label: 'About Us', note: 'Who you work with' },
  { to: '/process', label: 'Our Process', note: 'How we work' },
  { to: '/contact', label: 'Contact', note: 'Talk to Manoj' },
]

export const rooms = [
  {
    id: 'living',
    name: 'Living Room Interiors',
    short: 'Living rooms',
    image: 'living-oak',
    alt: 'Living room with a sofa and armchair',
    text: 'The room everyone sees and everyone uses. We plan the TV wall, ceiling, seating and lighting together so it works on a quiet evening and with a full house.',
    items: ['TV unit designs', 'False ceiling', 'Wall panelling', 'Sofa and lighting layouts'],
  },
  {
    id: 'kitchen',
    name: 'Kitchen Interiors',
    short: 'Kitchens',
    image: 'kitchen-walnut',
    alt: 'Kitchen with fitted cabinets',
    text: 'Modular kitchens laid out around how you cook. The shape of the room decides the layout, and your daily routine decides where everything goes.',
    items: ['L-shaped kitchens', 'U-shaped kitchens', 'Parallel kitchens', 'Island kitchens', 'Open kitchens'],
  },
  {
    id: 'bedroom',
    name: 'Bedroom Interiors',
    short: 'Bedrooms',
    image: 'bedroom-dark',
    alt: 'Bedroom with a made-up bed',
    text: 'Calm rooms with enough storage to stay that way. The bed back, wardrobe and lighting are drawn as one design.',
    items: ['Master bedrooms', "Kids' bedrooms", 'Guest bedrooms', 'Wardrobe and bed back designs'],
  },
  {
    id: 'wardrobe',
    name: 'Wardrobe & Dressing',
    short: 'Wardrobes',
    image: 'wardrobe-glass',
    alt: 'Fitted wardrobe',
    text: 'Storage fitted to your wall and your clothes, from a compact sliding wardrobe to a full dressing room.',
    items: ['Sliding wardrobes', 'Hinged wardrobes', 'Walk-in wardrobes', 'Dressing units'],
  },
  {
    id: 'pooja',
    name: 'Pooja Room Interiors',
    short: 'Pooja rooms',
    image: 'pooja-traditional',
    alt: 'Pooja unit with garlanded pictures, silver lamps and wooden drawers',
    text: 'A proper place for prayer, whether you have a separate room or one wall to give it.',
    items: ['Traditional pooja units', 'Modern pooja rooms', 'Marble and wooden designs'],
  },
  {
    id: 'foyer',
    name: 'Entrance & Foyer',
    short: 'Entrances',
    image: 'foyer-green',
    alt: 'Entrance design idea with plants and furniture',
    text: 'The first few steps into your home, with somewhere for shoes, keys and bags to go.',
    items: ['Shoe racks', 'Entrance partitions', 'Decorative wall designs'],
  },
]

export const styles = [
  { name: 'Modern Minimalist', image: 'living-open', text: 'Clean lines, simple furniture and uncluttered spaces.' },
  { name: 'Luxury Contemporary', image: 'bedroom-velvet', text: 'Premium finishes, elegant details and sophisticated lighting.' },
  { name: 'Traditional Indian', image: 'bedroom-teak', text: 'Classic wooden elements and cultural details.' },
  { name: 'Scandinavian', image: 'living-scandi', text: 'Light colours, natural wood and cosy spaces.' },
  { name: 'Industrial', image: 'office-glass', text: 'Concrete textures, metal and exposed finishes.' },
  { name: 'Bohemian', image: 'living-boho', text: 'Earthy tones, textures and natural materials.' },
  { name: 'Neoclassical', image: 'living-coffered', text: 'Symmetry, panelling and quietly formal details.' },
  { name: 'Organic Modern', image: 'living-organic', text: 'Soft shapes, raw wood and natural light.' },
]

export const designs = [
  { image: 'living-oak', room: 'living', title: 'Living room 1' },
  { image: 'kitchen-walnut', room: 'kitchen', title: 'Kitchen 1' },
  { image: 'bedroom-dark', room: 'bedroom', title: 'Bedroom 1' },
  { image: 'wardrobe-glass', room: 'wardrobe', title: 'Wardrobe 1' },
  { image: 'foyer-green', room: 'foyer', title: 'Entrance 1' },
  { image: 'pooja-traditional', room: 'pooja', title: 'Pooja room 1' },
  { image: 'living-rattan', room: 'living', title: 'Living room 2' },
  { image: 'kitchen-island', room: 'kitchen', title: 'Kitchen 2' },
  { image: 'bedroom-velvet', room: 'bedroom', title: 'Bedroom 2' },
  { image: 'tv-wall', room: 'living', title: 'Living room 3' },
  { image: 'foyer-mirror', room: 'foyer', title: 'Entrance 2' },
  { image: 'kitchen-charcoal', room: 'kitchen', title: 'Kitchen 3' },
  { image: 'living-loft', room: 'living', title: 'Living room 4' },
  { image: 'wardrobe-open', room: 'wardrobe', title: 'Wardrobe 2' },
  { image: 'bedroom-teak', room: 'bedroom', title: 'Bedroom 3' },
  { image: 'living-arched', room: 'living', title: 'Living room 5' },
  { image: 'kitchen-gloss', room: 'kitchen', title: 'Kitchen 4' },
  { image: 'bedroom-boho', room: 'bedroom', title: 'Bedroom 4' },
  { image: 'tv-dark', room: 'living', title: 'Living room 6' },
  { image: 'foyer-oak', room: 'foyer', title: 'Entrance 3' },
  { image: 'living-corner', room: 'living', title: 'Living room 7' },
  { image: 'bedroom-platform', room: 'bedroom', title: 'Bedroom 5' },
  { image: 'kitchen-mono', room: 'kitchen', title: 'Kitchen 5' },
  { image: 'wardrobe-veneer', room: 'wardrobe', title: 'Wardrobe 3' },
  { image: 'living-neutral', room: 'living', title: 'Living room 8' },
  { image: 'bedroom-tufted', room: 'bedroom', title: 'Bedroom 6' },
  { image: 'dining-concrete', room: 'living', title: 'Dining area 1' },
]

export const transformation = { name: 'Bedroom', before: 'bedroom-dark-before', after: 'bedroom-dark' }

export const steps = [
  {
    name: 'Talk',
    text: 'Message or call Manoj. Tell him about your home, who lives in it, what you like and what you want to spend.',
    yours: 'A floor plan or a few phone photos, if you have them.',
  },
  {
    name: 'Measure',
    text: 'We measure the rooms and note the things that shape a design: doors, windows, beams, plumbing and power points.',
    yours: 'Access to the home, and a list of what is staying.',
  },
  {
    name: 'Design',
    text: 'You see layouts, materials and colours for each room, with the cost. We revise them with you before any work begins.',
    yours: 'Honest opinions. Changes are easiest at this stage.',
  },
  {
    name: 'Build',
    text: 'Once you approve the design, the units are made and fitted, and the ceiling, panelling and lighting are finished.',
    yours: 'Quick answers when a choice comes up on site.',
  },
  {
    name: 'Hand over',
    text: 'We walk through every room with you, check the doors, drawers and lights, and note anything that needs correcting.',
    yours: 'A careful look around before you move in.',
  },
]
