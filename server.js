const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON request bodies

// Sample data
const sampleData = [
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "604061113b0742898784103e18451b3d",
      "weight": null,
      "occupations": null,
      "field_offices": [
        "portland"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $5,000 for information leading to the arrest and conviction of the individuals involved in the vandalism and/or destruction of government property in Eugene, Oregon.",
      "sex": null,
      "hair": null,
      "ncic": null,
      "dates_of_birth_used": null,
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Seeking Information"
      ],
      "aliases": null,
      "race_raw": null,
      "suspects": null,
      "publication": "2026-02-10T09:58:00",
      "title": "CIVIL UNREST - OREGON",
      "coordinates": [],
      "hair_raw": null,
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EOn January 30, 2026, 400 to 500 people participated in an anti-ICE protest at the Federal Building in Eugene, Oregon.  The protest turned into a riot in which the individuals broke windows, spray-painted federal property, and threw rocks at law enforcement officers.  The FBI seeks information that will lead to the identification of any individuals involved in the vandalism and/or destruction of government property.\u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E\r\n\u003Cp\u003EThe unknown suspect shown above was seen in the area and is described as being White with dark hair.  The individual was wearing dark clothing, dark shoes with white soles, tape on the arms, and goggles.\u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": null,
      "person_classification": "Main",
      "description": "Unknown Suspect\r\nEugene, Oregon\r\nJanuary 30, 2026",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape3.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape3.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape3.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape4.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape4.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape4.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape5.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape5.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape5.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3/portlandarmtape2.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": null,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/seeking-info/civil-unrest-oregon-3",
      "eyes_raw": null,
      "weight_max": null,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-3",
      "possible_states": null,
      "modified": "2026-04-07T16:26:06+00:00",
      "reward_max": 0,
      "race": null,
      "height_max": null,
      "place_of_birth": null,
      "height_min": null,
      "poster_classification": "information",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/604061113b0742898784103e18451b3d"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "de6fe82fedf64b38b0a1bb97accd80bf",
      "weight": null,
      "occupations": null,
      "field_offices": [
        "portland"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $5,000 for information leading to the arrest and conviction of the individuals involved in the vandalism and/or destruction of government property in Eugene, Oregon.",
      "sex": null,
      "hair": null,
      "ncic": null,
      "dates_of_birth_used": null,
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Seeking Information"
      ],
      "aliases": null,
      "race_raw": null,
      "suspects": null,
      "publication": "2026-02-10T09:58:00",
      "title": "CIVIL UNREST - OREGON",
      "coordinates": [],
      "hair_raw": null,
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EOn January 30, 2026, 400 to 500 people participated in an anti-ICE protest at the Federal Building in Eugene, Oregon.  The protest turned into a riot in which the individuals broke windows, spray-painted federal property, and threw rocks at law enforcement officers.  The FBI seeks information that will lead to the identification of any individuals involved in the vandalism and/or destruction of government property.\u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E\r\n\u003Cp\u003EThe unknown suspect shown above was seen in the area and is described as a White male with dark hair.  He was wearing all dark clothing, a black mask, dark shoes with white soles, and goggles.\u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": null,
      "person_classification": "Main",
      "description": "Unknown Suspect\r\nEugene, Oregon\r\nJanuary 30, 2026",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles2.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles3.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles3.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles3.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles4.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles4.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2/portlandgoggles4.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": null,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/seeking-info/civil-unrest-oregon-2",
      "eyes_raw": null,
      "weight_max": null,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/seeking-info/civil-unrest-oregon-2",
      "possible_states": null,
      "modified": "2026-04-07T16:04:52+00:00",
      "reward_max": 0,
      "race": null,
      "height_max": null,
      "place_of_birth": null,
      "height_min": null,
      "poster_classification": "information",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/de6fe82fedf64b38b0a1bb97accd80bf"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/download.pdf",
          "name": "English"
        },
        {
          "url": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/bradleyspanish2026.pdf/@@download/file/bradleyspanish2026.pdf",
          "name": "EN ESPAOL"
        }
      ],
      "age_range": null,
      "uid": "3655754556789142b13969b940b93c2b",
      "weight": "120 pounds",
      "occupations": null,
      "field_offices": [
        "washingtondc"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $100,000 for information leading to the recovery of Amy Lynn Bradley and information that leads to the identification, arrest, and conviction of the person(s) responsible for her disappearance.",
      "sex": "Female",
      "hair": "brown",
      "ncic": null,
      "dates_of_birth_used": [
        "May 12, 1974"
      ],
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Kidnappings and Missing Persons"
      ],
      "aliases": null,
      "race_raw": "White",
      "suspects": null,
      "publication": "2010-09-13T15:25:00",
      "title": "AMY LYNN BRADLEY",
      "coordinates": [],
      "hair_raw": "Short Brown",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EAmy Lynn Bradley, while on a family cruise to the Caribbean, went missing from the Royal Caribbean International Cruise Line’s ship \u003Cem\u003ERhapsody of the Seas\u003C/em\u003E.  On Saturday, March 21, 1998, the vessel departed San Juan, Puerto Rico, and traveled to its first port of call, the island of Aruba.  On Monday, March 23, 1998, \u003Cem\u003ERhapsody of the Seas\u003C/em\u003E departed Aruba and was traveling in international waters to its next island port of Curacao, Netherlands Antilles.  During the early morning hours of Tuesday, March 24, 1998, Amy Lynn Bradley went missing.  The vessel later departed Curacao and continued on to the island of St. Martin (Sint Maarten) and further traveled to St. Thomas, United States Virgin Islands, before returning to San Juan, Puerto Rico, on Saturday, March 28, 1998.\u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": "green",
      "person_classification": "Victim",
      "description": "March 24, 1998",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/bradleyshorthairaged.jpg/@@images/image/large",
          "caption": "Photograph age progressed to 42 years old",
          "thumb": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/bradleyshorthairaged.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/bradleyshorthairaged.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/bradleylonghairaged.jpg/@@images/image/large",
          "caption": "Photograph age progressed to 42 years old",
          "thumb": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/bradleylonghairaged.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley/bradleylonghairaged.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": 120,
      "additional_information": null,
      "remarks": "\u003Cp\u003EBradley has the following tattoos: a Tasmanian Devil spinning a basketball on her shoulder; the sun on her lower back; a Chinese symbol on her right ankle; and a Gecko lizard on her navel. She also has a navel ring.\u003C/p\u003E",
      "path": "/wanted/kidnap/amy-lynn-bradley",
      "eyes_raw": "Green",
      "weight_max": 120,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/kidnap/amy-lynn-bradley",
      "possible_states": null,
      "modified": "2026-04-02T17:28:17+00:00",
      "reward_max": 0,
      "race": "white",
      "height_max": 66,
      "place_of_birth": "Petersburg, Virginia",
      "height_min": 66,
      "poster_classification": "missing",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/3655754556789142b13969b940b93c2b"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/kidnap/miguel-oliveras/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "9b1a6571e02e4755b1bb2ce94f71b0b6",
      "weight": "170 pounds",
      "occupations": null,
      "field_offices": [
        "boston"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $25,000 for information leading to the recovery of Miguel Oliveras.",
      "sex": "Male",
      "hair": "black",
      "ncic": null,
      "dates_of_birth_used": [
        "December 7, 1981"
      ],
      "caution": null,
      "nationality": "American",
      "age_min": null,
      "age_max": null,
      "scars_and_marks": "Oliveras has tattoos on his arms, neck, back, shoulder and hand.",
      "subjects": [
        "Kidnappings and Missing Persons"
      ],
      "aliases": null,
      "race_raw": "White (Hispanic)",
      "suspects": null,
      "publication": "2025-03-13T08:48:00",
      "title": "MIGUEL OLIVERAS",
      "coordinates": [],
      "hair_raw": "Black",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EThe Federal Bureau of Investigation’s Southern Maine Gang Task Force, and the Portland Police Department in Maine, are investigating the suspicious disappearance of Miguel Oliveras and are asking for the public’s assistance in locating him or his remains.  Oliveras, of Hyde Park, Massachusetts, was last seen around 1:00 a.m. on September 2, 2006, at the Platinum Plus Nightclub on Riverside Street in Portland, Maine.  At that time, he was wearing a gray camouflage long-sleeved shirt with a white t-shirt over it, green cargo shorts, and white sneakers.\u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": "brown",
      "person_classification": "Main",
      "description": "September 2, 2006\r\nPortland, Maine",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/kidnap/miguel-oliveras/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/kidnap/miguel-oliveras/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/miguel-oliveras/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/miguel-oliveras/olveras2.png/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/kidnap/miguel-oliveras/olveras2.png/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/miguel-oliveras/olveras2.png"
        }
      ],
      "possible_countries": null,
      "weight_min": 170,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/kidnap/miguel-oliveras",
      "eyes_raw": "Brown",
      "weight_max": 170,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/kidnap/miguel-oliveras",
      "possible_states": null,
      "modified": "2026-04-01T22:18:45+00:00",
      "reward_max": 0,
      "race": "hispanic",
      "height_max": 71,
      "place_of_birth": "Hyde Park, Massachusetts",
      "height_min": 71,
      "poster_classification": "missing",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/9b1a6571e02e4755b1bb2ce94f71b0b6"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "525c64c8a82940e3aaae18c532cc3019",
      "weight": "130 to 140 pounds",
      "occupations": null,
      "field_offices": [
        "billings"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $15,000 for information leading to the recovery of Sa'Wade Birdinground.",
      "sex": "Female",
      "hair": "brown",
      "ncic": null,
      "dates_of_birth_used": [
        "September 20, 2011"
      ],
      "caution": null,
      "nationality": "American",
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Kidnappings and Missing Persons",
        "Indian Country",
        "Case of the Week"
      ],
      "aliases": null,
      "race_raw": "Native American",
      "suspects": null,
      "publication": "2024-10-22T11:00:00",
      "title": "SA'WADE BIRDINGROUND",
      "coordinates": [],
      "hair_raw": "Brown, Curly",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003ESa'Wade Birdinground was last seen at her family's residence in Garryowen, Montana, within the boundaries of the Crow Indian Reservation, after approximately 11:00 p.m., on October 6, 2024. \u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E\r\n\u003Cp\u003EShe was last seen wearing a black hoodie with mushrooms on it, an anime t-shirt, basketball shorts, and purple slip-on Skechers-brand shoes.  She may have a black and purple Adidas backpack with her.  She is known to wear an elk tooth necklace.\u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": "brown",
      "person_classification": "Main",
      "description": "October 6, 2024\r\nGarryowen, Montana",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/birdinground2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/birdinground2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/birdinground2.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/birdinground3.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/birdinground3.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground/birdinground3.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": 130,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/kidnap/sawade-birdinground",
      "eyes_raw": "Brown",
      "weight_max": 140,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/kidnap/sawade-birdinground",
      "possible_states": null,
      "modified": "2026-04-01T22:18:21+00:00",
      "reward_max": 0,
      "race": "native",
      "height_max": 65,
      "place_of_birth": "Montana",
      "height_min": 64,
      "poster_classification": "missing",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/525c64c8a82940e3aaae18c532cc3019"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sean-suojanen---homicide-suspect---port-richey-florida/suojanen.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "8b8e74f63b9e47d0829bcb261be85dd2",
      "weight": "250 pounds",
      "occupations": null,
      "field_offices": null,
      "locations": null,
      "reward_text": null,
      "sex": "Male",
      "hair": "blond",
      "ncic": null,
      "dates_of_birth_used": null,
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "ViCAP Homicides and Sexual Assaults"
      ],
      "aliases": null,
      "race_raw": "White",
      "suspects": null,
      "publication": "2026-03-31T13:40:00",
      "title": "SEAN SUOJANEN - HOMICIDE SUSPECT - PORT RICHEY, FLORIDA",
      "coordinates": [],
      "hair_raw": "Dark Blond",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EOn December 20, 2023, Jennifer Suojanen was found murdered in her Port Richey, Florida, residence. Her husband, Sean Suojanen, is currently wanted in connection with this homicide. He was last seen on December 21, 2023, near Margaret Drive in Port Richey.  Anyone with information is asked to contact the Pasco County Sheriff’s Office.\u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": "brown",
      "person_classification": "Main",
      "description": "December 20, 2023\r\nPort Richey, Florida",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sean-suojanen---homicide-suspect---port-richey-florida/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sean-suojanen---homicide-suspect---port-richey-florida/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sean-suojanen---homicide-suspect---port-richey-florida/@@images/image"
        }
      ],
      "possible_countries": null,
      "weight_min": 250,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/vicap/homicides-and-sexual-assaults/sean-suojanen---homicide-suspect---port-richey-florida",
      "eyes_raw": "Brown",
      "weight_max": 250,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sean-suojanen---homicide-suspect---port-richey-florida",
      "possible_states": null,
      "modified": "2026-03-31T18:45:12+00:00",
      "reward_max": 0,
      "race": "white",
      "height_max": 72,
      "place_of_birth": null,
      "height_min": 72,
      "poster_classification": "default",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/8b8e74f63b9e47d0829bcb261be85dd2"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/download.pdf",
          "name": "English"
        },
        {
          "url": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/sepulvedaspanish.pdf/@@download/file/SepulvedaSpanish.pdf",
          "name": "EN ESPAOL"
        }
      ],
      "age_range": null,
      "uid": "85b1593861154d7884e0fc1fcc2582e7",
      "weight": "125 pounds",
      "occupations": [
        "Tire Shop Owner"
      ],
      "field_offices": [
        "sanjuan"
      ],
      "locations": null,
      "reward_text": null,
      "sex": "Male",
      "hair": "black",
      "ncic": null,
      "dates_of_birth_used": [
        "January 3, 1993"
      ],
      "caution": "\u003Cp\u003EWilfredo Pujols-Sepulveda is wanted for his alleged involvement in firearms and narcotics trafficking with cocaine in Puerto Rico.  On March 19, 2026, a federal arrest warrant was issued by the United States District Court for the District of Puerto Rico, San Juan, Puerto Rico, after Pujols-Sepulveda was charged federally with Possession of a Firearm by a Prohibited Person (Felon); Possession of a Machine Gun; Firearms Trafficking; and Possession with Intent to Distribute Cocaine Base.\u003C/p\u003E",
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": "Pujols-Sepulveda has tattoos on his forearms.",
      "subjects": [
        "Criminal Enterprise Investigations"
      ],
      "aliases": [
        "“Fredy”"
      ],
      "race_raw": null,
      "suspects": null,
      "publication": "2026-03-20T13:46:00",
      "title": "WILFREDO PUJOLS-SEPULVEDA",
      "coordinates": [],
      "hair_raw": "Black",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": null,
      "status": "na",
      "legat_names": null,
      "eyes": "brown",
      "person_classification": "Main",
      "description": "Possession of a Firearm by a Prohibited Person (Felon); Possession of a Machine Gun; Firearms Trafficking; Possession with Intent to Distribute Cocaine Base",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/sepulveda2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/sepulveda2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/sepulveda2.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/sepulveda3.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/sepulveda3.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda/sepulveda3.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": 125,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/cei/wilfredo-pujols-sepulveda",
      "eyes_raw": "Brown",
      "weight_max": 125,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/cei/wilfredo-pujols-sepulveda",
      "possible_states": null,
      "modified": "2026-03-30T15:18:26+00:00",
      "reward_max": 0,
      "race": null,
      "height_max": 63,
      "place_of_birth": "Puerto Rico",
      "height_min": 63,
      "poster_classification": "default",
      "warning_message": "SHOULD BE CONSIDERED ARMED AND DANGEROUS",
      "pathId": "https://api.fbi.gov/@wanted-person/85b1593861154d7884e0fc1fcc2582e7"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/murders/joseph-matos/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "afe37027b23046a6a96f8e42d57d1362",
      "weight": "Approximately 220 pounds",
      "occupations": null,
      "field_offices": [
        "chicago"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $50,000 for information leading to the arrest and conviction of Joseph Matos. Additional reward money may be available.",
      "sex": "Male",
      "hair": "brown",
      "ncic": "W355060022",
      "dates_of_birth_used": [
        "September 9, 1982"
      ],
      "caution": "\u003Cp\u003EJoseph Matos, also known as \"Troubles\", is wanted for his alleged involvement in the murder of a National Guard member in the Belmont Cragin neighborhood of Chicago, Illinois on July 3, 2021. The victim had just graduated from basic training and was walking to his car after leaving a party over the Fourth of July weekend when he was alleged to have been shot and killed by Matos and a fellow gang member.\u003C/p\u003E\r\n\u003Cp\u003EMatos is believed to be a member of the Milwaukee Kings street gang, a criminal organization whose members and associates have engaged in narcotics trafficking and committed acts of violence, including murder and assault, to acquire and preserve the gang’s perceived territory on the North Side of Chicago, Illinois.\u003C/p\u003E\r\n\u003Cp\u003EOn May 14, 2024, an arrest warrant was issued for Matos in the United States District Court, Northern District of Illinois, Eastern Division, Chicago, Illinois, after he was charged with murder in aid of racketeering and murder through the use of a firearm.\u003C/p\u003E",
      "nationality": "American",
      "age_min": null,
      "age_max": null,
      "scars_and_marks": "Matos has the following tattoos: \"M-Town Kings\" on the right side of his neck; \"1300\" on the left side of his neck; \"Move in Silence\" on his right hand; “Trust no one” on his left hand; \"MOST WANTED\" on his belly; \"Heavensent, Hellbound\" on his forearms; and \"Jesus Christopher Matos\" on his chest.",
      "subjects": [
        "Violent Crime - Murders"
      ],
      "aliases": [
        "\"Troubles\"",
        "\"Joey\"",
        "Joseph Matosaka"
      ],
      "race_raw": "White (Hispanic)",
      "suspects": null,
      "publication": "2024-06-25T15:30:00",
      "title": "JOSEPH MATOS",
      "coordinates": [],
      "hair_raw": "Brown",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": null,
      "status": "na",
      "legat_names": null,
      "eyes": "brown",
      "person_classification": "Main",
      "description": "Murder in Aid of Racketeering and Murder Through the Use of a Firearm",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/murders/joseph-matos/@@images/image/large",
          "caption": "Joseph Matos",
          "thumb": "https://www.fbi.gov/wanted/murders/joseph-matos/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/murders/joseph-matos/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-forearm-tattoos.png/@@images/image/large",
          "caption": "Matos Forearm Tattoos",
          "thumb": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-forearm-tattoos.png/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-forearm-tattoos.png"
        },
        {
          "large": "https://www.fbi.gov/wanted/murders/joseph-matos/necktattoos.jpg/@@images/image/large",
          "caption": "Neck Tattoos",
          "thumb": "https://www.fbi.gov/wanted/murders/joseph-matos/necktattoos.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/murders/joseph-matos/necktattoos.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-1300-neck-tattoo.png/@@images/image/large",
          "caption": "Matos \"1300\" Neck Tattoo",
          "thumb": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-1300-neck-tattoo.png/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-1300-neck-tattoo.png"
        },
        {
          "large": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-neck-tattoo.png/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-neck-tattoo.png/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-neck-tattoo.png"
        },
        {
          "large": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-arm-tattoos.png/@@images/image/large",
          "caption": "Matos Hand/Arm Tattoos",
          "thumb": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-arm-tattoos.png/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-arm-tattoos.png"
        },
        {
          "large": "https://www.fbi.gov/wanted/murders/joseph-matos/chest-tattoo.png/@@images/image/large",
          "caption": "Matos Chest Tattoo",
          "thumb": "https://www.fbi.gov/wanted/murders/joseph-matos/chest-tattoo.png/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/murders/joseph-matos/chest-tattoo.png"
        },
        {
          "large": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-body-tattoos.png/@@images/image/large",
          "caption": "Matos Body Tattoos",
          "thumb": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-body-tattoos.png/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/murders/joseph-matos/matos-body-tattoos.png"
        }
      ],
      "possible_countries": null,
      "weight_min": 220,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/murders/joseph-matos",
      "eyes_raw": "Brown",
      "weight_max": 220,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/murders/joseph-matos",
      "possible_states": null,
      "modified": "2026-03-27T19:23:13+00:00",
      "reward_max": 0,
      "race": "hispanic",
      "height_max": 74,
      "place_of_birth": "Illinois",
      "height_min": 74,
      "poster_classification": "default",
      "warning_message": "SHOULD BE CONSIDERED ARMED AND DANGEROUS",
      "pathId": "https://api.fbi.gov/@wanted-person/afe37027b23046a6a96f8e42d57d1362"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/topten/trung-duc-lu/lu-ten-most-wanted-web-version-8-5x11.pdf",
          "name": "English"
        },
        {
          "url": "https://www.fbi.gov/wanted/topten/trung-duc-lu/lu-ten-most-wanted-vietnamese.pdf/@@download/file/Lu Ten Most Wanted Vietnamese.pdf",
          "name": "Trong ting vit"
        }
      ],
      "age_range": null,
      "uid": "e7a26977f1fe4686839699a3e152a84b",
      "weight": "140 pounds",
      "occupations": [
        "Nail Technician"
      ],
      "field_offices": [
        "philadelphia"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $1,000,000 for information leading directly to the arrest of Trung Duc Lu.",
      "sex": "Male",
      "hair": "black",
      "ncic": null,
      "dates_of_birth_used": [
        "October 1, 1980",
        "December 2, 1979",
        "December 9, 1979",
        "November 13, 1980",
        "October 1, 1981",
        "October 10, 1982"
      ],
      "caution": "\u003Cp\u003ETrung Duc Lu is wanted in connection with the August 2014 torture, kidnapping, and murder of two Vietnamese brothers in Philadelphia, Pennsylvania.  A third male was also tortured and kidnapped, but managed to survive the attack.  On July 10, 2019, a federal arrest warrant was issued for Lu in the United States District Court, Eastern District of Pennsylvania, Philadelphia, Pennsylvania, after he was charged with Conspiracy to Commit Kidnapping; Kidnapping (3 Counts); Interstate Travel in Aid of Racketeering; Conspiracy to Collect an Extension of Credit by Extortionate Means; Collection of an Extension of Credit by Extortionate Means; Conspiracy to Distribute Marijuana; and Aiding and Abetting.\u003C/p\u003E",
      "nationality": "Vietnamese",
      "age_min": null,
      "age_max": null,
      "scars_and_marks": "Lu has numerous tattoos including a dragon in the center of his back with the words “Asian Pride” in large script above it, and an unknown tattoo over his left pectoral.  Both of his upper arms are heavily tattooed including a dragon and claw design and a tiger.",
      "subjects": [
        "Ten Most Wanted Fugitives"
      ],
      "aliases": [
        "Trung D. Lu",
        "Tuan Hoang",
        "Phong Le",
        "Phong Van Le",
        "Brendan Lu",
        "Calvin Lu",
        "Trung Lu",
        "Duc Trung",
        "Duc L. Trung",
        "Lu Trung",
        "\"B\""
      ],
      "race_raw": "Asian",
      "suspects": null,
      "publication": "2020-04-29T12:04:00",
      "title": "TRUNG DUC LU",
      "coordinates": [],
      "hair_raw": "Black",
      "languages": [
        "English",
        "Vietnamese"
      ],
      "complexion": null,
      "build": null,
      "details": null,
      "status": "na",
      "legat_names": null,
      "eyes": "brown",
      "person_classification": "Main",
      "description": "Conspiracy to Commit Kidnapping; Kidnapping (3 Counts); Interstate Travel in Aid of Racketeering; Conspiracy to Collect an Extension of Credit by Extortionate Means; Collection of an Extension of Credit by Extortionate Means; Conspiracy to Distribute Marijuana; Aiding and Abetting",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/topten/trung-duc-lu/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/topten/trung-duc-lu/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/topten/trung-duc-lu/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglutattoo2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglutattoo2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglutattoo2.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglutattoo1.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglutattoo1.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglutattoo1.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglu2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglu2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/topten/trung-duc-lu/trunglu2.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": 140,
      "additional_information": null,
      "remarks": "\u003Cp\u003ETrung Duc Lu was born in Vietnam and moved to the United States as a teenager.  He has strong ties to New York City, where he resided in the borough of Queens.  Lu is a suspected member of the Born to Kill street gang, also known as BTK or Canal Boys.  He was last confirmed to be in Vietnam.\u003C/p\u003E",
      "path": "/wanted/topten/trung-duc-lu",
      "eyes_raw": "Brown",
      "weight_max": 140,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/topten/trung-duc-lu",
      "possible_states": null,
      "modified": "2026-03-26T14:59:46+00:00",
      "reward_max": 0,
      "race": "asian",
      "height_max": 67,
      "place_of_birth": "Vietnam",
      "height_min": 67,
      "poster_classification": "ten",
      "warning_message": "SHOULD BE CONSIDERED ARMED AND DANGEROUS AND AN INTERNATIONAL FLIGHT RISK",
      "pathId": "https://api.fbi.gov/@wanted-person/e7a26977f1fe4686839699a3e152a84b"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "341de1cfaa774a158f1ea78815e76d30",
      "weight": "170 pounds",
      "occupations": null,
      "field_offices": [
        "philadelphia"
      ],
      "locations": null,
      "reward_text": null,
      "sex": "Female",
      "hair": "brown",
      "ncic": null,
      "dates_of_birth_used": [
        "July 14, 1988"
      ],
      "caution": "\u003Cp\u003EVanessa O’Rourke is wanted for allegedly fraudulently representing to her family and friends that she had been diagnosed with a terminal form of brain cancer known as a glioblastoma, and told them she needed money to aid in her medical treatment and to support her while she was ill.  Between October of 2015 and July of 2016, O'Rourke further represented to family and friends that she needed to travel to Australia to participate in an experimental treatment for her purported cancer.  Through her false and fraudulent pretenses, her family and others provided money and support.  In or around April of 2016, O'Rourke traveled to Australia, where she engaged in a variety of leisure activities and did not receive any medical treatment.  Upon her return to the United States, O'Rourke enlisted her friends and family to organize two fundraisers on her behalf.  A webpage was established and a benefit event held at a local restaurant in Pennsylvania, both resulting in numerous people providing donations for her purported cancer treatment.  O'Rourke utilized those funds to travel to Australia again in or around 2016, where she again engaged in various leisure activities and received no medical treatment for her nonexistent illness.  O'Rourke was indicted on 15 counts of wire fraud in the United States District Court for the Eastern District of Pennsylvania on May 3, 2018, and a federal warrant was issued for her arrest. \u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E",
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "White-Collar Crime"
      ],
      "aliases": [
        "Vanessa Gulinello",
        "Cecilia Vincent Gaeta Lazaro"
      ],
      "race_raw": "White",
      "suspects": null,
      "publication": "2020-10-13T08:16:00",
      "title": "VANESSA O'ROURKE",
      "coordinates": [],
      "hair_raw": "Brown",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": null,
      "status": "na",
      "legat_names": null,
      "eyes": "brown",
      "person_classification": "Main",
      "description": "Wire Fraud (Fifteen Counts)",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/@@images/image/large",
          "caption": "Photograph taken in 2016",
          "thumb": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/orourke2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/orourke2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/orourke2.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/orourke3.png/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/orourke3.png/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/wcc/vanessa-orourke/orourke3.png"
        }
      ],
      "possible_countries": null,
      "weight_min": 170,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/wcc/vanessa-orourke",
      "eyes_raw": "Brown",
      "weight_max": 170,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/wcc/vanessa-orourke",
      "possible_states": null,
      "modified": "2026-03-26T14:42:27+00:00",
      "reward_max": 0,
      "race": "white",
      "height_max": 67,
      "place_of_birth": null,
      "height_min": 67,
      "poster_classification": "default",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/341de1cfaa774a158f1ea78815e76d30"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/vicap/missing-persons/colleen-elizabeth-perris---plantation-florida/perris.pdf",
          "name": "English"
        }
      ],
      "age_range": "18 years old (At time of disappearance)",
      "uid": "0a814ebbc8ef4e84b3de586a49e8e243",
      "weight": "100 pounds",
      "occupations": null,
      "field_offices": null,
      "locations": null,
      "reward_text": null,
      "sex": "Female",
      "hair": "blond",
      "ncic": null,
      "dates_of_birth_used": null,
      "caution": null,
      "nationality": null,
      "age_min": 18,
      "age_max": 18,
      "scars_and_marks": "Perris has a butterfly tattoo on her lower back, a Chinese letter/symbol tattoo on her right ankle, and a band/bracelet tattoo on her left ankle. Her ears, navel, and tongue are pierced.",
      "subjects": [
        "ViCAP Missing Persons"
      ],
      "aliases": null,
      "race_raw": "White",
      "suspects": null,
      "publication": "2026-03-26T08:41:00",
      "title": "COLLEEN ELIZABETH PERRIS - PLANTATION, FLORIDA",
      "coordinates": [],
      "hair_raw": "Sandy blonde, with red highlights",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EOn September 30, 2000, Colleen Perris was last seen leaving her residence in Plantation, Florida. She had plans to accompany her parents to a baseball game later that day but never returned home. On October 6, 2000, her vehicle was recovered in the parking lot of a shopping center in Tamarac, Florida.\u003C/p\u003E\r\n\u003Cp\u003E\u003Cbr /\u003EPerris has a butterfly tattoo on her lower back, a Chinese letter/symbol tattoo on her right ankle, and a band/bracelet tattoo on her left ankle. Her ears, navel, and tongue are pierced.\u003C/p\u003E\r\n\u003Cp\u003E\u003Cbr /\u003EAnyone with information regarding Perris’s disappearance is asked to contact the Plantation Police Department.\u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": "hazel",
      "person_classification": "Main",
      "description": "September 30, 2000\r\nPlantation, Florida",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/vicap/missing-persons/colleen-elizabeth-perris---plantation-florida/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/vicap/missing-persons/colleen-elizabeth-perris---plantation-florida/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/vicap/missing-persons/colleen-elizabeth-perris---plantation-florida/@@images/image"
        }
      ],
      "possible_countries": null,
      "weight_min": 100,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/vicap/missing-persons/colleen-elizabeth-perris---plantation-florida",
      "eyes_raw": "Hazel",
      "weight_max": 100,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/vicap/missing-persons/colleen-elizabeth-perris---plantation-florida",
      "possible_states": null,
      "modified": "2026-03-26T13:49:31+00:00",
      "reward_max": 0,
      "race": "white",
      "height_max": 61,
      "place_of_birth": null,
      "height_min": 61,
      "poster_classification": "default",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/0a814ebbc8ef4e84b3de586a49e8e243"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/vicap/missing-persons/nicole-elizabeth-mccartney---harrisburg-pennsylvania/mccartney.pdf",
          "name": "English"
        }
      ],
      "age_range": "37 years old (at time of disappearance)",
      "uid": "0f2d43190700454e9ad82e7209bbaf1b",
      "weight": "120 to 150 pounds",
      "occupations": null,
      "field_offices": null,
      "locations": null,
      "reward_text": null,
      "sex": "Female",
      "hair": "brown",
      "ncic": null,
      "dates_of_birth_used": null,
      "caution": null,
      "nationality": null,
      "age_min": 37,
      "age_max": 37,
      "scars_and_marks": null,
      "subjects": [
        "ViCAP Missing Persons"
      ],
      "aliases": null,
      "race_raw": "White",
      "suspects": null,
      "publication": "2026-01-22T08:15:00",
      "title": "NICOLE ELIZABETH MCCARTNEY - HARRISBURG, PENNSYLVANIA",
      "coordinates": [],
      "hair_raw": "Brown",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003ENicole McCartney was reported missing on December 3, 2022, in Harrisburg, Pennsylvania, where she was last seen on the same day.  McCartney was wearing a dark-colored hooded sweatshirt at\u003Cbr /\u003Ethe time and a pair of jeans. She has her left eyebrow pierced and multiple ear piercings.  She is also missing her molars.  Anyone with information on the whereabouts or disappearance of Nicole McCartney is asked to reach out to investigators.\u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": "hazel",
      "person_classification": "Main",
      "description": "December 3, 2022\r\nHarrisburg, Pennsylvania",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/vicap/missing-persons/nicole-elizabeth-mccartney---harrisburg-pennsylvania/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/vicap/missing-persons/nicole-elizabeth-mccartney---harrisburg-pennsylvania/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/vicap/missing-persons/nicole-elizabeth-mccartney---harrisburg-pennsylvania/@@images/image"
        }
      ],
      "possible_countries": null,
      "weight_min": 120,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/vicap/missing-persons/nicole-elizabeth-mccartney---harrisburg-pennsylvania",
      "eyes_raw": "Hazel",
      "weight_max": 150,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/vicap/missing-persons/nicole-elizabeth-mccartney---harrisburg-pennsylvania",
      "possible_states": null,
      "modified": "2026-03-26T13:42:35+00:00",
      "reward_max": 0,
      "race": "white",
      "height_max": 62,
      "place_of_birth": null,
      "height_min": 62,
      "poster_classification": "default",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/0f2d43190700454e9ad82e7209bbaf1b"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/download.pdf",
          "name": "English"
        },
        {
          "url": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/langspanish2.pdf/@@download/file/langSpanish2.pdf",
          "name": "EN ESPAOL"
        }
      ],
      "age_range": null,
      "uid": "8b2461d815d5493886832689c2ef538d",
      "weight": "210 pounds",
      "occupations": [
        "Lang is a sailor who does odd jobs, such as fixing boats, on the side."
      ],
      "field_offices": [
        "honolulu",
        "saltlakecity"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $5,000 for information leading to the arrest of Donald Steven Lang.",
      "sex": "Male",
      "hair": "brown",
      "ncic": null,
      "dates_of_birth_used": [
        "September 15, 1963"
      ],
      "caution": "\u003Cp\u003EThe FBI's Salt Lake City Field Office is assisting the Kootenai County Sheriff's Office in Idaho with the search for Donald Steven Lang. Lang is wanted for his alleged involvement in the sexual assault of a minor in Idaho between 2003 and 2007.  Lang, a Canadian citizen, was last seen on his sailboat, ISHI, in Hawaii, in January of 2025.\u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E\r\n\u003Cp\u003EOn April 9, 2025, Donald Steven Lang was charged with three counts of Lewd Conduct with a Minor Under Sixteen and one count Sexual Battery of a Minor in the District Court of the First Judicial District of the State of Idaho, in and for the County of Kootenai, and a state warrant was issued for his arrest.\u003C/p\u003E",
      "nationality": "Canadian",
      "age_min": null,
      "age_max": null,
      "scars_and_marks": "Lang has multiple tattoos on his body including a faded conch shell with the word \"captain\" above it on his right arm.",
      "subjects": [
        "Law Enforcement Assistance"
      ],
      "aliases": null,
      "race_raw": "White",
      "suspects": null,
      "publication": "2026-02-09T10:58:00",
      "title": "DONALD STEVEN LANG",
      "coordinates": [],
      "hair_raw": "Light Brown / Gray",
      "languages": null,
      "complexion": null,
      "build": null,
      "details": null,
      "status": "na",
      "legat_names": null,
      "eyes": "blue",
      "person_classification": "Main",
      "description": "Lewd Conduct with a Minor Under Sixteen (3 counts); Sexual Battery of a Minor (1 count)",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/@@images/image/large",
          "caption": "Photograph taken in 2022",
          "thumb": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2022.jpg/@@images/image/large",
          "caption": "Photograph taken in 2022",
          "thumb": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2022.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2022.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2016b.jpg/@@images/image/large",
          "caption": "Photograph taken in 2016",
          "thumb": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2016b.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2016b.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang4.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang4.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang4.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang6.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang6.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang6.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang5.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang5.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang5.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2016.jpg/@@images/image/large",
          "caption": "Photograph taken in 2016",
          "thumb": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2016.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang/lang2016.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": 210,
      "additional_information": null,
      "remarks": "\u003Cp\u003ELang is known to sail around the world, but his \"home base\" is in Hawaii. He may be sailing somewhere between Hawaii and Fiji, Hawaii and Mexico, towards Papua New Guinea, or possibly Indonesia. He has ties to, or knows people in, Hawaii, Idaho, Washington State, California, Fiji, Marquesas Islands, Mexico, and Canada.\u003C/p\u003E",
      "path": "/wanted/law-enforcement-assistance/donald-steven-lang",
      "eyes_raw": "Blue",
      "weight_max": 210,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/law-enforcement-assistance/donald-steven-lang",
      "possible_states": null,
      "modified": "2026-03-23T17:41:50+00:00",
      "reward_max": 0,
      "race": "white",
      "height_max": 68,
      "place_of_birth": "British Columbia, Canada",
      "height_min": 68,
      "poster_classification": "law-enforcement-assistance",
      "warning_message": "SHOULD BE CONSIDERED AN ESCAPE RISK",
      "pathId": "https://api.fbi.gov/@wanted-person/8b2461d815d5493886832689c2ef538d"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "2caa95f3b2b34cbda7d70dac99d95b9a",
      "weight": null,
      "occupations": null,
      "field_offices": [
        "honolulu"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $10,000 for information leading to the safe recovery of Abigail, Kush, or Koa Bernstein.",
      "sex": "Male",
      "hair": null,
      "ncic": null,
      "dates_of_birth_used": [
        "November 11, 2015"
      ],
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Kidnappings and Missing Persons"
      ],
      "aliases": null,
      "race_raw": null,
      "suspects": null,
      "publication": "2024-07-01T10:02:00",
      "title": "KUSH KOHOLE BERNSTEIN",
      "coordinates": [],
      "hair_raw": null,
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EThe Federal Bureau of Investigation in Honolulu is seeking information regarding \u003Ca data-urltype=\"/view\" data-val=\"https://www.fbi.gov/wanted/kidnap/abigail-bernstein\" href=\"https://www.fbi.gov/wanted/kidnap/abigail-bernstein\" data-linktype=\"external\"\u003EAbigail Bernstein\u003C/a\u003E and her two children, Kush Kohole Bernstein and \u003Ca data-urltype=\"/view\" data-val=\"https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein\" href=\"https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein\" data-linktype=\"external\"\u003EKoa Kai Bernstein\u003C/a\u003E.  The family was last seen at Ala Wai Boat Harbor in Honolulu, Hawaii, in October of 2022. \u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": null,
      "person_classification": "Main",
      "description": "October of 2022\r\nAla Wai Boat Harbor\r\nHonolulu, Hawaii",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/@@images/image/large",
          "caption": "Photograph taken in 2022",
          "thumb": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkush2022a.jpg/@@images/image/large",
          "caption": "Photograph taken in 2022",
          "thumb": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkush2022a.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkush2022a.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkushage9.jpg/@@images/image/large",
          "caption": "Photograph Age-Progressed to 9 years old",
          "thumb": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkushage9.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkushage9.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinfamily2021.jpg/@@images/image/large",
          "caption": "Bernstein Family - Photograph taken in 2021",
          "thumb": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinfamily2021.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinfamily2021.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinfamily1.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinfamily1.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinfamily1.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkush2022c.jpg/@@images/image/large",
          "caption": "Photograph taken in 2022",
          "thumb": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkush2022c.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein/bernsteinkush2022c.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": null,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/kidnap/kush-kohole-bernstein",
      "eyes_raw": null,
      "weight_max": null,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein",
      "possible_states": null,
      "modified": "2026-03-23T16:27:32+00:00",
      "reward_max": 0,
      "race": null,
      "height_max": null,
      "place_of_birth": null,
      "height_min": null,
      "poster_classification": "missing",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/2caa95f3b2b34cbda7d70dac99d95b9a"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "36715efc74c94930a5cc5e30d52ab0f8",
      "weight": null,
      "occupations": null,
      "field_offices": [
        "honolulu"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $10,000 for information leading to the safe recovery of Abigail, Kush, or Koa Bernstein.",
      "sex": "Male",
      "hair": null,
      "ncic": null,
      "dates_of_birth_used": [
        "January 23, 2013"
      ],
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Kidnappings and Missing Persons"
      ],
      "aliases": [
        "Eliav"
      ],
      "race_raw": null,
      "suspects": null,
      "publication": "2024-06-28T14:49:00",
      "title": "KOA KAI BERNSTEIN",
      "coordinates": [],
      "hair_raw": null,
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EThe Federal Bureau of Investigation in Honolulu is seeking information regarding \u003Ca data-urltype=\"/view\" data-val=\"https://www.fbi.gov/wanted/kidnap/abigail-bernstein\" href=\"https://www.fbi.gov/wanted/kidnap/abigail-bernstein\" data-linktype=\"external\"\u003EAbigail Bernstein\u003C/a\u003E and her two children, Koa Kai Bernstein and \u003Ca data-urltype=\"/view\" data-val=\"https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein\" href=\"https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein\" data-linktype=\"external\"\u003EKush Kohole Bernstein\u003C/a\u003E.  The family was last seen at Ala Wai Boat Harbor in Honolulu, Hawaii, in October of 2022. \u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": null,
      "person_classification": "Main",
      "description": "October of 2022\r\nAla Wai Boat Harbor\r\nHonolulu, Hawaii",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/@@images/image/large",
          "caption": "Photograph taken in 2022",
          "thumb": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkai2022a.jpg/@@images/image/large",
          "caption": "Photograph taken in 2022",
          "thumb": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkai2022a.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkai2022a.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkoaage12.jpg/@@images/image/large",
          "caption": "Photograph Age-Progressed to 12 years old",
          "thumb": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkoaage12.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkoaage12.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinfamily2021.jpg/@@images/image/large",
          "caption": "Bernstein Family - Photograph taken in 2021",
          "thumb": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinfamily2021.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinfamily2021.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinfamily1.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinfamily1.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinfamily1.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkai2022b.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkai2022b.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein/bernsteinkai2022b.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": null,
      "additional_information": null,
      "remarks": "\u003Cp\u003EThe Bernstein family has ties to Naples, Florida; Petoskey, Michigan; Lancaster, Pennsylvania; and Hawaii.\u003C/p\u003E",
      "path": "/wanted/kidnap/koa-kai-bernstein",
      "eyes_raw": null,
      "weight_max": null,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein",
      "possible_states": null,
      "modified": "2026-03-23T16:26:42+00:00",
      "reward_max": 0,
      "race": null,
      "height_max": null,
      "place_of_birth": null,
      "height_min": null,
      "poster_classification": "missing",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/36715efc74c94930a5cc5e30d52ab0f8"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "a219b9f0500740f3908e853a7761ca1b",
      "weight": null,
      "occupations": null,
      "field_offices": [
        "honolulu"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $10,000 for information leading to the safe recovery of Abigail, Kush, or Koa Bernstein.",
      "sex": "Female",
      "hair": null,
      "ncic": null,
      "dates_of_birth_used": [
        "December 14, 1990"
      ],
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Kidnappings and Missing Persons"
      ],
      "aliases": [
        "Abi",
        "Avi",
        "Avigayil",
        "Abigayil",
        "Ovi"
      ],
      "race_raw": "White",
      "suspects": null,
      "publication": "2024-06-28T12:24:00",
      "title": "ABIGAIL BERNSTEIN",
      "coordinates": [],
      "hair_raw": null,
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EThe Federal Bureau of Investigation in Honolulu is seeking information regarding Abigail Bernstein and her two children, \u003Ca data-urltype=\"/view\" data-val=\"https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein\" href=\"https://www.fbi.gov/wanted/kidnap/koa-kai-bernstein\" data-linktype=\"external\"\u003EKoa Kai Bernstein\u003C/a\u003E and \u003Ca data-urltype=\"/view\" data-val=\"https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein\" href=\"https://www.fbi.gov/wanted/kidnap/kush-kohole-bernstein\" data-linktype=\"external\"\u003EKush Kohole Bernstein\u003C/a\u003E.  The family was last seen at Ala Wai Boat Harbor in Honolulu, Hawaii, in October of 2022. \u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": null,
      "person_classification": "Main",
      "description": "October of 2022\r\nAla Wai Boat Harbor\r\nHonolulu, Hawaii",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/@@images/image/large",
          "caption": "Photograph taken in 2019",
          "thumb": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteina2020.jpg/@@images/image/large",
          "caption": "Photograph taken in 2020",
          "thumb": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteina2020.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteina2020.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteinfamily1.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteinfamily1.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteinfamily1.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteinfamily2021.jpg/@@images/image/large",
          "caption": "Photograph taken in 2021",
          "thumb": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteinfamily2021.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein/bernsteinfamily2021.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": null,
      "additional_information": null,
      "remarks": "\u003Cp\u003EThe Bernstein family has ties to Naples, Florida; Petoskey, Michigan; Lancaster, Pennsylvania; and Hawaii.\u003C/p\u003E",
      "path": "/wanted/kidnap/abigail-bernstein",
      "eyes_raw": null,
      "weight_max": null,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/kidnap/abigail-bernstein",
      "possible_states": null,
      "modified": "2026-03-23T16:25:56+00:00",
      "reward_max": 0,
      "race": "white",
      "height_max": null,
      "place_of_birth": null,
      "height_min": null,
      "poster_classification": "missing",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/a219b9f0500740f3908e853a7761ca1b"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sandra-burt-carrera---arlington-virginia/carrera.pdf",
          "name": "English"
        }
      ],
      "age_range": "41 years old at time of death",
      "uid": "e6efbadb6b39486b9a0071a233a175fd",
      "weight": null,
      "occupations": null,
      "field_offices": null,
      "locations": null,
      "reward_text": null,
      "sex": "Female",
      "hair": null,
      "ncic": null,
      "dates_of_birth_used": null,
      "caution": null,
      "nationality": null,
      "age_min": 41,
      "age_max": 41,
      "scars_and_marks": null,
      "subjects": [
        "ViCAP Homicides and Sexual Assaults"
      ],
      "aliases": null,
      "race_raw": "White",
      "suspects": null,
      "publication": "2026-03-23T07:33:00",
      "title": "SANDRA BURT CARRERA - ARLINGTON, VIRGINIA",
      "coordinates": [],
      "hair_raw": null,
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EOn January 15, 1991, Sandra Carrera was found deceased in her townhome, in the Windgate neighborhood of Arlington, Virginia, at the bottom of her stairs. Carrera’s cause of death was a gunshot wound, and her case was ruled a homicide. Nothing in the home appeared to have been disturbed, and nothing was taken. Anyone with information regarding the homicide of Carrera is asked to contact investigators.\u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": null,
      "person_classification": "Main",
      "description": "Arlington, Virginia\r\nJanuary 15, 1991",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sandra-burt-carrera---arlington-virginia/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sandra-burt-carrera---arlington-virginia/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sandra-burt-carrera---arlington-virginia/@@images/image"
        }
      ],
      "possible_countries": null,
      "weight_min": null,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/vicap/homicides-and-sexual-assaults/sandra-burt-carrera---arlington-virginia",
      "eyes_raw": null,
      "weight_max": null,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/vicap/homicides-and-sexual-assaults/sandra-burt-carrera---arlington-virginia",
      "possible_states": null,
      "modified": "2026-03-23T12:36:41+00:00",
      "reward_max": 0,
      "race": "white",
      "height_max": null,
      "place_of_birth": null,
      "height_min": null,
      "poster_classification": "default",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/e6efbadb6b39486b9a0071a233a175fd"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake/download.pdf",
          "name": "English"
        },
        {
          "url": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake/jakenavajo.pdf/@@download/file/JakeNavajo.pdf",
          "name": "DIN BIZAAD KEHGO"
        }
      ],
      "age_range": null,
      "uid": "5da32b94b6e14977a2bf41b06b65ce37",
      "weight": null,
      "occupations": null,
      "field_offices": [
        "denver"
      ],
      "locations": null,
      "reward_text": "The FBI is offering a reward of up to $10,000 for information leading to the arrest of the individual(s) responsible for the death of Jeremiah Jake.",
      "sex": null,
      "hair": null,
      "ncic": null,
      "dates_of_birth_used": null,
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Seeking Information",
        "Indian Country"
      ],
      "aliases": null,
      "race_raw": null,
      "suspects": null,
      "publication": "2026-02-03T10:00:00",
      "title": "JEREMIAH JAKE",
      "coordinates": [],
      "hair_raw": null,
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EThe Federal Bureau of Investigation in Colorado is seeking information regarding the death of Jeremiah Jake.  On May 22, 2022, a body was found on an island in the middle of the Animas River south of Durango, Colorado, within the exterior boundaries of the Southern Ute Indian Reservation. The body was identified as Jeremiah Jake, a 27-year-old Navajo tribal member from New Mexico, who had been reported missing in April of 2019.\u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": null,
      "person_classification": "Main",
      "description": "Body Located\r\nColorado\r\nMay 22, 2022",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake/jake2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake/jake2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake/jake2.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": null,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/seeking-info/jeremiah-jake",
      "eyes_raw": null,
      "weight_max": null,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/seeking-info/jeremiah-jake",
      "possible_states": null,
      "modified": "2026-03-16T00:17:04+00:00",
      "reward_max": 0,
      "race": null,
      "height_max": null,
      "place_of_birth": null,
      "height_min": null,
      "poster_classification": "information",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/5da32b94b6e14977a2bf41b06b65ce37"
    },
    {
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/download.pdf",
          "name": "English"
        }
      ],
      "age_range": null,
      "uid": "dd2b306281994ec5a5ff4703dd69120d",
      "weight": null,
      "occupations": null,
      "field_offices": [
        "chicago"
      ],
      "locations": null,
      "reward_text": null,
      "sex": null,
      "hair": null,
      "ncic": null,
      "dates_of_birth_used": null,
      "caution": null,
      "nationality": null,
      "age_min": null,
      "age_max": null,
      "scars_and_marks": null,
      "subjects": [
        "Seeking Information"
      ],
      "aliases": null,
      "race_raw": null,
      "suspects": null,
      "publication": "2023-03-22T12:52:00",
      "title": "DALTON MESARCHIK",
      "coordinates": [],
      "hair_raw": null,
      "languages": null,
      "complexion": null,
      "build": null,
      "details": "\u003Cp\u003EThe Federal Bureau of Investigation and Illinois State Police are seeking the public's assistance in identifying the individual(s) responsible for the disappearance and death of 7-year-old Dalton Mesarchik. Dalton was reported missing on March 26, 2003, after disappearing from the front yard of his home in Streator, Illinois. Dalton’s body was found the following day in the Vermillion River.\u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E",
      "status": "na",
      "legat_names": null,
      "eyes": null,
      "person_classification": "Main",
      "description": "Homicide Victim\r\nStreator, Illinois\r\nMarch 26, 2003",
      "images": [
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/@@images/image/large",
          "caption": null,
          "thumb": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/@@images/image"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/dalton2.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/dalton2.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/dalton2.jpg"
        },
        {
          "large": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/dalton3.jpg/@@images/image/large",
          "caption": "",
          "thumb": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/dalton3.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik/dalton3.jpg"
        }
      ],
      "possible_countries": null,
      "weight_min": null,
      "additional_information": null,
      "remarks": null,
      "path": "/wanted/seeking-info/dalton-mesarchik",
      "eyes_raw": null,
      "weight_max": null,
      "reward_min": 0,
      "url": "https://www.fbi.gov/wanted/seeking-info/dalton-mesarchik",
      "possible_states": null,
      "modified": "2026-03-16T00:13:42+00:00",
      "reward_max": 0,
      "race": null,
      "height_max": null,
      "place_of_birth": null,
      "height_min": null,
      "poster_classification": "information",
      "warning_message": null,
      "pathId": "https://api.fbi.gov/@wanted-person/dd2b306281994ec5a5ff4703dd69120d"
    },
    {
      "race": "hispanic",
      "occupations": null,
      "possible_countries": null,
      "subjects": [
        "ViCAP Missing Persons"
      ],
      "field_offices": null,
      "suspects": null,
      "title": "JESUS DE LA CRUZ - LYNN, MASSACHUSETTS",
      "publication": "2021-09-28T10:00:00",
      "warning_message": null,
      "height_min": 54,
      "legat_names": null,
      "height_max": 54,
      "complexion": null,
      "sex": "Male",
      "build": null,
      "remarks": "\u003Cp\u003EDe la Cruz has a scar above his left eye, birthmarks on his left calf and the left side of his forehead, and has his left ear pierced.\u003C/p\u003E",
      "caution": null,
      "race_raw": "White (Hispanic)",
      "scars_and_marks": null,
      "person_classification": "Main",
      "uid": "b166d627e11149aa82c02d1533e3b650",
      "weight_min": 60,
      "poster_classification": "default",
      "languages": null,
      "hair": "brown",
      "aliases": null,
      "images": [
        {
          "caption": "Photograph taken at Time of Disappearance",
          "thumb": "https://www.fbi.gov/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts/@@images/image",
          "large": "https://www.fbi.gov/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts/@@images/image/large"
        },
        {
          "caption": "Photograph Age Progressed to 31 Years Old",
          "thumb": "https://www.fbi.gov/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts/delacruzage.jpg/@@images/image/thumb",
          "original": "https://www.fbi.gov/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts/delacruzage.jpg",
          "large": "https://www.fbi.gov/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts/delacruzage.jpg/@@images/image/large"
        }
      ],
      "reward_min": 0,
      "status": "na",
      "description": "September 28, 1996\r\nLynn, Massachusetts",
      "additional_information": null,
      "reward_max": 0,
      "weight": "60 pounds (at time of disappearance)",
      "path": "/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts",
      "locations": null,
      "ncic": null,
      "dates_of_birth_used": null,
      "details": "\u003Cp\u003EJesus de la Cruz was last seen on September 28, 1996, walking on Park Street near his residence in Lynn, Massachusetts. He was six years old at the time of his disappearance and has not been seen since. De la Cruz has a scar above his left eye, birthmarks on his left calf and the left side of his forehead, and his left ear is pierced. He was last seen wearing a white t-shirt, blue jeans, and brown and yellow boots.\u003C/p\u003E\r\n\u003Cp\u003E \u003C/p\u003E",
      "age_min": 6,
      "age_range": "6 years old (at time of disappearance)",
      "possible_states": null,
      "modified": "2026-03-15T00:24:33+00:00",
      "age_max": 6,
      "files": [
        {
          "url": "https://www.fbi.gov/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts/delacruz.pdf",
          "name": "English"
        }
      ],
      "weight_max": 60,
      "url": "https://www.fbi.gov/wanted/vicap/missing-persons/jesus-de-la-cruz---lynn-massachusetts",
      "coordinates": [],
      "hair_raw": "Brown",
      "eyes_raw": "Brown",
      "nationality": null,
      "reward_text": null,
      "eyes": "brown",
      "place_of_birth": null,
      "pathId": "https://api.fbi.gov/@wanted-person/b166d627e11149aa82c02d1533e3b650"
    }
  ]



