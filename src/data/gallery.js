import { assetPath } from '../utils/assets.js';

const galleryItemsData = [
  {
    "title": "Mathematics Week",
    "year": "2023-24",
    "slug": "2023-24-Mathematics-week",
    "source": "Mathematics Week",
    "images": [
      "/gallery/2023-24-Mathematics-week/1.jpeg",
      "/gallery/2023-24-Mathematics-week/2.jpeg",
      "/gallery/2023-24-Mathematics-week/3.jpeg",
      "/gallery/2023-24-Mathematics-week/4.jpeg",
      "/gallery/2023-24-Mathematics-week/5.jpeg",
      "/gallery/2023-24-Mathematics-week/6.jpeg",
      "/gallery/2023-24-Mathematics-week/7.jpeg",
      "/gallery/2023-24-Mathematics-week/8.jpeg",
      "/gallery/2023-24-Mathematics-week/9.jpeg"
    ],
    "cover": "/gallery/2023-24-Mathematics-week/1.jpeg",
    "count": 9
  },
  {
    "title": "Old",
    "year": "2023-24",
    "slug": "2023-24-Old",
    "source": "Old",
    "images": [
      "/gallery/2023-24-Old/FB_IMG_1782723312899.jpg",
      "/gallery/2023-24-Old/FB_IMG_1782723318046.jpg",
      "/gallery/2023-24-Old/FB_IMG_1782723322501.jpg",
      "/gallery/2023-24-Old/FB_IMG_1782723326381.jpg",
      "/gallery/2023-24-Old/FB_IMG_1782723346821.jpg",
      "/gallery/2023-24-Old/FB_IMG_1782723622865.jpg",
      "/gallery/2023-24-Old/FB_IMG_1782723627242.jpg",
      "/gallery/2023-24-Old/FB_IMG_1782723630174.jpg",
      "/gallery/2023-24-Old/FB_IMG_1782723632365.jpg"
    ],
    "cover": "/gallery/2023-24-Old/FB_IMG_1782723312899.jpg",
    "count": 9
  },
  {
    "title": "Achievement 25",
    "year": "2025-26",
    "slug": "2025-26-achievement-25",
    "source": "Achievement 25",
    "images": [
      "/gallery/2025-26-achievement-25/01.jpg",
      "/gallery/2025-26-achievement-25/02.jpg",
      "/gallery/2025-26-achievement-25/03.jpg",
      "/gallery/2025-26-achievement-25/04.jpg",
      "/gallery/2025-26-achievement-25/05.jpg"
    ],
    "cover": "/gallery/2025-26-achievement-25/01.jpg",
    "count": 5
  },
  {
    "title": "Admission Pamplet",
    "year": "2025-26",
    "slug": "2025-26-admission-pamplet",
    "source": "Admission Pamplet",
    "images": [
      "/gallery/2025-26-admission-pamplet/01.jpg",
      "/gallery/2025-26-admission-pamplet/02.jpg"
    ],
    "cover": "/gallery/2025-26-admission-pamplet/01.jpg",
    "count": 2
  },
  {
    "title": "Annual Function 25 Photo",
    "year": "2025-26",
    "slug": "2025-26-annual-function-25-photo",
    "source": "Annual function 25 photo",
    "images": [
      "/gallery/2025-26-annual-function-25-photo/01.jpg",
      "/gallery/2025-26-annual-function-25-photo/02.jpg",
      "/gallery/2025-26-annual-function-25-photo/03.jpg",
      "/gallery/2025-26-annual-function-25-photo/04.jpg",
      "/gallery/2025-26-annual-function-25-photo/05.jpg",
      "/gallery/2025-26-annual-function-25-photo/06.jpg",
      "/gallery/2025-26-annual-function-25-photo/07.jpg",
      "/gallery/2025-26-annual-function-25-photo/08.jpg",
      "/gallery/2025-26-annual-function-25-photo/09.jpg",
      "/gallery/2025-26-annual-function-25-photo/10.jpg",
      "/gallery/2025-26-annual-function-25-photo/11.jpg",
      "/gallery/2025-26-annual-function-25-photo/12.jpg",
      "/gallery/2025-26-annual-function-25-photo/13.jpg",
      "/gallery/2025-26-annual-function-25-photo/14.jpg",
      "/gallery/2025-26-annual-function-25-photo/15.jpg",
      "/gallery/2025-26-annual-function-25-photo/16.jpg",
      "/gallery/2025-26-annual-function-25-photo/17.jpg",
      "/gallery/2025-26-annual-function-25-photo/18.jpg",
      "/gallery/2025-26-annual-function-25-photo/19.jpg",
      "/gallery/2025-26-annual-function-25-photo/20.jpg",
      "/gallery/2025-26-annual-function-25-photo/21.jpg",
      "/gallery/2025-26-annual-function-25-photo/22.jpg",
      "/gallery/2025-26-annual-function-25-photo/23.jpg",
      "/gallery/2025-26-annual-function-25-photo/24.jpg"
    ],
    "cover": "/gallery/2025-26-annual-function-25-photo/01.jpg",
    "count": 24
  },
  {
    "title": "Event Photos Ashadhi Ekadashi",
    "year": "2025-26",
    "slug": "2025-26-event-photos-ashadhi-ekadashi",
    "source": "Event Photos - Ashadhi Ekadashi",
    "images": [
      "/gallery/2025-26-event-photos-ashadhi-ekadashi/01.jpg",
      "/gallery/2025-26-event-photos-ashadhi-ekadashi/02.jpg",
      "/gallery/2025-26-event-photos-ashadhi-ekadashi/03.jpg",
      "/gallery/2025-26-event-photos-ashadhi-ekadashi/04.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-ashadhi-ekadashi/01.jpg",
    "count": 4
  },
  {
    "title": "Event Photos Azadi Ka MArut Mahostav",
    "year": "2025-26",
    "slug": "2025-26-event-photos-azadi-ka-marut-mahostav",
    "source": "Event Photos - Azadi Ka MArut Mahostav",
    "images": [
      "/gallery/2025-26-event-photos-azadi-ka-marut-mahostav/01.jpg",
      "/gallery/2025-26-event-photos-azadi-ka-marut-mahostav/02.jpg",
      "/gallery/2025-26-event-photos-azadi-ka-marut-mahostav/03.jpg",
      "/gallery/2025-26-event-photos-azadi-ka-marut-mahostav/04.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-azadi-ka-marut-mahostav/01.jpg",
    "count": 4
  },
  {
    "title": "Event Photos Children Day",
    "year": "2025-26",
    "slug": "2025-26-event-photos-children-day",
    "source": "Event Photos - Children Day",
    "images": [
      "/gallery/2025-26-event-photos-children-day/01.jpg",
      "/gallery/2025-26-event-photos-children-day/02.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-children-day/01.jpg",
    "count": 2
  },
  {
    "title": "Event Photos Clay Modelling",
    "year": "2025-26",
    "slug": "2025-26-event-photos-clay-modelling",
    "source": "Event Photos - Clay Modelling",
    "images": [
      "/gallery/2025-26-event-photos-clay-modelling/01.jpg",
      "/gallery/2025-26-event-photos-clay-modelling/02.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-clay-modelling/01.jpg",
    "count": 2
  },
  {
    "title": "Event Photos Daughters Day",
    "year": "2025-26",
    "slug": "2025-26-event-photos-daughters-day",
    "source": "Event Photos - Daughters Day",
    "images": [
      "/gallery/2025-26-event-photos-daughters-day/01.jpg",
      "/gallery/2025-26-event-photos-daughters-day/02.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-daughters-day/01.jpg",
    "count": 2
  },
  {
    "title": "Event Photos Dussehra Celebration",
    "year": "2025-26",
    "slug": "2025-26-event-photos-dussehra-celebration",
    "source": "Event Photos - Dussehra Celebration",
    "images": [
      "/gallery/2025-26-event-photos-dussehra-celebration/01.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-dussehra-celebration/01.jpg",
    "count": 1
  },
  {
    "title": "Event Photos Friut Chat Party",
    "year": "2025-26",
    "slug": "2025-26-event-photos-friut-chat-party",
    "source": "Event Photos - Friut Chat Party",
    "images": [
      "/gallery/2025-26-event-photos-friut-chat-party/01.jpg",
      "/gallery/2025-26-event-photos-friut-chat-party/02.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-friut-chat-party/01.jpg",
    "count": 2
  },
  {
    "title": "Event Photos Janmashtami",
    "year": "2025-26",
    "slug": "2025-26-event-photos-janmashtami",
    "source": "Event Photos - Janmashtami",
    "images": [
      "/gallery/2025-26-event-photos-janmashtami/01.jpg",
      "/gallery/2025-26-event-photos-janmashtami/02.jpg",
      "/gallery/2025-26-event-photos-janmashtami/03.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-janmashtami/01.jpg",
    "count": 3
  },
  {
    "title": "Event Photos Raksha Bandhan",
    "year": "2025-26",
    "slug": "2025-26-event-photos-raksha-bandhan",
    "source": "Event Photos - Raksha Bandhan",
    "images": [
      "/gallery/2025-26-event-photos-raksha-bandhan/01.jpg",
      "/gallery/2025-26-event-photos-raksha-bandhan/02.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-raksha-bandhan/01.jpg",
    "count": 2
  },
  {
    "title": "Event Photos Sprout Party",
    "year": "2025-26",
    "slug": "2025-26-event-photos-sprout-party",
    "source": "Event Photos - Sprout Party",
    "images": [
      "/gallery/2025-26-event-photos-sprout-party/01.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-sprout-party/01.jpg",
    "count": 1
  },
  {
    "title": "Event Photos Surrounding Cleanliness",
    "year": "2025-26",
    "slug": "2025-26-event-photos-surrounding-cleanliness",
    "source": "Event Photos - Surrounding cleanliness",
    "images": [
      "/gallery/2025-26-event-photos-surrounding-cleanliness/01.jpg",
      "/gallery/2025-26-event-photos-surrounding-cleanliness/02.jpg"
    ],
    "cover": "/gallery/2025-26-event-photos-surrounding-cleanliness/01.jpg",
    "count": 2
  },
  {
    "title": "Science Exhibition 25",
    "year": "2025-26",
    "slug": "2025-26-science-exhibition-25",
    "source": "Science Exhibition 25",
    "images": [
      "/gallery/2025-26-science-exhibition-25/01.jpg",
      "/gallery/2025-26-science-exhibition-25/02.jpg",
      "/gallery/2025-26-science-exhibition-25/03.jpg",
      "/gallery/2025-26-science-exhibition-25/04.jpg",
      "/gallery/2025-26-science-exhibition-25/05.jpg",
      "/gallery/2025-26-science-exhibition-25/06.jpg",
      "/gallery/2025-26-science-exhibition-25/07.jpg",
      "/gallery/2025-26-science-exhibition-25/08.jpg",
      "/gallery/2025-26-science-exhibition-25/09.jpg",
      "/gallery/2025-26-science-exhibition-25/10.jpg",
      "/gallery/2025-26-science-exhibition-25/11.jpg",
      "/gallery/2025-26-science-exhibition-25/12.jpg",
      "/gallery/2025-26-science-exhibition-25/13.jpg",
      "/gallery/2025-26-science-exhibition-25/14.jpg",
      "/gallery/2025-26-science-exhibition-25/15.jpg",
      "/gallery/2025-26-science-exhibition-25/16.jpg"
    ],
    "cover": "/gallery/2025-26-science-exhibition-25/01.jpg",
    "count": 16
  },
  {
    "title": "Sport Day 25",
    "year": "2025-26",
    "slug": "2025-26-sport-day-25",
    "source": "Sport Day 25",
    "images": [
      "/gallery/2025-26-sport-day-25/01.jpg",
      "/gallery/2025-26-sport-day-25/02.jpg",
      "/gallery/2025-26-sport-day-25/03.jpg",
      "/gallery/2025-26-sport-day-25/04.jpg",
      "/gallery/2025-26-sport-day-25/05.jpg",
      "/gallery/2025-26-sport-day-25/06.jpg",
      "/gallery/2025-26-sport-day-25/07.jpg",
      "/gallery/2025-26-sport-day-25/08.jpg",
      "/gallery/2025-26-sport-day-25/09.jpg",
      "/gallery/2025-26-sport-day-25/10.jpg",
      "/gallery/2025-26-sport-day-25/11.jpg",
      "/gallery/2025-26-sport-day-25/12.jpg",
      "/gallery/2025-26-sport-day-25/13.jpg",
      "/gallery/2025-26-sport-day-25/14.jpg",
      "/gallery/2025-26-sport-day-25/15.jpg",
      "/gallery/2025-26-sport-day-25/16.jpg",
      "/gallery/2025-26-sport-day-25/17.jpg",
      "/gallery/2025-26-sport-day-25/18.jpg",
      "/gallery/2025-26-sport-day-25/19.jpg",
      "/gallery/2025-26-sport-day-25/20.jpg",
      "/gallery/2025-26-sport-day-25/21.jpg"
    ],
    "cover": "/gallery/2025-26-sport-day-25/01.jpg",
    "count": 21
  },
  {
    "title": "Achievement",
    "year": "2026-27",
    "slug": "2026-27-achievement",
    "source": "Achievement",
    "images": [
      "/gallery/2026-27-achievement/01.jpg",
      "/gallery/2026-27-achievement/02.jpg",
      "/gallery/2026-27-achievement/03.jpg",
      "/gallery/2026-27-achievement/04.jpg",
      "/gallery/2026-27-achievement/05.jpg",
      "/gallery/2026-27-achievement/06.jpg",
      "/gallery/2026-27-achievement/07.jpg"
    ],
    "cover": "/gallery/2026-27-achievement/01.jpg",
    "count": 7
  },
  {
    "title": "Admission Pamplet",
    "year": "2026-27",
    "slug": "2026-27-admission-pamplet",
    "source": "Admission Pamplet",
    "images": [
      "/gallery/2026-27-admission-pamplet/01.jpg",
      "/gallery/2026-27-admission-pamplet/02.jpg",
      "/gallery/2026-27-admission-pamplet/03.jpg"
    ],
    "cover": "/gallery/2026-27-admission-pamplet/01.jpg",
    "count": 3
  },
  {
    "title": "Fireless Cooking",
    "year": "2026-27",
    "slug": "2026-27-fireless-cooking",
    "source": "fireless Cooking",
    "images": [
      "/gallery/2026-27-fireless-cooking/01.jpg",
      "/gallery/2026-27-fireless-cooking/02.jpg",
      "/gallery/2026-27-fireless-cooking/03.jpg",
      "/gallery/2026-27-fireless-cooking/04.jpg",
      "/gallery/2026-27-fireless-cooking/05.jpg",
      "/gallery/2026-27-fireless-cooking/06.jpg",
      "/gallery/2026-27-fireless-cooking/07.jpg",
      "/gallery/2026-27-fireless-cooking/08.jpg",
      "/gallery/2026-27-fireless-cooking/09.jpg"
    ],
    "cover": "/gallery/2026-27-fireless-cooking/01.jpg",
    "count": 9
  },
  {
    "title": "Fruit Chat Party",
    "year": "2026-27",
    "slug": "2026-27-fruit-chat-party",
    "source": "Fruit chat Party",
    "images": [
      "/gallery/2026-27-fruit-chat-party/01.jpg",
      "/gallery/2026-27-fruit-chat-party/02.jpg",
      "/gallery/2026-27-fruit-chat-party/03.jpg"
    ],
    "cover": "/gallery/2026-27-fruit-chat-party/01.jpg",
    "count": 3
  },
  {
    "title": "Independence Day",
    "year": "2026-27",
    "slug": "2026-27-independence-day",
    "source": "Independence Day",
    "images": [
      "/gallery/2026-27-independence-day/01.jpg",
      "/gallery/2026-27-independence-day/02.jpg"
    ],
    "cover": "/gallery/2026-27-independence-day/01.jpg",
    "count": 2
  },
  {
    "title": "Movie Day",
    "year": "2026-27",
    "slug": "2026-27-movie-day",
    "source": "Movie Day",
    "images": [
      "/gallery/2026-27-movie-day/01.jpg",
      "/gallery/2026-27-movie-day/02.jpg",
      "/gallery/2026-27-movie-day/03.jpg",
      "/gallery/2026-27-movie-day/04.jpg",
      "/gallery/2026-27-movie-day/05.jpg",
      "/gallery/2026-27-movie-day/06.jpg",
      "/gallery/2026-27-movie-day/07.jpg",
      "/gallery/2026-27-movie-day/08.jpg",
      "/gallery/2026-27-movie-day/09.jpg"
    ],
    "cover": "/gallery/2026-27-movie-day/01.jpg",
    "count": 9
  },
  {
    "title": "Rainbow",
    "year": "2026-27",
    "slug": "2026-27-rainbow",
    "source": "Rainbow",
    "images": [
      "/gallery/2026-27-rainbow/01.jpg",
      "/gallery/2026-27-rainbow/02.jpg",
      "/gallery/2026-27-rainbow/03.jpg",
      "/gallery/2026-27-rainbow/04.jpg"
    ],
    "cover": "/gallery/2026-27-rainbow/01.jpg",
    "count": 4
  },
  {
    "title": "Republic And Folk Dance",
    "year": "2026-27",
    "slug": "2026-27-republic-and-folk-dance",
    "source": "Republic and folk dance",
    "images": [
      "/gallery/2026-27-republic-and-folk-dance/01.jpg",
      "/gallery/2026-27-republic-and-folk-dance/02.jpg",
      "/gallery/2026-27-republic-and-folk-dance/03.jpg",
      "/gallery/2026-27-republic-and-folk-dance/04.jpg",
      "/gallery/2026-27-republic-and-folk-dance/05.jpg",
      "/gallery/2026-27-republic-and-folk-dance/06.jpg",
      "/gallery/2026-27-republic-and-folk-dance/07.jpg",
      "/gallery/2026-27-republic-and-folk-dance/08.jpg",
      "/gallery/2026-27-republic-and-folk-dance/09.jpg",
      "/gallery/2026-27-republic-and-folk-dance/10.jpg",
      "/gallery/2026-27-republic-and-folk-dance/11.jpg"
    ],
    "cover": "/gallery/2026-27-republic-and-folk-dance/01.jpg",
    "count": 11
  },
  {
    "title": "Roll Play",
    "year": "2026-27",
    "slug": "2026-27-roll-play",
    "source": "Roll Play",
    "images": [
      "/gallery/2026-27-roll-play/01.jpg",
      "/gallery/2026-27-roll-play/02.jpg",
      "/gallery/2026-27-roll-play/03.jpg",
      "/gallery/2026-27-roll-play/04.jpg",
      "/gallery/2026-27-roll-play/05.jpg",
      "/gallery/2026-27-roll-play/06.jpg",
      "/gallery/2026-27-roll-play/07.jpg"
    ],
    "cover": "/gallery/2026-27-roll-play/01.jpg",
    "count": 7
  },
  {
    "title": "Sholka Recitation",
    "year": "2026-27",
    "slug": "2026-27-sholka-recitation",
    "source": "sholka Recitation",
    "images": [
      "/gallery/2026-27-sholka-recitation/01.jpg",
      "/gallery/2026-27-sholka-recitation/02.jpg",
      "/gallery/2026-27-sholka-recitation/03.jpg",
      "/gallery/2026-27-sholka-recitation/04.jpg",
      "/gallery/2026-27-sholka-recitation/05.jpg",
      "/gallery/2026-27-sholka-recitation/06.jpg",
      "/gallery/2026-27-sholka-recitation/07.jpg"
    ],
    "cover": "/gallery/2026-27-sholka-recitation/01.jpg",
    "count": 7
  },
  {
    "title": "Yoga Day",
    "year": "2026-27",
    "slug": "2026-27-Yoga-day",
    "source": "Yoga day",
    "images": [
      "/gallery/2026-27-Yoga-day/1.jpeg",
      "/gallery/2026-27-Yoga-day/2.jpeg",
      "/gallery/2026-27-Yoga-day/3.jpeg",
      "/gallery/2026-27-Yoga-day/4.jpeg",
      "/gallery/2026-27-Yoga-day/5.jpeg",
      "/gallery/2026-27-Yoga-day/6.jpeg",
      "/gallery/2026-27-Yoga-day/7.jpeg",
      "/gallery/2026-27-Yoga-day/8.jpeg",
      "/gallery/2026-27-Yoga-day/9.jpeg",
      "/gallery/2026-27-Yoga-day/10.jpeg"
    ],
    "cover": "/gallery/2026-27-Yoga-day/1.jpeg",
    "count": 10
  }
];

export const galleryItems = galleryItemsData.map((item) => ({
  ...item,
  cover: assetPath(item.cover),
  images: item.images.map(assetPath),
}));
