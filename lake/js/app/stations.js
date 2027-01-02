// 收音机里的真电台：都是各家电台自己公开的直播流，声音从电台直接到来客的浏览器，这里不转存、不改动。
// 名单取自公开的电台目录 Radio Browser（数据是公有领域），2026-12-31 挑的；h 是电台自己的主页，id 是目录里的编号。
export const BANDS = [
 {
  "id": "classical",
  "name": [
   "古典",
   "Classical"
  ],
  "tag": "classical",
  "st": [
   {
    "n": "Radio Swiss Classic",
    "c": [
     "瑞士",
     "Switzerland"
    ],
    "u": "https://stream.srg-ssr.ch/srgssr/rsc_de/aac/192",
    "h": "https://www.radioswissclassic.ch/de",
    "id": "8e026737-4219-4681-aba8-77db205024da"
   },
   {
    "n": "Venice Classic Radio",
    "c": [
     "意大利",
     "Italy"
    ],
    "u": "https://de2.streamingpulse.com/stream/vcr",
    "h": "https://veniceclassicradio.eu/",
    "id": "8d048005-1aae-4c05-b423-eecef4bcf533"
   },
   {
    "n": "France Musique La Baroque",
    "c": [
     "法国",
     "France"
    ],
    "u": "https://icecast.radiofrance.fr/francemusiquebaroque-hifi.aac",
    "h": "https://www.radiofrance.fr/francemusique/radio-baroque",
    "id": "13d0e171-b0b4-487a-a59a-8050c389cce2"
   },
   {
    "n": "France Musique Piano Zen",
    "c": [
     "法国",
     "France"
    ],
    "u": "https://icecast.radiofrance.fr/francemusiquepianozen-hifi.aac",
    "h": "https://www.radiofrance.fr/francemusique",
    "id": "56adb70b-d105-430b-bd18-e2c4302e0c5f"
   },
   {
    "n": "YourClassical MPR",
    "c": [
     "美国",
     "USA"
    ],
    "u": "https://cms.stream.publicradio.org/cms.aac",
    "h": "https://www.yourclassical.org/",
    "id": "d646f7ac-166c-48b8-9cbe-b2060c5044f9"
   },
   {
    "n": "YourClassical Peaceful Piano",
    "c": [
     "美国",
     "USA"
    ],
    "u": "https://peacefulpiano.stream.publicradio.org/peacefulpiano.aac",
    "h": "https://www.yourclassical.org/",
    "id": "fb8c37c6-6c5a-4252-9b74-87b868783ca5"
   },
   {
    "n": "Sveriges Radio P2",
    "c": [
     "瑞典",
     "Sweden"
    ],
    "u": "https://live1.sr.se/p2-aac-128",
    "h": "https://sverigesradio.se/p2",
    "id": "af0682ee-3a81-40d6-b474-70e3f2ce5468"
   },
   {
    "n": "NRK Klassisk",
    "c": [
     "挪威",
     "Norway"
    ],
    "u": "https://cdn0-47115-liveicecast0.dna.contentdelivery.net/klassisk_mp3_h",
    "h": "https://radio.nrk.no/direkte/klassisk",
    "id": "38fbe434-aa0d-4f31-a16d-002191c78193"
   },
   {
    "n": "Yle Klassinen",
    "c": [
     "芬兰",
     "Finland"
    ],
    "u": "https://icecast.live.yle.fi/radio/YleKlassinen/icecast.audio",
    "h": "https://yle.fi/aihe/klassinen",
    "id": "22c402d1-2a7f-4713-8e2b-646070026dba"
   },
   {
    "n": "WRTI Classical",
    "c": [
     "美国",
     "USA"
    ],
    "u": "https://wrti-live.streamguys1.com/classical-mp3",
    "h": "https://www.wrti.org/wrti-programs",
    "id": "780fe6e4-fdf5-459e-b420-a3c57b1fb884"
   },
   {
    "n": "RNE Radio Clásica",
    "c": [
     "西班牙",
     "Spain"
    ],
    "u": "https://dispatcher.rndfnk.com/crtve/rnerc/main/mp3/high",
    "h": "https://www.rtve.es/play/radio/radio-clasica/",
    "id": "da69613a-bae9-4492-aab9-fb96b48249b5"
   },
   {
    "n": "BR-Klassik",
    "c": [
     "德国",
     "Germany"
    ],
    "u": "https://dispatcher.rndfnk.com/br/brklassik/live/mp3/high",
    "h": "https://www.br-klassik.de/index.html",
    "id": "29010f42-faef-4a9e-b15c-3ad1613b45cb"
   },
   {
    "n": "NPO Klassiek",
    "c": [
     "荷兰",
     "Netherlands"
    ],
    "u": "https://icecast.omroep.nl/radio4-bb-mp3",
    "h": "https://www.npoklassiek.nl/",
    "id": "383f2ed8-96ad-4820-be03-dd2880707831"
   },
   {
    "n": "Classical KING FM Evergreen",
    "c": [
     "美国",
     "USA"
    ],
    "u": "https://classicalking.streamguys1.com/evergreen-aac-128k",
    "h": "https://www.king.org/",
    "id": "a2bdf19f-b5b8-4ab6-b12b-591d415897d6"
   }
  ]
 },
 {
  "id": "jazz",
  "name": [
   "爵士",
   "Jazz"
  ],
  "tag": "jazz",
  "st": [
   {
    "n": "Radio Swiss Jazz",
    "c": [
     "瑞士",
     "Switzerland"
    ],
    "u": "https://stream.srg-ssr.ch/srgssr/rsj/aac/192",
    "h": "https://www.radioswissjazz.ch/de",
    "id": "766a0b33-3936-458b-ab92-db8500dccaf9"
   },
   {
    "n": "Jazz24",
    "c": [
     "美国",
     "USA"
    ],
    "u": "https://knkx-live-a.edge.audiocdn.com/6285_256k",
    "h": "https://www.jazz24.org/",
    "id": "1d730b8a-49e2-403d-870c-07b1e27be7fd"
   },
   {
    "n": "WRTI Jazz",
    "c": [
     "美国",
     "USA"
    ],
    "u": "https://wrti-live.streamguys1.com/jazz-mp3",
    "h": "https://www.wrti.org/",
    "id": "85226b64-7515-4368-bd4a-91c4e9a3f9af"
   }
  ]
 },
 {
  "id": "ambient",
  "name": [
   "安静的",
   "Quiet"
  ],
  "tag": "ambient",
  "st": [
   {
    "n": "SomaFM Drone Zone",
    "c": [
     "美国",
     "USA"
    ],
    "u": "https://ice4.somafm.com/dronezone-128-mp3",
    "h": "https://somafm.com/dronezone/",
    "id": "960eb2e9-0601-11e8-ae97-52543be04c81"
   },
   {
    "n": "SomaFM Groove Salad",
    "c": [
     "美国",
     "USA"
    ],
    "u": "https://ice6.somafm.com/groovesalad-128-mp3",
    "h": "https://somafm.com/groovesalad/",
    "id": "960cf833-0601-11e8-ae97-52543be04c81"
   },
   {
    "n": "FIP",
    "c": [
     "法国",
     "France"
    ],
    "u": "https://icecast.radiofrance.fr/fip-hifi.aac",
    "h": "https://www.radiofrance.fr/fip",
    "id": "a349e1e9-2844-443a-973b-09a02fa12c8e"
   }
  ]
 }
];
