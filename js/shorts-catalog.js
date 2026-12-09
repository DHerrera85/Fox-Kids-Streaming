(function(root) {
  'use strict';

  const catalog = [
    {
      id: 'fantastic-four-opening',
      title: 'Fantastic Four • Opening',
      videoPath: 'videos/shorts/openings/fantastic-four-opening-1994.mp4',
      thumbnail: 'videos/shorts/openings/fantastic-four.jpg',
      type: 'opening',
      category: 'openings',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'iron-man-opening',
      title: 'Iron Man • Opening',
      videoPath: 'videos/shorts/openings/iron-man-opening-1996.mp4',
      thumbnail: 'videos/shorts/openings/iron-man-short.jpg',
      type: 'opening',
      category: 'openings',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'los-luchadores-opening',
      title: 'Los Luchadores • Opening',
      videoPath: 'videos/shorts/openings/los-luchadores-opening-2001.mp4',
      thumbnail: 'videos/shorts/openings/los-luchadores-opening-2001.jpg',
      type: 'opening',
      category: 'openings',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'nancy-drew-opening',
      title: 'Nancy Drew • Opening',
      videoPath: 'videos/shorts/openings/nancy-drew-opening.mp4',
      thumbnail: 'videos/shorts/openings/nancy-drew-opening.jpg',
      type: 'opening',
      category: 'openings',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'power-rangers-opening',
      title: 'Power Rangers • Opening',
      videoPath: 'videos/shorts/openings/power-rangers-opening-1993.mp4',
      thumbnail: 'videos/shorts/openings/power-rangers.jpg',
      type: 'opening',
      category: 'openings',
      aspectRatio: 'horizontal',
      pointsRequired: 150
    },
    {
      id: 'xmen-us-opening',
      title: 'X-Men • Opening (US)',
      videoPath: 'videos/shorts/openings/x-men-opening-US-1992.mp4',
      thumbnail: 'videos/shorts/openings/x-men-short.jpg',
      type: 'opening',
      category: 'openings',
      aspectRatio: 'horizontal',
      pointsRequired: 300
    },
    {
      id: 'xmen-japan-opening',
      title: 'X-Men • Opening (Japan)',
      videoPath: 'videos/shorts/openings/x-men-opening-japan-1994.mp4',
      thumbnail: 'videos/shorts/openings/x-men-short.jpg',
      type: 'opening',
      category: 'openings',
      aspectRatio: 'horizontal',
      pointsRequired: 500
    },
    {
      id: 'spiderman-opening',
      title: 'Spider-Man • Opening',
      videoPath: 'videos/shorts/openings/spider-man-opening-1994.mp4',
      thumbnail: 'videos/shorts/openings/spider-man-opening-1994.jpg',
      type: 'opening',
      category: 'openings',
      aspectRatio: 'horizontal',
      pointsRequired: 700
    },
    {
      id: 'angela-anaconda-promo-us-2000',
      title: 'Angela Anaconda • Promo',
      videoPath: 'videos/shorts/promos/US/angela-anaconda-promo-US-2000.mp4',
      thumbnail: 'videos/shorts/promos/US/angela-anaconda-promo-US-2000.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'atom-jetix-promo-us-2007',
      title: 'ATOM • Promo',
      videoPath: 'videos/shorts/promos/US/ATOM-Jetix-promo-US-2007.mp4',
      thumbnail: 'videos/shorts/promos/US/ATOM-Jetix-promo-US-2007.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'avengers-united-they-stand-promo-us-1999',
      title: 'Avengers: United They Stand • Promo',
      videoPath: 'videos/shorts/promos/US/avengers-united-they-stand-promo-fox-kids-US-1999.mp4',
      thumbnail: 'videos/shorts/promos/US/avengers-united-they-stand-promo-fox-kids-US-1999.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'beetleborgs-promo-us-1997',
      title: 'Beetleborgs • Promo',
      videoPath: 'videos/shorts/promos/US/beetleborgs-US-promo-1997.mp4',
      thumbnail: 'videos/shorts/promos/US/beetleborgs-US-promo-1997.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'biker-mice-from-mars-promo-us-1996',
      title: 'Biker Mice From Mars • Promo',
      videoPath: 'videos/shorts/promos/US/biker-mice-from-mars-fox-kids-US-promo-1996.mp4',
      thumbnail: 'videos/shorts/promos/US/biker-mice-from-mars-fox-kids-US-promo-1996.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'bobbys-world-promo-us-1997',
      title: "Bobby's World • Promo",
      videoPath: 'videos/shorts/promos/US/bobbys-world-promo-fox-kids-US-1997.mp4',
      thumbnail: 'videos/shorts/promos/US/bobbys-world-promo-fox-kids-US-1997.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'c-bear-and-jamal-promo-us-1996',
      title: 'C-Bear and Jamal • Promo',
      videoPath: 'videos/shorts/promos/US/c-bear-and-jamal-fox-kids-promo-US-1996.mp4',
      thumbnail: 'videos/shorts/promos/US/c-bear-and-jamal-fox-kids-promo-US-1996.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'cybersix-promo-02-us-1999',
      title: 'Cybersix • Promo 02',
      videoPath: 'videos/shorts/promos/US/cybersix-Promo-02-Fox-Kids-US-1999.mp4',
      thumbnail: 'videos/shorts/promos/US/cybersix-Promo-02-Fox-Kids-US-1999.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'cybersix-promo-03-us-1999',
      title: 'Cybersix • Promo 03',
      videoPath: 'videos/shorts/promos/US/cybersix-Promo-03-Fox-Kids-US-1999.mp4',
      thumbnail: 'videos/shorts/promos/US/cybersix-Promo-03-Fox-Kids-US-1999.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'digimon-promo-us-2000',
      title: 'Digimon • Promo',
      videoPath: 'videos/shorts/promos/US/digimon-promo-fox-kids-US-2000.mp4',
      thumbnail: 'videos/shorts/promos/US/digimon-promo-fox-kids-US-2000.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'eek-the-cat-promo-us-1993',
      title: 'Eek! The Cat • Promo',
      videoPath: 'videos/shorts/promos/US/eek-the-cat-promo-fox-kids-US-1993.mp4',
      thumbnail: 'videos/shorts/promos/US/eek-the-cat-promo-fox-kids-US-1993.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'eerie-indiana-promo-us-1997',
      title: 'Eerie Indiana • Promo',
      videoPath: 'videos/shorts/promos/US/Eerie-Indiana-Promo-FoxKids-US-1997.mp4',
      thumbnail: 'videos/shorts/promos/US/Eerie-Indiana-Promo-FoxKids-US-1997.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'escaflowne-promo-us-2002',
      title: 'Escaflowne • Promo',
      videoPath: 'videos/shorts/promos/US/escaflowne-US-promo-2002.mp4',
      thumbnail: 'videos/shorts/promos/US/escaflowne-US-promo-2002.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'fantastic-four-promo-us-1995',
      title: 'Fantastic Four • Promo',
      videoPath: 'videos/shorts/promos/US/fantastic-four-fox-kids-promo-US-1995.mp4',
      thumbnail: 'videos/shorts/promos/US/fantastic-four-fox-kids-promo-US-1995.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'goosebumps-promo-us-1996',
      title: 'Goosebumps • Promo',
      videoPath: 'videos/shorts/promos/US/goosebumps-fox-kids-promo-US-1996.mp4',
      thumbnail: 'videos/shorts/promos/US/goosebumps-fox-kids-promo-US-1996.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'incredible-hulk-promo-us-1996',
      title: 'The Incredible Hulk • Promo',
      videoPath: 'videos/shorts/promos/US/incredible-hulk-fox-kids-promo-US-1996.mp4',
      thumbnail: 'videos/shorts/promos/US/incredible-hulk-fox-kids-promo-US-1996.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'iron-man-promo-us-1996',
      title: 'Iron Man • Promo',
      videoPath: 'videos/shorts/promos/US/iron-man-fox-kids-promo-US-1996.mp4',
      thumbnail: 'videos/shorts/promos/US/iron-man-fox-kids-promo-US-1996.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'medabots-promo-us-2002',
      title: 'Medabots • Promo',
      videoPath: 'videos/shorts/promos/US/medabots-fox-kids-US-promo-2002.mp4',
      thumbnail: 'videos/shorts/promos/US/medabots-fox-kids-US-promo-2002.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'monster-rancher-promo-us-1999',
      title: 'Monster Rancher • Promo',
      videoPath: 'videos/shorts/promos/US/monster-rancher-promo-fox-kids-US-1999.mp4',
      thumbnail: 'videos/shorts/promos/US/monster-rancher-promo-fox-kids-US-1999.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'mystic-knights-promo-us-1998',
      title: 'Mystic Knights • Promo',
      videoPath: 'videos/shorts/promos/US/Mystic-Knights-of-Tir-Na-Nog-FoxKids-Promo-US-1998.mp4',
      thumbnail: 'videos/shorts/promos/US/Mystic-Knights-of-Tir-Na-Nog-FoxKids-Promo-US-1998.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'nascar-racers-promo-us-2001',
      title: 'NASCAR Racers • Promo',
      videoPath: 'videos/shorts/promos/US/NASCAR-Racers-promo-fox-kids-US-2001.mp4',
      thumbnail: 'videos/shorts/promos/US/NASCAR-Racers-promo-fox-kids-US-2001.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'oggy-and-the-cockroaches-promo-us-1998',
      title: 'Oggy and the Cockroaches • Promo',
      videoPath: 'videos/shorts/promos/US/oggy-and-the-cockroaches-fox-kids-1998-promo-US.mp4',
      thumbnail: 'videos/shorts/promos/US/oggy-and-the-cockroaches-fox-kids-1998-promo-US.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'power-rangers-promo-us-2002',
      title: 'Power Rangers • Promo',
      videoPath: 'videos/shorts/promos/US/power-rangers-fox-kids-promo-US-2002.mp4',
      thumbnail: 'videos/shorts/promos/US/power-rangers-fox-kids-promo-US-2002.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'samurai-pizza-cats-promo-us-1997',
      title: 'Samurai Pizza Cats • Promo',
      videoPath: 'videos/shorts/promos/US/samurai-pizza-cats-promo-fox-kids-US-1997.mp4',
      thumbnail: 'videos/shorts/promos/US/samurai-pizza-cats-promo-fox-kids-US-1997.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'silver-surfer-promo-us-1998',
      title: 'Silver Surfer • Promo',
      videoPath: 'videos/shorts/promos/US/silver-surfer-promo-fox-kids-US-1998.mp4',
      thumbnail: 'videos/shorts/promos/US/silver-surfer-promo-fox-kids-US-1998.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'sonic-x-promo-us-2003',
      title: 'Sonic X • Promo',
      videoPath: 'videos/shorts/promos/US/sonic-x-promo-fox-us-2003.mp4',
      thumbnail: 'videos/shorts/promos/US/sonic-x-promo-fox-us-2003.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'space-goofs-promo-us-1997',
      title: 'Space Goofs • Promo',
      videoPath: 'videos/shorts/promos/US/space-goofs-promo-fox-kids-US-1997.mp4',
      thumbnail: 'videos/shorts/promos/US/space-goofs-promo-fox-kids-US-1997.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'spider-man-promo-01-us-1995',
      title: 'Spider-Man • Promo',
      videoPath: 'videos/shorts/promos/US/spider-man-promo01-fox-kids-US-1995.mp4',
      thumbnail: 'videos/shorts/promos/US/spider-man-promo01-fox-kids-US-1995.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'spider-man-promo-02-us-1995',
      title: 'Spider-Man • Promo 2',
      videoPath: 'videos/shorts/promos/US/spider-man-promo02-fox-kids-US-1995.mp4',
      thumbnail: 'videos/shorts/promos/US/spider-man-promo02-fox-kids-US-1995.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'spider-man-unlimited-promo-us-1999',
      title: 'Spider-Man: Unlimited • Promo',
      videoPath: 'videos/shorts/promos/US/spiderman-unlimited-fox-kids-promo-1999.mp4',
      thumbnail: 'videos/shorts/promos/US/spiderman-unlimited-fox-kids-promo-1999.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'sweet-valley-high-promo-us-1997',
      title: 'Sweet Valley High • Promo',
      videoPath: 'videos/shorts/promos/US/sweet-valley-high-promo-fox-kids-US-1997.mp4',
      thumbnail: 'videos/shorts/promos/US/sweet-valley-high-promo-fox-kids-US-1997.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'teenage-mutant-ninja-turtles-promo-us-2003',
      title: 'Teenage Mutant Ninja Turtles • Promo',
      videoPath: 'videos/shorts/promos/US/teenage-mutant-ninja-turtles-promo-fox-kids-US-2003.mp4',
      thumbnail: 'videos/shorts/promos/US/teenage-mutant-ninja-turtles-promo-fox-kids-US-2003.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'the-magician-promo-us-1999',
      title: 'The Magician • Promo',
      videoPath: 'videos/shorts/promos/US/the-magician-promo-US-1999.mp4',
      thumbnail: 'videos/shorts/promos/US/the-magician-promo-US-1999.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'new-addams-family-promo-us-1999',
      title: 'The New Addams Family • Promo',
      videoPath: 'videos/shorts/promos/US/the-new-addams-family-promo-fox-kids-us-1999.mp4',
      thumbnail: 'videos/shorts/promos/US/the-new-addams-family-promo-fox-kids-us-1999.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'the-tick-promo-us-1995',
      title: 'The Tick • Promo',
      videoPath: 'videos/shorts/promos/US/the-tick-promo-fox-kids-US-1995.mp4',
      thumbnail: 'videos/shorts/promos/US/the-tick-promo-fox-kids-US-1995.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'toonsylvania-promo-us-1998',
      title: 'Toonsylvania • Promo',
      videoPath: 'videos/shorts/promos/US/toonsylvania-promo-fox-kids-US-1998.mp4',
      thumbnail: 'videos/shorts/promos/US/toonsylvania-promo-fox-kids-US-1998.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'totally-spies-promo-us-2003',
      title: 'Totally Spies! • Promo',
      videoPath: 'videos/shorts/promos/US/totally-spies-fox-kids-promo-US-2003.mp4',
      thumbnail: 'videos/shorts/promos/US/totally-spies-fox-kids-promo-US-2003.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'vr-troopers-promo-us-1994',
      title: 'VR Troopers • Promo',
      videoPath: 'videos/shorts/promos/US/VR-Troopers-Promo-FoxKids-US-1994.mp4',
      thumbnail: 'videos/shorts/promos/US/VR-Troopers-Promo-FoxKids-US-1994.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'x-men-promo-us-1997',
      title: 'X-Men • Promo (US)',
      videoPath: 'videos/shorts/promos/US/x-men-promo-fox-kids-US-1997.mp4',
      thumbnail: 'videos/shorts/promos/US/x-men-promo-fox-kids-US-1997.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'x-men-promo-japan',
      title: 'X-Men • Promo (Japan)',
      videoPath: 'videos/shorts/promos/US/x-men-promo-japan.mp4',
      thumbnail: 'videos/shorts/promos/US/x-men-promo-japan.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'square',
      pointsRequired: 0
    },
    {
      id: 'digimon-tamers-promo',
      title: 'Digimon Tamers • Promo',
      videoPath: 'videos/shorts/promos/US/digimon-tamers-promo-US-2002.mp4',
      thumbnail: 'videos/shorts/promos/US/digimon-tamers-promo-US-2002.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 250
    },
    {
      id: 'transformers-beast-machines-promo',
      title: 'Transformers: Beast Machines • Promo',
      videoPath: 'videos/shorts/promos/US/transformers-beast-machines-fox-kids-US-promo-2000.mp4',
      thumbnail: 'videos/shorts/promos/US/transformers-beast-machines-fox-kids-US-promo-2000.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 400
    },
    {
      id: 'cybersix-promo',
      title: 'Cybersix • Promo',
      videoPath: 'videos/shorts/promos/US/cybersix-Promo-Fox-Kids-US-1999.mp4',
      thumbnail: 'videos/shorts/promos/US/cybersix-Promo-Fox-Kids-US-1999.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 600
    },
    {
      id: 'gargoyles-promo',
      title: 'Gargoyles • Promo',
      videoPath: 'videos/shorts/promos/US/gargoyles-promo-fox-kids-US-1994.mp4',
      thumbnail: 'videos/shorts/promos/US/gargoyles-promo-fox-kids-US-1994.jpg',
      type: 'promo',
      category: 'promos-us',
      aspectRatio: 'horizontal',
      pointsRequired: 900
    },
    {
      id: 'alex-mack-promo-latam-1999',
      title: 'Alex Mack • Promo',
      videoPath: 'videos/shorts/promos/latam/alex-mack-promo-fox-kids-LATAM-1999.mp4',
      thumbnail: 'videos/shorts/promos/latam/alex-mack-promo-fox-kids-LATAM-1999.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'beyblade-promo-latam-2003',
      title: 'Beyblade • Promo',
      videoPath: 'videos/shorts/promos/latam/beyblade-fox-kids-promo-LATAM-2003.mp4',
      thumbnail: 'videos/shorts/promos/latam/beyblade-fox-kids-promo-LATAM-2003.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'braceface-promo-latam-2001',
      title: 'Braceface • Promo',
      videoPath: 'videos/shorts/promos/latam/braceface-promo-fox-kids-LATAM-2001.mp4',
      thumbnail: 'videos/shorts/promos/latam/braceface-promo-fox-kids-LATAM-2001.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'code-lyoko-promo-latam-2004',
      title: 'Code Lyoko • Promo',
      videoPath: 'videos/shorts/promos/latam/code-lyoko-fox-kids-promo-LATAM-2004.mp4',
      thumbnail: 'videos/shorts/promos/latam/code-lyoko-fox-kids-promo-LATAM-2004.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'diabolik-promo-latam-2000',
      title: 'Diabolik • Promo',
      videoPath: 'videos/shorts/promos/latam/diabolik-promo-LATAM-2000.mp4',
      thumbnail: 'videos/shorts/promos/latam/diabolik-promo-LATAM-2000.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'fox-kids-com-promo-latam-2002',
      title: 'Fox Kids.com • Promo',
      videoPath: 'videos/shorts/promos/latam/fox-kids-com-latam-promo-2002.mp4',
      thumbnail: 'videos/shorts/promos/latam/fox-kids-com-latam-promo-2002.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'masked-rider-promo-latam-2002',
      title: 'Masked Rider • Promo',
      videoPath: 'videos/shorts/promos/latam/masked-rider-latam-2002-promo.mp4',
      thumbnail: 'videos/shorts/promos/latam/masked-rider-latam-2002-promo.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'megaman-nt-warrior-promo-latam-2004',
      title: 'Megaman • Promo',
      videoPath: 'videos/shorts/promos/latam/Megaman NT Warrior-Fox Kids-LATAM-Promo-2004.mp4',
      thumbnail: 'videos/shorts/promos/latam/Megaman NT Warrior-Fox Kids-LATAM-Promo-2004.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'riding-high-promo-latam-1996',
      title: 'Riding High • Promo',
      videoPath: 'videos/shorts/promos/latam/riding-high-fox-kids-LATAM-promo-1996.mp4',
      thumbnail: 'videos/shorts/promos/latam/riding-high-fox-kids-LATAM-promo-1996.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'shaman-king-promo-latam-2002',
      title: 'Shaman King • Promo',
      videoPath: 'videos/shorts/promos/latam/shaman-king-latam-promo-2002.mp4',
      thumbnail: 'videos/shorts/promos/latam/shaman-king-latam-promo-2002.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'shin-chan-promo-latam-2002',
      title: 'Shin-Chan • Promo',
      videoPath: 'videos/shorts/promos/latam/shin-chan-latam-2002-promo.mp4',
      thumbnail: 'videos/shorts/promos/latam/shin-chan-latam-2002-promo.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'shirley-holmes-promo-latam-2000',
      title: 'Shirley Holmes • Promo',
      videoPath: 'videos/shorts/promos/latam/shirley-holmes-promo-fox-kids-LATAM-2000.mp4',
      thumbnail: 'videos/shorts/promos/latam/shirley-holmes-promo-fox-kids-LATAM-2000.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'super-pig-promo-latam-2000',
      title: 'Super Pig • Promo',
      videoPath: 'videos/shorts/promos/latam/super-pig-promo-fox-kids-LATAM-2000.mp4',
      thumbnail: 'videos/shorts/promos/latam/super-pig-promo-fox-kids-LATAM-2000.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'transformers-car-robots-promo-latam-2002',
      title: 'Transformers: Car Robots • Promo',
      videoPath: 'videos/shorts/promos/latam/transformers-2002-latam-promo.mp4',
      thumbnail: 'videos/shorts/promos/latam/transformers-2002-latam-promo.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'underdog-promo-latam-1998',
      title: 'Underdog • Promo',
      videoPath: 'videos/shorts/promos/latam/underdog-promo-fox-kids-LATAM-1998.mp4',
      thumbnail: 'videos/shorts/promos/latam/underdog-promo-fox-kids-LATAM-1998.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'wishbone-promo-latam-1998',
      title: 'Wishbone • Promo',
      videoPath: 'videos/shorts/promos/latam/wishbone-fox-kids-LATAM-promo-1998.mp4',
      thumbnail: 'videos/shorts/promos/latam/wishbone-fox-kids-LATAM-promo-1998.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    },
    {
      id: 'woody-woodpecker-promo-latam-2002',
      title: 'The New Woody Woodpecker Show • Promo',
      videoPath: 'videos/shorts/promos/latam/woody-woodpecker-promo-fox-kids-LATAM-2002.mp4',
      thumbnail: 'videos/shorts/promos/latam/woody-woodpecker-promo-fox-kids-LATAM-2002.jpg',
      type: 'promo',
      category: 'promos-latam',
      aspectRatio: 'horizontal',
      pointsRequired: 0
    }
  ];

  function normalizePath(path) {
    return String(path || '').replace(/\\/g, '/').toLowerCase();
  }

  function getShort(reference, videoPath) {
    const isObject = reference && typeof reference === 'object';
    const id = isObject ? reference.id : reference;
    const path = isObject
      ? reference.file || reference.videoPath
      : videoPath;
    const byPath = path
      ? catalog.find(item =>
        normalizePath(item.videoPath) === normalizePath(path)
      )
      : null;
    const byId = id
      ? catalog.find(item => item.id === id)
      : null;

    if (path && !byPath) return null;
    if (id && (!byId || (byPath && byId !== byPath))) return null;

    return byPath || byId;
  }

  function getPointsBalance() {
    const system = root.FoxKidsGameSystem;

    if (system && typeof system.getUser === 'function') {
      const user = system.getUser();
      if (user && Number.isFinite(user.totalPoints) &&
          user.totalPoints >= 0) {
        return user.totalPoints;
      }
    }

    try {
      const storage = root.localStorage;
      const raw = storage && storage.getItem('foxKidsUser');
      if (!raw) return null;

      const user = JSON.parse(raw);
      if (!user || !Number.isFinite(user.totalPoints) ||
          user.totalPoints < 0) {
        console.warn('Invalid foxKidsUser points balance');
        return null;
      }

      return user.totalPoints;
    } catch (error) {
      console.error('Unable to read foxKidsUser points balance:', error);
      return null;
    }
  }

  function canAccess(reference, videoPath) {
    const item = getShort(reference, videoPath);
    if (!item || !Number.isFinite(item.pointsRequired) ||
        item.pointsRequired < 0) {
      return false;
    }
    if (item.pointsRequired === 0) return true;

    const balance = getPointsBalance();
    return balance !== null && balance >= item.pointsRequired;
  }

  root.FoxKidsShortsCatalog = catalog;
  root.FoxKidsShortsAccess = {
    getShort,
    getByPath: path => getShort(null, path),
    getPointsBalance,
    canAccess,
    canAccessPath: path => canAccess(null, path)
  };
})(typeof window !== 'undefined' ? window : globalThis);
