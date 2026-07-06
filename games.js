const teamBadges = {
  "DSHS SnowTrex Köln": {
    "short": "DSK",
    "color": "#0D6FB8",
    "text": "#FFFFFF"
  },
  "Eintracht Spontent Düsseldorf": {
    "short": "ESD",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "ESA Grimma Volleys": {
    "short": "EGV",
    "color": "#C3C3C3",
    "text": "#111111"
  },
  "BayerVolleys Leverkusen": {
    "short": "BVL",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "NawaRo Straubing": {
    "short": "STR",
    "color": "#EE7101",
    "text": "#FFFFFF"
  },
  "Neuseenland-Volleys Markkleeberg": {
    "short": "NVM",
    "color": "#65B32E",
    "text": "#FFFFFF"
  },
  "Sparkassen Wildcats Stralsund": {
    "short": "SWS",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "TV Planegg-Krailling": {
    "short": "TVP",
    "color": "#A4CFA1",
    "text": "#111111"
  },
  "TV Waldgirmes": {
    "short": "TVW",
    "color": "#3898CF",
    "text": "#FFFFFF"
  },
  "VCO Dresden": {
    "short": "VCO",
    "color": "#009CD0",
    "text": "#FFFFFF"
  },
  "VfL Oythe": {
    "short": "OYT",
    "color": "#E31825",
    "text": "#FFFFFF"
  },
  "Rote Raben Vilsbiburg": {
    "short": "RRV",
    "color": "#E20010",
    "text": "#FFFFFF"
  },
  "BBSC Berlin": {
    "short": "BER",
    "color": "#D70079",
    "text": "#FFFFFF"
  },
  "TV Dingolfing": {
    "short": "TVD",
    "color": "#E0B187",
    "text": "#111111"
  },
  "TV Hörde": {
    "short": "TVH",
    "color": "#111111",
    "text": "#FFFFFF"
  }
};

const teamProfileUrls = {
  "DSHS SnowTrex Köln": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308895",
  "Eintracht Spontent Düsseldorf": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776311815",
  "ESA Grimma Volleys": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308803",
  "BayerVolleys Leverkusen": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308933",
  "NawaRo Straubing": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308823",
  "Neuseenland-Volleys Markkleeberg": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309559",
  "Sparkassen Wildcats Stralsund": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309386",
  "TV Planegg-Krailling": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309673",
  "TV Waldgirmes": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309795",
  "VCO Dresden": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309105",
  "VfL Oythe": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308853",
  "Rote Raben Vilsbiburg": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309082",
  "BBSC Berlin": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308987",
  "TV Dingolfing": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309004",
  "TV Hörde": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309275"
};

const teamLogoUrls = {
  "DSHS SnowTrex Köln": "https://www.volleyball-bundesliga.de/uploads/9d7057ef-e7c8-4d41-9c70-3efce1b653a3/DSHS+SnowTrex+K%C3%B6ln.png",
  "BBSC Berlin": "https://www.volleyball-bundesliga.de/uploads/131fc503-06e0-4f69-a475-84adf278b0d9/BBSC+Berlin.png",
  "BayerVolleys Leverkusen": "https://www.volleyball-bundesliga.de/uploads/bb11fe67-9f40-49ed-a42f-1e99316dadf9/Bayer+Leverkusen.png",
  "ESA Grimma Volleys": "https://www.volleyball-bundesliga.de/uploads/e1c6edbd-64a5-4055-8f01-28c03e70f558/ESA+Grimma+Volleys_kreis.png",
  "Eintracht Spontent Düsseldorf": "https://www.volleyball-bundesliga.de/uploads/11eb6af6-6268-4767-8c60-813b6161d2fc/Eintracht+Spontent_Kreis.png",
  "TV Hörde": "https://www.volleyball-bundesliga.de/uploads/0a049112-a6b6-49b9-8e9d-38f09c907cb7/TV+H%C3%B6rde.png",
  "VfL Oythe": "https://www.volleyball-bundesliga.de/uploads/10c17d7b-d082-4d7d-a4e0-f1d800544ff8/oythe.png",
  "NawaRo Straubing": "https://www.volleyball-bundesliga.de/uploads/825c2558-e734-45c0-a93d-261df75fb4c3/Straubing.png",
  "Neuseenland-Volleys Markkleeberg": "https://www.volleyball-bundesliga.de/uploads/befce1b4-d568-4ffd-928a-d351be3301eb/Neuseenland-Volleys+Markkleeberg.png",
  "Rote Raben Vilsbiburg": "https://www.volleyball-bundesliga.de/uploads/19de3821-7526-4e46-a0b9-9cd60bf0535e/Vilsbiburg.png",
  "Sparkassen Wildcats Stralsund": "https://www.volleyball-bundesliga.de/uploads/edc53223-6279-497b-8f0c-a3b2bf93eed8/Sparkassen+Wildcats+Stralsund.png",
  "TV Dingolfing": "https://www.volleyball-bundesliga.de/uploads/b87f5e38-7eb4-4966-84a1-be0e4839f151/TV+Dingolfing.png",
  "TV Planegg-Krailling": "https://www.volleyball-bundesliga.de/uploads/c44d2e47-3206-4312-ac8e-067faff3ac85/Planegg-Krailling_Kreis.png",
  "TV Waldgirmes": "https://www.volleyball-bundesliga.de/uploads/89cb6afe-a0c8-4c30-a4c6-34cbe79176aa/TV_Waldgirmes_kreis.png",
  "VCO Dresden": "https://www.volleyball-bundesliga.de/uploads/33ebca47-ee88-4505-80a3-8f625a651bdc/Dresden.png"
};

const youtubeViewsDate = "29.06.2026";

const youtubeViews = {
  "3001": 1783,
  "3014": 1081,
  "3019": 1093,
  "3028": 4371,
  "3031": 1460,
  "3042": 1210,
  "3049": 1001,
  "3056": 908,
  "3061": 994,
  "3070": 1994,
  "3073": 1020,
  "3084": 931,
  "3085": 1259,
  "3092": 1208,
  "3105": 1209,
  "3110": 1053,
  "3119": 3634,
  "3122": 971,
  "3133": 1096,
  "3140": 840,
  "3147": 934,
  "3152": 1040,
  "3161": 1546,
  "3164": 1299,
  "3175": 554,
  "3176": 1192,
  "3195": 1483,
  "3209": 650
};

const finalStandingsSource = "VBL-Tabelle, Stand 06.05.2026";

const finalStandings = {
  "overall": [
    {
      "rank": 1,
      "team": "Rote Raben Vilsbiburg",
      "played": 28,
      "wins": 26,
      "sets": "80:11",
      "balls": "2215:1651",
      "points": 79
    },
    {
      "rank": 2,
      "team": "NawaRo Straubing",
      "played": 28,
      "wins": 24,
      "sets": "76:28",
      "balls": "2439:1973",
      "points": 72
    },
    {
      "rank": 3,
      "team": "VfL Oythe",
      "played": 28,
      "wins": 24,
      "sets": "75:32",
      "balls": "2485:2184",
      "points": 69
    },
    {
      "rank": 4,
      "team": "TV Planegg-Krailling",
      "played": 28,
      "wins": 22,
      "sets": "71:30",
      "balls": "2327:2023",
      "points": 63
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 28,
      "wins": 17,
      "sets": "65:45",
      "balls": "2422:2341",
      "points": 52
    },
    {
      "rank": 6,
      "team": "DSHS SnowTrex Köln",
      "played": 28,
      "wins": 15,
      "sets": "56:52",
      "balls": "2357:2400",
      "points": 45
    },
    {
      "rank": 7,
      "team": "BayerVolleys Leverkusen",
      "played": 28,
      "wins": 15,
      "sets": "55:53",
      "balls": "2358:2293",
      "points": 44
    },
    {
      "rank": 8,
      "team": "TV Waldgirmes",
      "played": 28,
      "wins": 14,
      "sets": "54:49",
      "balls": "2258:2248",
      "points": 42
    },
    {
      "rank": 9,
      "team": "ESA Grimma Volleys",
      "played": 28,
      "wins": 13,
      "sets": "49:59",
      "balls": "2282:2309",
      "points": 35
    },
    {
      "rank": 10,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 28,
      "wins": 11,
      "sets": "49:63",
      "balls": "2332:2464",
      "points": 35
    },
    {
      "rank": 11,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 28,
      "wins": 9,
      "sets": "43:67",
      "balls": "2284:2456",
      "points": 27
    },
    {
      "rank": 12,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 28,
      "wins": 7,
      "sets": "34:70",
      "balls": "2128:2386",
      "points": 21
    },
    {
      "rank": 13,
      "team": "TV Dingolfing",
      "played": 28,
      "wins": 5,
      "sets": "32:75",
      "balls": "2134:2493",
      "points": 18
    },
    {
      "rank": 14,
      "team": "TV Hörde",
      "played": 28,
      "wins": 4,
      "sets": "26:77",
      "balls": "2067:2405",
      "points": 16
    },
    {
      "rank": 15,
      "team": "BBSC Berlin",
      "played": 28,
      "wins": 4,
      "sets": "24:78",
      "balls": "1968:2430",
      "points": 12
    }
  ],
  "home": [
    {
      "rank": 1,
      "team": "Rote Raben Vilsbiburg",
      "played": 14,
      "wins": 14,
      "sets": "42:3",
      "balls": "1108:803",
      "points": 42
    },
    {
      "rank": 2,
      "team": "VfL Oythe",
      "played": 14,
      "wins": 13,
      "sets": "41:10",
      "balls": "1229:1000",
      "points": 40
    },
    {
      "rank": 3,
      "team": "NawaRo Straubing",
      "played": 14,
      "wins": 11,
      "sets": "37:15",
      "balls": "1215:1018",
      "points": 35
    },
    {
      "rank": 4,
      "team": "TV Planegg-Krailling",
      "played": 14,
      "wins": 11,
      "sets": "34:15",
      "balls": "1121:975",
      "points": 31
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 14,
      "wins": 8,
      "sets": "32:24",
      "balls": "1243:1190",
      "points": 24
    },
    {
      "rank": 6,
      "team": "BayerVolleys Leverkusen",
      "played": 14,
      "wins": 8,
      "sets": "31:26",
      "balls": "1245:1165",
      "points": 24
    },
    {
      "rank": 7,
      "team": "TV Waldgirmes",
      "played": 14,
      "wins": 8,
      "sets": "28:24",
      "balls": "1143:1119",
      "points": 23
    },
    {
      "rank": 8,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 14,
      "wins": 7,
      "sets": "29:28",
      "balls": "1205:1241",
      "points": 21
    },
    {
      "rank": 9,
      "team": "DSHS SnowTrex Köln",
      "played": 14,
      "wins": 7,
      "sets": "27:28",
      "balls": "1162:1199",
      "points": 20
    },
    {
      "rank": 10,
      "team": "ESA Grimma Volleys",
      "played": 14,
      "wins": 7,
      "sets": "27:28",
      "balls": "1201:1165",
      "points": 19
    },
    {
      "rank": 11,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 14,
      "wins": 5,
      "sets": "25:30",
      "balls": "1196:1187",
      "points": 18
    },
    {
      "rank": 12,
      "team": "TV Dingolfing",
      "played": 14,
      "wins": 5,
      "sets": "20:33",
      "balls": "1078:1210",
      "points": 14
    },
    {
      "rank": 13,
      "team": "TV Hörde",
      "played": 14,
      "wins": 4,
      "sets": "17:35",
      "balls": "1093:1199",
      "points": 13
    },
    {
      "rank": 14,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 14,
      "wins": 4,
      "sets": "16:34",
      "balls": "1023:1145",
      "points": 11
    },
    {
      "rank": 15,
      "team": "BBSC Berlin",
      "played": 14,
      "wins": 2,
      "sets": "12:38",
      "balls": "983:1195",
      "points": 7
    }
  ],
  "away": [
    {
      "rank": 1,
      "team": "NawaRo Straubing",
      "played": 14,
      "wins": 13,
      "sets": "39:13",
      "balls": "1224:955",
      "points": 37
    },
    {
      "rank": 2,
      "team": "Rote Raben Vilsbiburg",
      "played": 14,
      "wins": 12,
      "sets": "38:8",
      "balls": "1107:848",
      "points": 37
    },
    {
      "rank": 3,
      "team": "TV Planegg-Krailling",
      "played": 14,
      "wins": 11,
      "sets": "37:15",
      "balls": "1206:1048",
      "points": 32
    },
    {
      "rank": 4,
      "team": "VfL Oythe",
      "played": 14,
      "wins": 11,
      "sets": "34:22",
      "balls": "1256:1184",
      "points": 29
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 14,
      "wins": 9,
      "sets": "33:21",
      "balls": "1179:1151",
      "points": 28
    },
    {
      "rank": 6,
      "team": "DSHS SnowTrex Köln",
      "played": 14,
      "wins": 8,
      "sets": "29:24",
      "balls": "1195:1201",
      "points": 25
    },
    {
      "rank": 7,
      "team": "BayerVolleys Leverkusen",
      "played": 14,
      "wins": 7,
      "sets": "24:27",
      "balls": "1113:1128",
      "points": 20
    },
    {
      "rank": 8,
      "team": "TV Waldgirmes",
      "played": 14,
      "wins": 6,
      "sets": "26:25",
      "balls": "1115:1129",
      "points": 19
    },
    {
      "rank": 9,
      "team": "ESA Grimma Volleys",
      "played": 14,
      "wins": 6,
      "sets": "22:31",
      "balls": "1081:1144",
      "points": 16
    },
    {
      "rank": 10,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 14,
      "wins": 4,
      "sets": "20:35",
      "balls": "1127:1223",
      "points": 14
    },
    {
      "rank": 11,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 14,
      "wins": 3,
      "sets": "18:36",
      "balls": "1105:1241",
      "points": 10
    },
    {
      "rank": 12,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 14,
      "wins": 4,
      "sets": "18:37",
      "balls": "1088:1269",
      "points": 9
    },
    {
      "rank": 13,
      "team": "BBSC Berlin",
      "played": 14,
      "wins": 2,
      "sets": "12:40",
      "balls": "985:1235",
      "points": 5
    },
    {
      "rank": 14,
      "team": "TV Dingolfing",
      "played": 14,
      "wins": 0,
      "sets": "12:42",
      "balls": "1056:1283",
      "points": 4
    },
    {
      "rank": 15,
      "team": "TV Hörde",
      "played": 14,
      "wins": 0,
      "sets": "9:42",
      "balls": "974:1206",
      "points": 3
    }
  ]
};

const playerProfileUrls = {
  "Benja Lensing": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=69786660",
  "Lisa Winkler": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887593",
  "Franziska Koob": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854",
  "Hannah Mohr": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=767092260",
  "Samanta Gega": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=770792672",
  "Paula Hötschl": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=23310331",
  "Tessa Müller": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399",
  "Cheyenne Dolarian Hlady": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954890",
  "Hannah Polzin": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=758122301",
  "Samira Winkler": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887548",
  "Georgia McGovern": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=777895387",
  "Franziska Nitsche": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=9958921",
  "Selina Ebner": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191582",
  "Johanna Röhner": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=777554183",
  "Nina Herbe": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=744887457",
  "Pia Fernau": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=678774889",
  "Amelie Grawert": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=70817295",
  "Junora Vagele": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=778006837",
  "Antonia Lutz": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=25270498",
  "Emelie Siegner": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=70748100",
  "Carlotta Fleischmann": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954679",
  "Valbona Ismaili": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=158916735",
  "Katherine Konkle": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954769",
  "Joana Huber": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031",
  "Leonie Amann": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234",
  "Meghan Barthel": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=22354682",
  "Mariele Meyer": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=770100665",
  "Christina Varela": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191824",
  "Lara Drölle": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=22326117",
  "Antonia Herpich": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=752403302",
  "Viktoria Dörschug": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=632409488",
  "Emily Langguth": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=11646493",
  "Maja Pahlke": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=750792473",
  "Nadine Burbrink": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=36213842",
  "Maia Rackel": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=771986028",
  "Emma Neukirchen": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=771345481",
  "Milena Geist": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=761003718"
};

const gameSummaries = {};

const matchArticles = {
  "3019": [
    {
      "title": "Ungefährdeter 3:0 Heimsieg der ESA Grimma",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778897988"
    },
    {
      "title": "Weiterhin kein Auswärtssieg",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778890085"
    },
    {
      "title": "ESA VOLLEYS empfangen die DINGO’s",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778862929"
    },
    {
      "title": "Hohe Auswärtshürde",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778825289"
    }
  ],
  "3028": [
    {
      "title": "Heimpremiere gegen Düsseldorf",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778598774"
    }
  ],
  "3176": [
    {
      "title": "Arbeitssieg zum Saisonabschluss",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781376088"
    },
    {
      "title": "Umkämpftes Saisonfinale",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781373494"
    },
    {
      "title": "Wiedergutmachung und Platz 6",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781358982"
    },
    {
      "title": "Saisonfinale mit Heimspiel",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781324852"
    }
  ],
  "3152": [
    {
      "title": "BBSC bringt drei Satzgewinne mit",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780574888"
    },
    {
      "title": "Zwei wichtige Heimspiele am Wochenende",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780497134"
    }
  ],
  "3073": [
    {
      "title": "Glatte Derby-Niederlage",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779713818"
    },
    {
      "title": "Straubing landet einen überzeugenden Sieg",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779697337"
    },
    {
      "title": "Derby dahoam gegen Dingolfing",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779667473"
    },
    {
      "title": "Niederbayern-Derby in Straubing",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779640489"
    }
  ],
  "3049": [
    {
      "title": "Endlich die ersten drei Heimspielpunkte",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779270360"
    },
    {
      "title": "Doppel-Heimspieltag in Markkleeberg",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779229456"
    },
    {
      "title": "Dingos auf Sachsen-Tour",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779207886"
    }
  ],
  "3001": [
    {
      "title": "Missglückter Saisonstart",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778417101"
    },
    {
      "title": "TVW startet mit 3:0 Sieg in die neue Liga",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778416831"
    },
    {
      "title": "TVW Frauen legen daheim los",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778393480"
    },
    {
      "title": "Saisonstart in Waldgirmes",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778360474"
    }
  ],
  "3092": [
    {
      "title": "Heimniederlage zum Jahresauftakt",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780025208"
    },
    {
      "title": "Heimspiel zum Jahresauftakt",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779968104"
    }
  ],
  "3061": [
    {
      "title": "Längste Auswärtsfahrt ohne Sieg",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779500625"
    },
    {
      "title": "Erster Saisonsieg für den BBSC Berlin",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779493535"
    },
    {
      "title": "BBSC begrüßt Gäste aus Niederbayern",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779427165"
    }
  ],
  "3195": [
    {
      "title": "Dresden feiert eindrucksvolles Comeback",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779294855"
    },
    {
      "title": "Nur ein Punkt aus Sachsen mitgenommen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779286009"
    }
  ],
  "3042": [
    {
      "title": "Heimniederlage gegen starke Gäste",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779019243"
    }
  ],
  "3133": [
    {
      "title": "VfL Oythe wird der Favoritenrolle gerecht",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780281538"
    },
    {
      "title": "Letztes Doppel-Auswärts-Wochenende",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780241050"
    },
    {
      "title": "VfL Oythe empfängt TV Dingolfing",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780224462"
    }
  ],
  "3175": [
    {
      "title": "Historischer Abschluss: TVP siegt im Derby",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781325106"
    },
    {
      "title": "Wichtiges Heimspiel und bayerisches Derby",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781251857"
    },
    {
      "title": "Letztes Heimspiel: Derby-Time!",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781251252"
    }
  ],
  "3140": [
    {
      "title": "Sieg und Niederlage am Wochenende",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780579148"
    },
    {
      "title": "Sehr wichtige Auswärtspunkte",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780568801"
    },
    {
      "title": "Schon wieder geht‘s nach Bayern",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780531972"
    }
  ],
  "3084": [
    {
      "title": "Heimniederlage zum Jahresabschluss",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779813567"
    },
    {
      "title": "Bayerisches Derby zum Jahresabschluss",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779740839"
    }
  ],
  "3147": [
    {
      "title": "Gute Leistung beim Tabellenführer",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780737139"
    },
    {
      "title": "Rote Raben zu Hause weiter ungeschlagen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780735561"
    },
    {
      "title": "Die Weste soll weiß bleiben",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780719552"
    },
    {
      "title": "Zum Derby nach Vilsbiburg",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780655346"
    }
  ],
  "3031": [
    {
      "title": "Volleys feiern turbulenten Erfolg",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778802052"
    },
    {
      "title": "Zwei Fünf-Satz-Niederlagen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778798668"
    },
    {
      "title": "Leverkusen will starken Start ausbauen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778766502"
    }
  ],
  "3161": [
    {
      "title": "Revanche für eine Niederlage",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779451458"
    },
    {
      "title": "Weiteste Auswärtsfahrt der Saison",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779431638"
    }
  ],
  "3209": [
    {
      "title": "VCO Dresden gewinnt 3:1 bei den Dingos Din",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780216585"
    },
    {
      "title": "Zwei Heimniederlagen am Wochenende",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780210495"
    },
    {
      "title": "Doppel-Heimspiel-Wochenende",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780144260"
    }
  ],
  "3056": [
    {
      "title": "Eine klare Sache für die Roten Raben",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779372616"
    },
    {
      "title": "Heimspiele gegen Vilsbiburg und Stralsund",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779312162"
    }
  ],
  "3105": [
    {
      "title": "Erster Sieg in eigenen vier Wänden",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778803506"
    },
    {
      "title": "kleiner Kader aber hoffnungsvolle Hilfe",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778747737"
    },
    {
      "title": "In Hörde und Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778722603"
    }
  ],
  "3014": [
    {
      "title": "Der letzte Pfiff",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781315138"
    },
    {
      "title": "Heimsieg ohne Nutzen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781303775"
    }
  ],
  "3085": [
    {
      "title": "Köln setzt sich knapp gegen Dingos durch",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779611676"
    },
    {
      "title": "Knappe Niederlage in Köln",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779606381"
    },
    {
      "title": "Unberechenbarkeit beim Duell mit dem TVD",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779561417"
    },
    {
      "title": "Mit Zuversicht nach Köln",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779516460"
    }
  ],
  "3110": [],
  "3122": [
    {
      "title": "Heimsieg gegen Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780423094"
    },
    {
      "title": "Volleys spüren hohe Qualität der Rivalen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780361782"
    },
    {
      "title": "Bayer Volleys Leverkusen zu Gast",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780323354"
    }
  ],
  "3119": [
    {
      "title": "Auswärts-Wochenende ohne Punktgewinn",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780298858"
    }
  ],
  "3070": [
    {
      "title": "Zweiter Sieg im sechsten Heimspiel",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779499579"
    },
    {
      "title": "Enttäuschung nach dem Spiel",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779408690"
    },
    {
      "title": "Sieg und Niederlage am Wochenende",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779391962"
    },
    {
      "title": "Doppelt in Bayern gefordert",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779337365"
    }
  ],
  "3164": [
    {
      "title": "Derby-Niederlage gegen Straubing",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781158864"
    },
    {
      "title": "3:0-Derbysieg in Dingolfing!",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781157134"
    },
    {
      "title": "Niederbayernderby in Dingolfing",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781129726"
    },
    {
      "title": "Niederbayern-Derby gegen Straubing",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781060558"
    }
  ]
};

const games = [
  {
    "number": 3001,
    "matchId": 777353336,
    "weekday": "Samstag",
    "date": "20.09.2025",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "TV Dingolfing",
    "score": "3:0",
    "ballPoints": "75:53",
    "sets": [
      "25:17",
      "25:15",
      "25:21"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/cfe6317d-8e0c-466d-a996-7ee35458232b/3001",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 150,
    "duration": 66,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Benja Lensing",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=69786660"
      },
      {
        "team": "TV Dingolfing",
        "name": "Lisa Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887593"
      }
    ],
    "rankAfter": 12,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778417101",
    "summary": [
      "Der TV Dingolfing erwischte beim Aufsteiger TV Waldgirmes einen missglückten Saisonstart und unterlag deutlich mit 0:3.",
      "Nach frühen Rückständen in den ersten beiden Sätzen fanden die Dingos erst im dritten Durchgang besser in die Partie, konnten die entscheidende Phase aber erneut nicht für sich nutzen.",
      "Kapitänin Paula Hötschl bemängelte, dass ihr Team kaum ins Spiel gefunden habe; Lisa Winkler wurde auf Dingolfinger Seite als MVP ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/VPvNgRcJTd8?si=3_vWINzSZNnkLUdm"
  },
  {
    "number": 3028,
    "matchId": 777353465,
    "weekday": "Samstag",
    "date": "11.10.2025",
    "time": "19:00",
    "home": "TV Dingolfing",
    "away": "Eintracht Spontent Düsseldorf",
    "score": "3:1",
    "ballPoints": "99:69",
    "sets": [
      "24:26",
      "25:19",
      "25:14",
      "25:10"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/f1291a8d-ae79-448f-81c5-c9d8b1c983f6/3028",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 301,
    "duration": 93,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      },
      {
        "team": "Eintracht Spontent Düsseldorf",
        "name": "Hannah Mohr",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=767092260"
      }
    ],
    "rankAfter": 10,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778598774",
    "summary": [
      "Bei der Heimpremiere gegen Eintracht Spontent Düsseldorf feierte der TV Dingolfing mit 3:1 den ersten Saisonsieg.",
      "Nach dem knapp verlorenen Auftaktsatz steigerten sich die Dingos deutlich und entschieden die folgenden Durchgänge mit 25:19, 25:14 und 25:10 für sich.",
      "Vor 301 Zuschauern überzeugte das junge Team vor allem mit wachsendem Aufschlagdruck und einer klaren Leistungssteigerung im Spielverlauf."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=olmb-YuEmVs&pp=ygUwRFlOIEVpbnRyYWNodCBTcG9udGVudCBEw7xzc2VsZG9yZiBUViBEaW5nb2xmaW5n"
  },
  {
    "number": 3105,
    "matchId": 777353932,
    "weekday": "Samstag",
    "date": "18.10.2025",
    "time": "19:30",
    "home": "TV Hörde",
    "away": "TV Dingolfing",
    "score": "3:2",
    "ballPoints": "114:107",
    "sets": [
      "25:22",
      "22:25",
      "25:27",
      "25:18",
      "17:15"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/f76dc411-6e55-4cdb-bfe6-32d6674114ae/3105",
    "venue": "Sporthalle Phoenix (Hörde III)",
    "spectators": 100,
    "duration": 122,
    "mvps": [
      {
        "team": "TV Hörde",
        "name": "Samanta Gega",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=770792672"
      },
      {
        "team": "TV Dingolfing",
        "name": "Paula Hötschl",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=23310331"
      }
    ],
    "rankAfter": 9,
    "videoUrl": "https://www.youtube.com/live/MQKAICDfk10?si=nyzzZbC7pMBkhNeM",
    "summary": [
      "Beim TV Hörde musste sich Dingolfing nach einem über weite Strecken ausgeglichenen Spiel knapp mit 2:3 geschlagen geben.",
      "Die Dingos drehten zwischenzeitlich einen 0:1-Rückstand und führten nach einem umkämpften 27:25 im dritten Satz mit 2:1, ehe Hörde den Tie-Break erzwang.",
      "Im Entscheidungssatz wehrte sich Dingolfing bis zum Schluss, verlor aber mit 15:17 und nahm zumindest einen Tabellenpunkt mit."
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778803506"
  },
  {
    "number": 3031,
    "matchId": 777353478,
    "weekday": "Sonntag",
    "date": "19.10.2025",
    "time": "16:00",
    "home": "BayerVolleys Leverkusen",
    "away": "TV Dingolfing",
    "score": "3:2",
    "ballPoints": "106:89",
    "sets": [
      "25:15",
      "17:25",
      "25:15",
      "24:26",
      "15:8"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/921ec619-249f-4d28-a83b-3e09d37df3b0/3031",
    "venue": "Ostermann-Arena",
    "spectators": 342,
    "duration": 111,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Tessa Müller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399"
      },
      {
        "team": "TV Dingolfing",
        "name": "Cheyenne Dolarian Hlady",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954890"
      }
    ],
    "rankAfter": 9,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778802052",
    "videoUrl": "https://www.youtube.com/watch?v=voqWyxjjCHM",
    "summary": [
      "Auch bei den BayerVolleys Leverkusen ging der TV Dingolfing über die volle Distanz und unterlag mit 2:3.",
      "Die Dingos glichen zweimal einen Satzrückstand aus und retteten sich mit einem 26:24 im vierten Durchgang in den Tie-Break.",
      "Dort setzte sich Leverkusen nach dem Seitenwechsel entscheidend ab; Dingolfing erhielt für seinen couragierten Auftritt erneut einen Punkt."
    ]
  },
  {
    "number": 3019,
    "matchId": 777353404,
    "weekday": "Samstag",
    "date": "25.10.2025",
    "time": "18:00",
    "home": "ESA Grimma Volleys",
    "away": "TV Dingolfing",
    "score": "3:0",
    "ballPoints": "75:54",
    "sets": [
      "25:23",
      "25:15",
      "25:16"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/1b679d2b-ae13-4d82-9a9a-081a1470e50d/3019",
    "venue": "Muldentalhalle",
    "spectators": 235,
    "duration": 64,
    "mvps": [
      {
        "team": "ESA Grimma Volleys",
        "name": "Hannah Polzin",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=758122301"
      },
      {
        "team": "TV Dingolfing",
        "name": "Samira Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887548"
      }
    ],
    "rankAfter": 11,
    "summary": [
      "Bei den ESA Grimma Volleys blieb Dingolfing beim 0:3 ohne Satzgewinn.",
      "Im ersten Durchgang hielten die Dingos bis in die Schlussphase mit, danach übernahm Grimma mit druckvollen Aufschlägen, stabiler Annahme und starker Blockarbeit die Kontrolle.",
      "Samira Winkler wurde auf Dingolfinger Seite als MVP ausgezeichnet, während das Team nach der vierten Auswärtsniederlage weiter auf den ersten Erfolg in fremder Halle wartete."
    ],
    "videoUrl": "https://www.youtube.com/live/NzHaoPYy3V8?si=P8wxC0K-zXCcLaLf",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778897988"
  },
  {
    "number": 3042,
    "matchId": 777353551,
    "weekday": "Sonntag",
    "date": "02.11.2025",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "VfL Oythe",
    "score": "0:3",
    "ballPoints": "55:75",
    "sets": [
      "18:25",
      "20:25",
      "17:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/91c50e32-092e-49e0-a915-093a952336bb/3042",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 321,
    "duration": 68,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      },
      {
        "team": "VfL Oythe",
        "name": "Georgia McGovern",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=777895387"
      }
    ],
    "rankAfter": 12,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779019243",
    "summary": [
      "Der TV Dingolfing unterlag dem körperlich und spielerisch starken VfL Oythe zu Hause mit 0:3.",
      "Die Dingos hielten in allen drei Sätzen bis etwa zur Mitte gut dagegen, doch Oythe entschied die Crunchtime jeweils mit größerer Abgeklärtheit für sich.",
      "Trainer Vincent Moder sah trotz der Niederlage eine klare Leistungssteigerung gegenüber dem Grimma-Spiel; Franziska Koob erhielt die Dingolfinger MVP-Medaille."
    ],
    "videoUrl": "https://www.youtube.com/live/wvhB7fbxDdA?si=UWT0U_H3Qe0qO4nj"
  },
  {
    "number": 3049,
    "matchId": 777353588,
    "weekday": "Samstag",
    "date": "15.11.2025",
    "time": "18:00",
    "home": "Neuseenland-Volleys Markkleeberg",
    "away": "TV Dingolfing",
    "score": "3:1",
    "ballPoints": "99:75",
    "sets": [
      "25:16",
      "24:26",
      "25:15",
      "25:18"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/3fcceb88-ab4a-4a90-857d-c5b02464b5d9/3049",
    "venue": "Neuseenlandhalle",
    "spectators": 240,
    "duration": 96,
    "mvps": [
      {
        "team": "Neuseenland-Volleys Markkleeberg",
        "name": "Franziska Nitsche",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=9958921"
      },
      {
        "team": "TV Dingolfing",
        "name": "Selina Ebner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191582"
      }
    ],
    "rankAfter": 13,
    "videoUrl": "https://www.youtube.com/live/wOG3-lQDTfM?si=EeZ_3i3N7aMYEqL8",
    "summary": [
      "Dingolfing verlor das Kellerduell bei den Neuseenland-Volleys Markkleeberg mit 1:3.",
      "Nach einem schwachen ersten Satz erkämpften sich die Dingos den zweiten Durchgang mit 26:24, obwohl Markkleeberg zuvor fünf Satzbälle abgewehrt hatte.",
      "Anschließend fanden die Gastgeberinnen mit konstantem Aufschlagdruck und variablem Angriffsspiel zurück in die Spur und sicherten sich ihre ersten drei Heimpunkte."
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779270360"
  },
  {
    "number": 3195,
    "matchId": 777354484,
    "weekday": "Sonntag",
    "date": "16.11.2025",
    "time": "16:00",
    "home": "VCO Dresden",
    "away": "TV Dingolfing",
    "score": "3:2",
    "ballPoints": "109:100",
    "sets": [
      "22:25",
      "22:25",
      "25:22",
      "25:17",
      "15:11"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/1c530309-4677-4430-aa98-e881c12a9c23/3195",
    "venue": "Schulsporthalle des Sportschulzentrum",
    "spectators": 73,
    "duration": 116,
    "mvps": [
      {
        "team": "VCO Dresden",
        "name": "Johanna Röhner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=777554183"
      },
      {
        "team": "TV Dingolfing",
        "name": "Nina Herbe",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=744887457"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779294855",
    "summary": [
      "Beim VCO Dresden verspielte Dingolfing eine 2:0-Satzführung und musste sich noch mit 2:3 geschlagen geben.",
      "Die Dingos entschieden die ersten beiden engen Durchgänge jeweils mit 25:22, ehe Dresdens Umstellungen dem Spiel eine klare Wende gaben.",
      "Der VCO steigerte Druck und Stabilität, gewann die Sätze drei und vier und vollendete im Tie-Break das Comeback; Dingolfing blieb ein Punkt aus der Sachsen-Tour."
    ],
    "videoUrl": "https://www.youtube.com/live/02SjsmXoQkM?si=mgD-MUOeCo_tvPFc"
  },
  {
    "number": 3056,
    "matchId": 777353637,
    "weekday": "Samstag",
    "date": "22.11.2025",
    "time": "19:00",
    "home": "TV Dingolfing",
    "away": "Rote Raben Vilsbiburg",
    "score": "0:3",
    "ballPoints": "33:75",
    "sets": [
      "20:25",
      "6:25",
      "7:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/d1ba2258-11bc-4aa3-a1bc-3770f3ec4bf5/3056",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 603,
    "duration": 54,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Cheyenne Dolarian Hlady",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954890"
      },
      {
        "team": "Rote Raben Vilsbiburg",
        "name": "Pia Fernau",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=678774889"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779372616",
    "summary": [
      "Im Niederbayern-Derby gegen Tabellenführer Rote Raben Vilsbiburg war Dingolfing beim 0:3 chancenlos.",
      "Nach einem noch ordentlichen ersten Satz erhöhten die Gäste ihren Druck und dominierten die beiden folgenden Durchgänge mit 25:6 und 25:7.",
      "Vilsbiburg bestätigte damit eindrucksvoll seine Spitzenposition, während die Dingos den Blick bereits auf das zweite Heimspiel des Wochenendes richteten."
    ],
    "videoUrl": "https://www.youtube.com/live/aNH8JVScIMw?si=KeMftrDirPOwUGul"
  },
  {
    "number": 3070,
    "matchId": 777353723,
    "weekday": "Sonntag",
    "date": "23.11.2025",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "Sparkassen Wildcats Stralsund",
    "score": "3:1",
    "ballPoints": "99:87",
    "sets": [
      "25:22",
      "24:26",
      "25:16",
      "25:23"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/3ec8b4f2-0e67-45b0-a0c6-88f040bf6445/3070",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 177,
    "duration": 101,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Samira Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887548"
      },
      {
        "team": "Sparkassen Wildcats Stralsund",
        "name": "Amelie Grawert",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=70817295"
      }
    ],
    "rankAfter": 12,
    "summary": [
      "Gegen die Sparkassen Wildcats Stralsund holte Dingolfing mit einem 3:1 den zweiten Saisonsieg.",
      "Nach der deutlichen Derby-Niederlage am Vorabend präsentierten sich die Dingos wesentlich entschlossener und entschieden die wichtigen Phasen mit neuen Kräften im Team für sich.",
      "Der Erfolg brachte drei wertvolle Punkte und einen versöhnlichen Abschluss des Doppel-Heimspielwochenendes."
    ],
    "videoUrl": "https://www.youtube.com/live/3km1AMAvEbA?si=k1ic-Wy_PzkysTy8",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779499579"
  },
  {
    "number": 3161,
    "matchId": 777354276,
    "weekday": "Samstag",
    "date": "29.11.2025",
    "time": "17:00",
    "home": "Sparkassen Wildcats Stralsund",
    "away": "TV Dingolfing",
    "score": "3:1",
    "ballPoints": "107:97",
    "sets": [
      "25:23",
      "25:20",
      "32:34",
      "25:20"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/f2fd41bf-6c4e-45c8-8ca8-91a3cf7eee9b/3161",
    "venue": "Diesterweg-Sporthalle",
    "spectators": 360,
    "duration": 113,
    "mvps": [
      {
        "team": "Sparkassen Wildcats Stralsund",
        "name": "Junora Vagele",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=778006837"
      },
      {
        "team": "TV Dingolfing",
        "name": "Paula Hötschl",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=23310331"
      }
    ],
    "rankAfter": 12,
    "summary": [
      "Auf der längsten Auswärtsfahrt der Saison unterlag Dingolfing zunächst bei den Sparkassen Wildcats Stralsund mit 1:3.",
      "Die Dingos konnten einen Satz für sich entscheiden, fanden insgesamt aber zu selten Lösungen gegen den Druck der Gastgeberinnen.",
      "Damit blieb der erhoffte Punktgewinn an der Ostsee aus und die Mannschaft musste bereits am folgenden Tag in Berlin erneut antreten."
    ],
    "videoUrl": "https://www.youtube.com/live/e5EAW-EQNQk?si=69sVWWqNgfjO9bAq",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779500625"
  },
  {
    "number": 3061,
    "matchId": 777353662,
    "weekday": "Sonntag",
    "date": "30.11.2025",
    "time": "15:00",
    "home": "BBSC Berlin",
    "away": "TV Dingolfing",
    "score": "3:1",
    "ballPoints": "95:89",
    "sets": [
      "19:25",
      "25:19",
      "25:21",
      "26:24"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/1354d4e2-c4f5-4e09-9797-be97c1fc4f48/3061",
    "venue": "Sporthalle Hämmerlingstraße",
    "spectators": 154,
    "duration": 93,
    "mvps": [
      {
        "team": "BBSC Berlin",
        "name": "Antonia Lutz",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=25270498"
      },
      {
        "team": "TV Dingolfing",
        "name": "Selina Ebner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191582"
      }
    ],
    "rankAfter": 12,
    "videoUrl": "https://www.youtube.com/live/u6SibMj6gmk?si=eNrCveZhjdaLN6Le",
    "summary": [
      "Auch das zweite Spiel der weiten Nordost-Reise verlor Dingolfing beim BBSC Berlin mit 1:3.",
      "In einer umkämpften Partie holten die Dingos zwar einen Satz, leisteten sich in den entscheidenden Momenten jedoch zu viele Fehler.",
      "Berlin feierte dadurch seinen ersten Saisonsieg, während Dingolfing nach dem Doppelwochenende ohne Tabellenpunkt nach Hause fuhr."
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779500625"
  },
  {
    "number": 3085,
    "matchId": 777353816,
    "weekday": "Sonntag",
    "date": "07.12.2025",
    "time": "15:00",
    "home": "DSHS SnowTrex Köln",
    "away": "TV Dingolfing",
    "score": "3:2",
    "ballPoints": "109:105",
    "sets": [
      "26:28",
      "17:25",
      "25:16",
      "25:22",
      "16:14"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/3f44ff7f-4dd7-42b4-a720-dbdba86daae5/3085",
    "venue": "Deutsche Sporthochschule Köln, Halle 22",
    "spectators": 100,
    "duration": 111,
    "mvps": [
      {
        "team": "DSHS SnowTrex Köln",
        "name": "Emelie Siegner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=70748100"
      },
      {
        "team": "TV Dingolfing",
        "name": "Carlotta Fleischmann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954679"
      }
    ],
    "rankAfter": 12,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779611676",
    "galleryUrl": "https://www.flickr.com/photos/88608964@N07/albums/72177720330800856",
    "videoUrl": "https://www.youtube.com/watch?v=xpUnW_jfJYc",
    "summary": [
      "Dingolfing führte bei DSHS SnowTrex Köln bereits mit 2:0, musste sich in einem Volleyball-Krimi aber noch mit 2:3 geschlagen geben.",
      "Die ersatzgeschwächten Dingos überzeugten zunächst mit mutigem Spiel, ehe Köln ab dem dritten Satz Druck und Stabilität deutlich erhöhte.",
      "Der Tie-Break blieb bis zum 14:14 offen, bevor Köln die letzten beiden Punkte machte; Dingolfing nahm für die starke Leistung einen Tabellenpunkt mit."
    ]
  },
  {
    "number": 3073,
    "matchId": 777353736,
    "weekday": "Samstag",
    "date": "13.12.2025",
    "time": "19:00",
    "home": "NawaRo Straubing",
    "away": "TV Dingolfing",
    "score": "3:0",
    "ballPoints": "75:45",
    "sets": [
      "25:18",
      "25:16",
      "25:11"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/be68aedb-b656-47af-8c10-789509acfcff/3073",
    "venue": "turmair Volleyballarena",
    "spectators": 500,
    "duration": 65,
    "mvps": [
      {
        "team": "NawaRo Straubing",
        "name": "Valbona Ismaili",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=158916735"
      },
      {
        "team": "TV Dingolfing",
        "name": "Katherine Konkle",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954769"
      }
    ],
    "rankAfter": 12,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779713818",
    "summary": [
      "Im Niederbayern-Derby bei NawaRo Straubing verlor Dingolfing deutlich mit 0:3.",
      "Vor knapp 600 Zuschauern setzte der Favorit die Dingos mit druckvollem und schnellem Spiel zunehmend unter Druck und gewann die Sätze mit 25:18, 25:16 und 25:11.",
      "Dingolfing konnte nur phasenweise dagegenhalten und blieb auch im Derby ohne Auswärtserfolg."
    ],
    "videoUrl": "https://www.youtube.com/live/2_8TQysZPJ0?si=pqhEEVmuXpO0BuFM"
  },
  {
    "number": 3084,
    "matchId": 777353803,
    "weekday": "Sonntag",
    "date": "21.12.2025",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "TV Planegg-Krailling",
    "score": "1:3",
    "ballPoints": "75:98",
    "sets": [
      "22:25",
      "15:25",
      "25:23",
      "13:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/4ce3f915-fb03-4e73-9a30-05344244ff76/3084",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 293,
    "duration": 102,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Lisa Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887593"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      }
    ],
    "rankAfter": 12,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779813567",
    "summary": [
      "Zum Jahresabschluss unterlag Dingolfing im bayerischen Derby dem TV Planegg-Krailling mit 1:3.",
      "Die Dingos gestalteten mehrere Phasen ausgeglichen und erkämpften sich einen Satz, doch der Aufsteiger agierte insgesamt konstanter.",
      "Damit ging der TVD mit einer Heimniederlage und Tabellenplatz zwölf in die Winterpause."
    ],
    "videoUrl": "https://www.youtube.com/live/qXuhLS4Zca0?si=uskzzazqT68Av5pS"
  },
  {
    "number": 3092,
    "matchId": 777353859,
    "weekday": "Sonntag",
    "date": "11.01.2026",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "TV Waldgirmes",
    "score": "1:3",
    "ballPoints": "68:96",
    "sets": [
      "18:25",
      "25:21",
      "11:25",
      "14:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/b886c7b1-74d5-4cf5-b0ab-8e3f6ed3c9bf/3092",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 103,
    "duration": 91,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Selina Ebner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191582"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780025208",
    "summary": [
      "Der Jahresauftakt brachte Dingolfing eine 1:3-Heimniederlage gegen den TV Waldgirmes.",
      "Nach verlorenem ersten Satz schlugen die Dingos zurück, konnten das gewonnene Momentum aber nicht dauerhaft festhalten.",
      "Waldgirmes spielte in den folgenden Durchgängen stabiler und nahm alle drei Punkte aus der Sporthalle Höll-Ost mit."
    ],
    "videoUrl": "https://www.youtube.com/live/t2mjxIV53y0?si=xfPREEEsTsTdl-Ad"
  },
  {
    "number": 3209,
    "matchId": 777354562,
    "weekday": "Samstag",
    "date": "24.01.2026",
    "time": "19:00",
    "home": "TV Dingolfing",
    "away": "VCO Dresden",
    "score": "1:3",
    "ballPoints": "70:95",
    "sets": [
      "18:25",
      "25:20",
      "13:25",
      "14:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/54f0a40d-8a4b-4504-bd6e-2b8e91b8e34b/3209",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 200,
    "duration": 87,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      },
      {
        "team": "VCO Dresden",
        "name": "Johanna Röhner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=777554183"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780216585",
    "summary": [
      "Im ersten Spiel des Doppel-Heimwochenendes verlor Dingolfing gegen den VCO Dresden mit 1:3.",
      "Die Partie begann ausgeglichen, doch Dresden erhöhte im Verlauf den Aufschlagdruck und fand mit variablen Angriffen immer häufiger Lücken in der Dingolfinger Abwehr.",
      "Die Dingos sicherten sich einen Satz, konnten den insgesamt starken Auftritt der Gäste aber nicht entscheidend bremsen."
    ],
    "videoUrl": "https://www.youtube.com/live/zphQgCEukqw?si=qHFvzBHPyvzmgP5L"
  },
  {
    "number": 3110,
    "matchId": 777353969,
    "weekday": "Sonntag",
    "date": "25.01.2026",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "ESA Grimma Volleys",
    "score": "1:3",
    "ballPoints": "79:95",
    "sets": [
      "23:25",
      "15:25",
      "25:20",
      "16:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/fde97f34-5ac2-40ad-9928-70fd9a215d19/3110",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 121,
    "duration": 91,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      },
      {
        "team": "ESA Grimma Volleys",
        "name": "Meghan Barthel",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=22354682"
      }
    ],
    "rankAfter": 13,
    "summary": [
      "Auch gegen die ESA Grimma Volleys blieb Dingolfing beim Doppel-Heimwochenende ohne Erfolg und verlor mit 1:3.",
      "Die Dingos kämpften sich zu einem Satzgewinn, mussten sich gegen das druckvolle und abgeklärte Spiel der Gäste aber erneut geschlagen geben.",
      "Nach den beiden 1:3-Niederlagen gegen Dresden und Grimma blieb das Wochenende für den TVD ohne Tabellenpunkt."
    ],
    "videoUrl": "https://www.youtube.com/live/qooeCazf1Qs?si=lcMMAqbYm03Ce2S9",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780210495"
  },
  {
    "number": 3133,
    "matchId": 777354104,
    "weekday": "Samstag",
    "date": "31.01.2026",
    "time": "18:00",
    "home": "VfL Oythe",
    "away": "TV Dingolfing",
    "score": "3:0",
    "ballPoints": "75:50",
    "sets": [
      "25:22",
      "25:18",
      "25:10"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/2f71d203-e120-4d40-a719-cc28bb54b561/3133",
    "venue": "SH Gymnasium Antonianum Vechta",
    "spectators": 220,
    "duration": 64,
    "mvps": [
      {
        "team": "VfL Oythe",
        "name": "Mariele Meyer",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=770100665"
      },
      {
        "team": "TV Dingolfing",
        "name": "Christina Varela",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191824"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780281538",
    "summary": [
      "Beim VfL Oythe unterlag Dingolfing nach nur 65 Minuten klar mit 0:3.",
      "Der Favorit setzte die Dingos mit hohem Aufschlagdruck und konsequentem Angriffsspiel früh unter Druck und ließ in keiner Phase einen Satzgewinn zu.",
      "Oythe bestätigte damit seine Heimstärke, während Dingolfing bereits am folgenden Tag in Düsseldorf erneut gefordert war."
    ],
    "videoUrl": "https://www.youtube.com/live/ahlLLAwninM?si=ktHHhJZYqE7p1roD"
  },
  {
    "number": 3119,
    "matchId": 777354018,
    "weekday": "Sonntag",
    "date": "01.02.2026",
    "time": "14:00",
    "home": "Eintracht Spontent Düsseldorf",
    "away": "TV Dingolfing",
    "score": "3:0",
    "ballPoints": "75:52",
    "sets": [
      "25:19",
      "25:15",
      "25:18"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/1092efa0-8cc8-4bce-89c9-398956a3a687/3119",
    "venue": "DH Brinckmannstraße, Hulda Pankok",
    "spectators": 60,
    "duration": 64,
    "mvps": [
      {
        "team": "Eintracht Spontent Düsseldorf",
        "name": "Lara Drölle",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=22326117"
      },
      {
        "team": "TV Dingolfing",
        "name": "Antonia Herpich",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=752403302"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780298858",
    "summary": [
      "Beim zweiten Spiel des letzten Doppel-Auswärtswochenendes verlor Dingolfing auch in Düsseldorf mit 0:3.",
      "Die Dingos konnten die Gastgeberinnen nicht dauerhaft unter Druck setzen und blieben wie am Vorabend in Oythe ohne Satzgewinn.",
      "Damit endete die weite Reise ohne Punkt, obwohl das Team in einzelnen Phasen kämpferisch dagegenhielt."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=wuFA8WFTFX4&pp=ygUwRFlOIEVpbnRyYWNodCBTcG9udGVudCBEw7xzc2VsZG9yZiBUViBEaW5nb2xmaW5n0gcJCUELAYcqIYzv"
  },
  {
    "number": 3122,
    "matchId": 777354043,
    "weekday": "Sonntag",
    "date": "08.02.2026",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "BayerVolleys Leverkusen",
    "score": "3:1",
    "ballPoints": "94:87",
    "sets": [
      "25:17",
      "25:18",
      "15:25",
      "29:27"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/58371274-25f6-4940-a223-b1f2a6ce9952/3122",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 150,
    "duration": 97,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Samira Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887548"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Viktoria Dörschug",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=632409488"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780423094",
    "videoUrl": "https://www.youtube.com/watch?v=kDR8pJKg8Yc",
    "summary": [
      "Mit einem überraschenden 3:1 gegen die BayerVolleys Leverkusen feierte Dingolfing einen enorm wichtigen Heimsieg.",
      "Die Dingos gingen mit druckvollem und überlegtem Spiel 2:0 in Führung, ließen sich auch vom klar verlorenen dritten Satz nicht aus der Ruhe bringen und gewannen den vierten Durchgang mit 29:27.",
      "Zuspielerin Samira Winkler wurde nach einer starken Regieleistung als MVP ausgezeichnet; die drei Punkte brachten den TVD zurück auf Rang dreizehn."
    ]
  },
  {
    "number": 3140,
    "matchId": 777354153,
    "weekday": "Samstag",
    "date": "21.02.2026",
    "time": "19:00",
    "home": "TV Dingolfing",
    "away": "Neuseenland-Volleys Markkleeberg",
    "score": "0:3",
    "ballPoints": "56:75",
    "sets": [
      "20:25",
      "19:25",
      "17:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/8bb6fea9-9028-4e89-a51e-b48f88d4da36/3140",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 162,
    "duration": 71,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      },
      {
        "team": "Neuseenland-Volleys Markkleeberg",
        "name": "Emily Langguth",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=11646493"
      }
    ],
    "rankAfter": 13,
    "videoUrl": "https://www.youtube.com/live/F_c-s958Goc?si=4uJ_007u5Z8SIJJ4",
    "summary": [
      "Im wichtigen Duell mit Markkleeberg verlor Dingolfing zu Hause mit 0:3 und verpasste Punkte im Kampf um den Klassenerhalt.",
      "Die Dingos hielten in allen drei Sätzen zeitweise gut mit, doch Markkleeberg fand in den entscheidenden Phasen mit Aufschlagdruck, Blockarbeit und variablem Angriff die besseren Lösungen.",
      "Der verdiente Auswärtssieg vergrößerte den Abstand zwischen beiden Teams im unteren Tabellendrittel."
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780568801"
  },
  {
    "number": 3152,
    "matchId": 777354227,
    "weekday": "Sonntag",
    "date": "22.02.2026",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "BBSC Berlin",
    "score": "3:1",
    "ballPoints": "97:74",
    "sets": [
      "25:20",
      "25:14",
      "22:25",
      "25:15"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/7b57d6b4-11de-4950-b797-54e8857369a3/3152",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 120,
    "duration": 94,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      },
      {
        "team": "BBSC Berlin",
        "name": "Maja Pahlke",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=750792473"
      }
    ],
    "rankAfter": 13,
    "videoUrl": "https://www.youtube.com/live/GMWZfefs-nc?si=HnC0Ck6RSsar7E_Y",
    "summary": [
      "Gegen den BBSC Berlin gelang Dingolfing mit einem 3:1 die Revanche für die Hinspielniederlage.",
      "Die Dingos nutzten die Vorbelastung der Gäste, entschieden vor allem die langen Ballwechsel für sich und gingen verdient mit 2:0 in Führung.",
      "Nach Berlins Satzgewinn antworteten die Gastgeberinnen nochmals deutlich und sicherten sich drei wichtige Punkte."
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780574888"
  },
  {
    "number": 3147,
    "matchId": 777354190,
    "weekday": "Samstag",
    "date": "07.03.2026",
    "time": "19:00",
    "home": "Rote Raben Vilsbiburg",
    "away": "TV Dingolfing",
    "score": "3:1",
    "ballPoints": "94:75",
    "sets": [
      "25:18",
      "19:25",
      "25:12",
      "25:20"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/53a1f424-9309-413a-b289-08fa26d6576a/3147",
    "venue": "Ballsporthalle Vilsbiburg",
    "spectators": 1124,
    "duration": 84,
    "mvps": [
      {
        "team": "Rote Raben Vilsbiburg",
        "name": "Nadine Burbrink",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=36213842"
      },
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780737139",
    "summary": [
      "Trotz eines stark dezimierten Kaders zeigte Dingolfing beim Tabellenführer Rote Raben Vilsbiburg eine beherzte Leistung und verlor mit 1:3.",
      "Nach dem verlorenen Auftaktsatz spielte der TVD nahezu fehlerlos, führte zwischenzeitlich deutlich und glich mit 25:19 zum 1:1 aus.",
      "Vilsbiburg übernahm danach wieder die Kontrolle, doch Trainer Andreas Urmann lobte Einsatz und Spielqualität seines nur neun Spielerinnen umfassenden Teams."
    ],
    "videoUrl": "https://www.youtube.com/live/dlQSTEnhGB0?si=JrwCQMgxirWH_IN2"
  },
  {
    "number": 3164,
    "matchId": 777354301,
    "weekday": "Sonntag",
    "date": "12.04.2026",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "NawaRo Straubing",
    "score": "0:3",
    "ballPoints": "53:75",
    "sets": [
      "22:25",
      "17:25",
      "14:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/b83ecd30-84b6-430a-b108-89461c1e5890/3164",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 568,
    "duration": 73,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      },
      {
        "team": "NawaRo Straubing",
        "name": "Maia Rackel",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=771986028"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781158864",
    "summary": [
      "Nach fünfwöchiger Spielpause verlor Dingolfing das Niederbayern-Derby gegen NawaRo Straubing mit 0:3.",
      "Die Dingos hielten den ersten Satz und die erste Hälfte des zweiten Durchgangs offen, ehe der Tabellenzweite mit schnellen Angriffen zunehmend dominierte.",
      "Vor knapp 600 Zuschauern setzte sich Straubing schließlich klar durch; Franziska Koob erhielt die Dingolfinger MVP-Medaille."
    ],
    "videoUrl": "https://www.youtube.com/live/a47Xc8EBuFc?si=2YOhZ87erEAMtAV-"
  },
  {
    "number": 3175,
    "matchId": 777354368,
    "weekday": "Samstag",
    "date": "25.04.2026",
    "time": "18:00",
    "home": "TV Planegg-Krailling",
    "away": "TV Dingolfing",
    "score": "3:0",
    "ballPoints": "75:65",
    "sets": [
      "25:23",
      "25:23",
      "25:19"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/338cbe18-6eb8-4d19-8200-8c7e4aaef1ef/3175",
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 235,
    "duration": 74,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      },
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781325106",
    "summary": [
      "Beim TV Planegg-Krailling unterlag Dingolfing im bayerischen Derby mit 0:3.",
      "Die Dingos zwangen den Tabellenvierten mit starker Feldabwehr und präziser Annahme in den ersten beiden Sätzen zu engen Schlussphasen, verloren jedoch jeweils mit 23:25.",
      "Im dritten Durchgang setzte sich Planegg mit druckvollen Aufschlägen, effektivem Block und variablem Angriff deutlicher ab."
    ],
    "videoUrl": "https://www.youtube.com/live/_mFxBtBgX-k?si=WEHl_rps-zVBu-75"
  },
  {
    "number": 3014,
    "matchId": 777353379,
    "weekday": "Sonntag",
    "date": "26.04.2026",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "TV Hörde",
    "score": "3:2",
    "ballPoints": "103:108",
    "sets": [
      "15:25",
      "22:25",
      "25:21",
      "26:24",
      "15:13"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/67e6bdb9-7baf-494e-98c7-1f70d442db37/3014",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 275,
    "duration": 120,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Samira Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887548"
      },
      {
        "team": "TV Hörde",
        "name": "Emma Neukirchen",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=771345481"
      }
    ],
    "rankAfter": 13,
    "videoUrl": "https://www.youtube.com/live/eiIns7tp_ws?si=xkw1H8iVuOa5kAdM",
    "summary": [
      "Dingolfing drehte gegen den TV Hörde einen 0:2-Satzrückstand und gewann das letzte Heimspiel der Saison noch mit 3:2.",
      "Nach nervösem Beginn kam der TVD wie verwandelt aus der Zehn-Minuten-Pause, wehrte im vierten Satz zwei Matchbälle ab und erzwang mit 26:24 den Tie-Break.",
      "Dort machten die Dingos vor lautstarker Kulisse mit 15:13 den Comeback-Sieg perfekt; trotz der zwei Punkte war der Erfolg im Abstiegskampf letztlich ohne Nutzen."
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781303775"
  },
  {
    "number": 3176,
    "matchId": 777354375,
    "weekday": "Samstag",
    "date": "02.05.2026",
    "time": "19:00",
    "home": "TV Dingolfing",
    "away": "DSHS SnowTrex Köln",
    "score": "1:3",
    "ballPoints": "97:101",
    "sets": [
      "23:25",
      "25:22",
      "22:25",
      "27:29"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/52a3f623-1522-479f-958b-4b92dd4a2d25/3176",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 270,
    "duration": 111,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Selina Ebner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191582"
      },
      {
        "team": "DSHS SnowTrex Köln",
        "name": "Milena Geist",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=761003718"
      }
    ],
    "rankAfter": 13,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781373494",
    "videoUrl": "https://www.youtube.com/watch?v=xc_3w7i4JbQ&list=PLKvhsxfxEhVcbdeGhYZfXAPpB8UFaFWrp",
    "summary": [
      "Zum Saisonfinale lieferte Dingolfing DSHS SnowTrex Köln ein hochklassiges und umkämpftes Spiel, verlor aber mit 1:3.",
      "Alle vier Sätze blieben eng; besonders bitter war der vierte Durchgang, den Köln erst in der Verlängerung mit 29:27 für sich entschied.",
      "Die Zuschauer verabschiedeten die Dingos trotz des feststehenden Abstiegs mit stehenden Ovationen, während Libera Selina Ebner als MVP ausgezeichnet wurde."
    ]
  }
];

games.forEach((game) => {
  const views = youtubeViews[String(game.number)];
  if (Number.isFinite(views)) game.youtubeViews = views;
});