// Routes

// GET all data
app.get('/api/data', (req, res) => {
  res.json({
    success: true,
    message: 'Data retrieved successfully',
    data: sampleData
  });
});

// GET single item by ID
app.get('/api/data/:id', (req, res) => {
  const item = sampleData.find(data => data.id === parseInt(req.params.id));
  
  if (!item) {
    return res.status(404).json({
      success: false,
      message: 'Data not found'
    });
  }
  
  res.json({
    success: true,
    message: 'Data retrieved successfully',
    data: item
  });
});

// POST new data
app.post('/api/data', (req, res) => {
  const { name, email, role, department } = req.body;
  
  // Validation
  if (!name || !email || !role || !department) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: name, email, role, department'
    });
  }
  
  const newItem = {
    id: sampleData.length > 0 ? Math.max(...sampleData.map(d => d.id)) + 1 : 1,
    name,
    email,
    role,
    department
  };
  
  sampleData.push(newItem);
  
  res.status(201).json({
    success: true,
    message: 'Data created successfully',
    data: newItem
  });
});

// PUT update data
app.put('/api/data/:id', (req, res) => {
  const item = sampleData.find(data => data.id === parseInt(req.params.id));
  
  if (!item) {
    return res.status(404).json({
      success: false,
      message: 'Data not found'
    });
  }
  
  const { name, email, role, department } = req.body;
  
  if (name) item.name = name;
  if (email) item.email = email;
  if (role) item.role = role;
  if (department) item.department = department;
  
  res.json({
    success: true,
    message: 'Data updated successfully',
    data: item
  });
});
// DELETE data
app.delete('/api/data/:id', (req, res) => {
  const index = sampleData.findIndex(data => data.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Data not found'
    });
  }
  
  const deletedItem = sampleData.splice(index, 1);
  
  res.json({
    success: true,
    message: 'Data deleted successfully',
    data: deletedItem[0]
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`API docs: http://localhost:${PORT}/api/data`);
});
