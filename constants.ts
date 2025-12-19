
import { Room, RoomStatus } from './types';

export const ROOMS_DATA: Room[] = [
  {
    id: '1',
    name: 'Innovation Lab',
    location: 'Building A, Floor 3',
    pricePerHour: 45,
    capacity: 10,
    status: RoomStatus.AVAILABLE,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBS-TMLZLiDT5DpX6z_67LLNdOPqMW7m2pGagXo1I6VFrMc7U6dCKZnM28XMaz7D4U8zbFTs_xgHJn7hrqR442JRenU7IwGreLXZUwcg4iBsvOOaG1cCkIPZbsFpzysOl-rA0HjEbysvcW5YBZSk0oL4pDVtkhDXEiOjhf02lxjC0J8X-OKmYwJE5-Gb05sNya-uywT2LRVe0wtAJk72kZgoo72w42irBIk-vKM8mrbviWuerEj4gnZmcdA3j3vuUl-O0ZbGOEdL0U',
    equipment: ['WiFi', 'HD Video'],
    isFavorite: true,
    availability: [
      { start: '08:00', end: '10:00', isBooked: false, widthPercentage: 20 },
      { start: '10:00', end: '13:00', isBooked: true, widthPercentage: 30 },
      { start: '13:00', end: '14:00', isBooked: false, widthPercentage: 10 },
      { start: '14:00', end: '15:30', isBooked: true, widthPercentage: 15 },
      { start: '15:30', end: '18:00', isBooked: false, widthPercentage: 25 },
    ]
  },
  {
    id: '2',
    name: 'Focus Pod 2',
    location: 'Building B, Floor 1',
    pricePerHour: 20,
    capacity: 2,
    status: RoomStatus.AVAILABLE,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANwe2eKdJZpOC0taZXpT2sAYXMFlEi5_yRt4LPoRLc3JzitmkIXX1pli-3sHjlFH54yo-cUj41V5V7FZbEhHyK1RJskAzHXACWj8OcA5MzA87GxIu2H_TFkmuIo6MbY90z1f9BnaeH12s0XB-u4A2BRJlrfS0u6hBaZAtR7Sgim1dmCWRGjfROtp_lswARQge8N_OW4kTR2BjFoNfpgXPU4ZgSgsQTKpyDWIM-_KZoO5PCNQjKkeOe4KXcPB4GekBsRl2uT6y34Hc',
    equipment: ['Power'],
    availability: [
      { start: '08:00', end: '14:00', isBooked: false, widthPercentage: 60 },
      { start: '14:00', end: '16:00', isBooked: true, widthPercentage: 20 },
      { start: '16:00', end: '18:00', isBooked: false, widthPercentage: 20 },
    ]
  },
  {
    id: '3',
    name: 'Executive Hall',
    location: 'Headquarters, Floor 10',
    pricePerHour: 120,
    capacity: 24,
    status: RoomStatus.FULLY_BOOKED,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAiBwTbFr93xKNUQhTkKLYr8RcSzQJHEHpaz05f39RXZtQhJmKsdzpe7s9tm9lvHNg0_06u9sSZHu-7CdWWJn1uwuByLgmjQz96d6ZctOtEveQ_dRIp13QdQc2FXsmgNrSHfpCWoWtMPMuOtPP4f0XmjqrcD1zdhJtsNPm9lEc2TRNI7s5-r0pEUyd1C7PAYHWTAYqDGqREttRm86UgFhq34_qPiazJbJ1qxwnTl9GoEatNOuEZec55qmutgVV71Xpu_u4UY2O5Kc',
    equipment: ['Projector', 'Audio'],
    availability: [
      { start: '08:00', end: '18:00', isBooked: true, widthPercentage: 100 },
    ]
  },
  {
    id: '4',
    name: 'Creative Studio',
    location: 'Design Wing, Floor 2',
    pricePerHour: 60,
    capacity: 8,
    status: RoomStatus.AVAILABLE,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADdjpWVilyrQq2cc_zt3GjdvYx7b2CyMZGKwUNwxnGcmE1IG9vXuXjSKHJLJsoWCHkVIi7HU4xZ1NV4C-2KLCds-Qs7tVWzkeKX_NQ30VFTFnFFFChfUItgsg9F_XszJxedmkO6PbBu3gmb1zxfVvZ2CiQQ-oYWfQ5kudYxk8OyCRdY4VqH3Hm4zy970AqDR_PLtyS3_2bUuw5Qvib8BoaghW9HgXYit-eNazqpZAYpqTbT7wXdHRi5uk5BACDBhjY1tB0dY0T2Bw',
    equipment: ['Whiteboard'],
    availability: [
      { start: '08:00', end: '09:00', isBooked: true, widthPercentage: 10 },
      { start: '09:00', end: '13:00', isBooked: false, widthPercentage: 40 },
      { start: '13:00', end: '14:00', isBooked: true, widthPercentage: 10 },
      { start: '14:00', end: '18:00', isBooked: false, widthPercentage: 40 },
    ]
  },
  {
    id: '5',
    name: 'Room 404',
    location: 'Building C, Floor 4',
    pricePerHour: 30,
    capacity: 6,
    status: RoomStatus.MAINTENANCE,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATavminVqmvYCt0XGiZjaMnQUgkYbr-HNbnMQgO89t2m91ZM5Ww3ueqjzu_rbQRmQTDFCSGkiGHBZks3i4dVs1Renpbt5T9d3tuESp63pQDIqnHJe4r2QNwu2yaTXWabfPAXKU-XMnbZrPiFTAmrArjicZtSMacXd7QfoVaMmISSPuxt6vxjw15iDwoKpaw4p5-flAOrLSdyGdXSCelNqpszZGYC7NlRiLZ5Pm0Uwewthi1uhbe0bGVo_i5oI53LRzxHWZCBiN-70',
    equipment: ['TV'],
    availability: []
  },
  {
    id: '6',
    name: 'Open Space A',
    location: 'Lobby Level',
    pricePerHour: 15,
    capacity: 4,
    status: RoomStatus.AVAILABLE,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp2tcURkqHYN2AQk3u3CWT3n6dFNyRqeoUf_6sRmvq1w9cjs-1xfdr9WJjikNtDpiW2ZvK9a8H_O2V-Isa94w4oJNAhRu3DJpTPNzC_6hJP-2oTlMbImh57bpcBCrGq6jjIrmt6q20BeavC2ry_pnAV6QFR9gtF3HVZ5d8TJIP6zPbWU5aPQ117wiTCNtXXB-at8sPtjJ1EqLH28Wwvrwj1m9W2FTk8BAF7_7WZKbr-WvRbmtoFjYWf9fQZ3QFc2MlTAlT5cMHCNk',
    equipment: ['Coffee Bar'],
    availability: [
      { start: '08:00', end: '16:00', isBooked: false, widthPercentage: 80 },
      { start: '16:00', end: '18:00', isBooked: true, widthPercentage: 20 },
    ]
  }
];

export const USER_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuA7qIDmQDal40KaNv1-MQQpxJMMYxYudUxh8SVdLpDMrrO_kg4FIoBdW9mmmetI9ZScePswl_NvxhXAwIEjuaLsqIrlOYZWP6M4Bk7KJWa4MMUmnUh8Xhaw3-FjgIq6L9swQLuvyPHY4_JDBTgu4Th6PMJHGjLVyreyy1Qp4ilHsSfeunW37XsX01sgKtrRtJBlKn01IOiIhEaNwo6XeAnofxEqBMUDJT0CXER8817KJVrRukcmNaj_G2HzkRrOprey5VaPIWEKcq0";
