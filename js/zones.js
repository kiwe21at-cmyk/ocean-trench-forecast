// 해구 목록 (국립수산과학원 해구도 체계, 대해구 0.5° 격자)
// 전체 1330개 중 한반도 주변(30~43°N, 123~133°E) 432개만 사용 | 목록 출처: apihub.kma.go.kr
// 원본 (lat, lon)은 해구의 '남서쪽 모서리'이다. 해구 범위 = [lat, lat+0.5] × [lon, lon+0.5]
// (해양수산부 소해구도 marinezone_20221231.csv 폴리곤과 405/405개 대조하여 확인).
// 앱에서는 아래 ZONES 의 lat/lon(= 셀 중심)을 사용한다.
const CELL = 0.5;
const SW_CORNERS = [
  {id:1,lat:42.5,lon:131.5},{id:2,lat:42,lon:130},{id:3,lat:42,lon:130.5},{id:4,lat:42,lon:131},{id:5,lat:42,lon:131.5},{id:6,lat:41.5,lon:129.5},{id:7,lat:41.5,lon:130},{id:8,lat:41.5,lon:130.5},
  {id:9,lat:41.5,lon:131},{id:10,lat:41.5,lon:131.5},{id:11,lat:41,lon:129.5},{id:12,lat:41,lon:130},{id:13,lat:41,lon:130.5},{id:14,lat:41,lon:131},{id:15,lat:41,lon:131.5},{id:16,lat:40.5,lon:129},
  {id:17,lat:40.5,lon:129.5},{id:18,lat:40.5,lon:130},{id:19,lat:40.5,lon:130.5},{id:20,lat:40.5,lon:131},{id:21,lat:40.5,lon:131.5},{id:22,lat:40,lon:128.5},{id:23,lat:40,lon:129},{id:24,lat:40,lon:129.5},
  {id:25,lat:40,lon:130},{id:26,lat:40,lon:130.5},{id:27,lat:40,lon:131},{id:28,lat:40,lon:131.5},{id:29,lat:39.5,lon:127.5},{id:30,lat:39.5,lon:128},{id:31,lat:39.5,lon:128.5},{id:32,lat:39.5,lon:129},
  {id:33,lat:39.5,lon:129.5},{id:34,lat:39.5,lon:130},{id:35,lat:39.5,lon:130.5},{id:36,lat:39.5,lon:131},{id:37,lat:39.5,lon:131.5},{id:38,lat:39,lon:127.5},{id:39,lat:39,lon:128},{id:40,lat:39,lon:128.5},
  {id:41,lat:39,lon:129},{id:42,lat:39,lon:129.5},{id:43,lat:39,lon:130},{id:44,lat:39,lon:130.5},{id:45,lat:39,lon:131},{id:46,lat:39,lon:131.5},{id:47,lat:38.5,lon:128},{id:48,lat:38.5,lon:128.5},
  {id:49,lat:38.5,lon:129},{id:50,lat:38.5,lon:129.5},{id:51,lat:38.5,lon:130},{id:52,lat:38.5,lon:130.5},{id:53,lat:38.5,lon:131},{id:54,lat:38.5,lon:131.5},{id:55,lat:38,lon:128.5},{id:56,lat:38,lon:129},
  {id:57,lat:38,lon:129.5},{id:58,lat:38,lon:130},{id:59,lat:38,lon:130.5},{id:60,lat:38,lon:131},{id:61,lat:38,lon:131.5},{id:62,lat:37.5,lon:128.5},{id:63,lat:37.5,lon:129},{id:64,lat:37.5,lon:129.5},
  {id:65,lat:37.5,lon:130},{id:66,lat:37.5,lon:130.5},{id:67,lat:37.5,lon:131},{id:68,lat:37.5,lon:131.5},{id:69,lat:37,lon:129},{id:70,lat:37,lon:129.5},{id:71,lat:37,lon:130},{id:72,lat:37,lon:130.5},
  {id:73,lat:37,lon:131},{id:74,lat:37,lon:131.5},{id:75,lat:36.5,lon:129},{id:76,lat:36.5,lon:129.5},{id:77,lat:36.5,lon:130},{id:78,lat:36.5,lon:130.5},{id:79,lat:36.5,lon:131},{id:80,lat:36.5,lon:131.5},
  {id:81,lat:36,lon:129},{id:82,lat:36,lon:129.5},{id:83,lat:36,lon:130},{id:84,lat:36,lon:130.5},{id:85,lat:36,lon:131},{id:86,lat:36,lon:131.5},{id:87,lat:35.5,lon:129.5},{id:88,lat:35.5,lon:130},
  {id:89,lat:35.5,lon:130.5},{id:90,lat:35.5,lon:131},{id:91,lat:35.5,lon:131.5},{id:92,lat:35,lon:129},{id:93,lat:35,lon:129.5},{id:94,lat:35,lon:130},{id:95,lat:35,lon:130.5},{id:96,lat:35,lon:131},
  {id:97,lat:34.5,lon:127.5},{id:98,lat:34.5,lon:128},{id:99,lat:34.5,lon:128.5},{id:100,lat:34.5,lon:129},{id:101,lat:34.5,lon:129.5},{id:102,lat:34.5,lon:130},{id:103,lat:34.5,lon:130.5},{id:104,lat:34,lon:127.5},
  {id:105,lat:34,lon:128},{id:106,lat:34,lon:128.5},{id:107,lat:34,lon:129},{id:108,lat:34,lon:129.5},{id:109,lat:34,lon:130},{id:110,lat:33.5,lon:127.5},{id:111,lat:33.5,lon:128},{id:112,lat:33.5,lon:128.5},
  {id:113,lat:33,lon:127.5},{id:114,lat:33,lon:128},{id:115,lat:32.5,lon:127.5},{id:116,lat:39.5,lon:123},{id:117,lat:39.5,lon:123.5},{id:118,lat:39.5,lon:124},{id:120,lat:39,lon:123},{id:121,lat:39,lon:123.5},
  {id:122,lat:39,lon:124},{id:123,lat:39,lon:124.5},{id:124,lat:39,lon:125},{id:127,lat:38.5,lon:123},{id:128,lat:38.5,lon:123.5},{id:129,lat:38.5,lon:124},{id:130,lat:38.5,lon:124.5},{id:134,lat:38,lon:123},
  {id:135,lat:38,lon:123.5},{id:136,lat:38,lon:124},{id:137,lat:38,lon:124.5},{id:141,lat:37.5,lon:123},{id:142,lat:37.5,lon:123.5},{id:143,lat:37.5,lon:124},{id:144,lat:37.5,lon:124.5},{id:145,lat:37.5,lon:125},
  {id:146,lat:37.5,lon:125.5},{id:148,lat:37,lon:123},{id:149,lat:37,lon:123.5},{id:150,lat:37,lon:124},{id:151,lat:37,lon:124.5},{id:152,lat:37,lon:125},{id:153,lat:37,lon:125.5},{id:154,lat:37,lon:126},
  {id:158,lat:36.5,lon:123},{id:159,lat:36.5,lon:123.5},{id:160,lat:36.5,lon:124},{id:161,lat:36.5,lon:124.5},{id:162,lat:36.5,lon:125},{id:163,lat:36.5,lon:125.5},{id:164,lat:36.5,lon:126},{id:168,lat:36,lon:123},
  {id:169,lat:36,lon:123.5},{id:170,lat:36,lon:124},{id:171,lat:36,lon:124.5},{id:172,lat:36,lon:125},{id:173,lat:36,lon:125.5},{id:174,lat:36,lon:126},{id:178,lat:35.5,lon:123},{id:179,lat:35.5,lon:123.5},
  {id:180,lat:35.5,lon:124},{id:181,lat:35.5,lon:124.5},{id:182,lat:35.5,lon:125},{id:183,lat:35.5,lon:125.5},{id:184,lat:35.5,lon:126},{id:188,lat:35,lon:123},{id:189,lat:35,lon:123.5},{id:190,lat:35,lon:124},
  {id:191,lat:35,lon:124.5},{id:192,lat:35,lon:125},{id:193,lat:35,lon:125.5},{id:194,lat:35,lon:126},{id:198,lat:34.5,lon:123},{id:199,lat:34.5,lon:123.5},{id:200,lat:34.5,lon:124},{id:201,lat:34.5,lon:124.5},
  {id:202,lat:34.5,lon:125},{id:203,lat:34.5,lon:125.5},{id:204,lat:34.5,lon:126},{id:206,lat:34,lon:123},{id:207,lat:34,lon:123.5},{id:208,lat:34,lon:124},{id:209,lat:34,lon:124.5},{id:210,lat:34,lon:125},
  {id:211,lat:34,lon:125.5},{id:212,lat:34,lon:126},{id:213,lat:34,lon:126.5},{id:214,lat:34,lon:127},{id:216,lat:33.5,lon:123},{id:217,lat:33.5,lon:123.5},{id:218,lat:33.5,lon:124},{id:219,lat:33.5,lon:124.5},
  {id:220,lat:33.5,lon:125},{id:221,lat:33.5,lon:125.5},{id:222,lat:33.5,lon:126},{id:223,lat:33.5,lon:126.5},{id:224,lat:33.5,lon:127},{id:226,lat:33,lon:123},{id:227,lat:33,lon:123.5},{id:228,lat:33,lon:124},
  {id:229,lat:33,lon:124.5},{id:230,lat:33,lon:125},{id:231,lat:33,lon:125.5},{id:232,lat:33,lon:126},{id:233,lat:33,lon:126.5},{id:234,lat:33,lon:127},{id:236,lat:32.5,lon:123},{id:237,lat:32.5,lon:123.5},
  {id:238,lat:32.5,lon:124},{id:239,lat:32.5,lon:124.5},{id:240,lat:32.5,lon:125},{id:241,lat:32.5,lon:125.5},{id:242,lat:32.5,lon:126},{id:243,lat:32.5,lon:126.5},{id:244,lat:32.5,lon:127},{id:246,lat:32,lon:123},
  {id:247,lat:32,lon:123.5},{id:248,lat:32,lon:124},{id:249,lat:32,lon:124.5},{id:250,lat:32,lon:125},{id:251,lat:32,lon:125.5},{id:252,lat:32,lon:126},{id:253,lat:32,lon:126.5},{id:254,lat:32,lon:127},
  {id:302,lat:42.5,lon:132},{id:303,lat:42.5,lon:132.5},{id:304,lat:42.5,lon:133},{id:306,lat:42,lon:132},{id:307,lat:42,lon:132.5},{id:308,lat:42,lon:133},{id:310,lat:41.5,lon:132},{id:311,lat:41.5,lon:132.5},
  {id:312,lat:41.5,lon:133},{id:314,lat:41,lon:132},{id:315,lat:41,lon:132.5},{id:316,lat:41,lon:133},{id:318,lat:40.5,lon:132},{id:319,lat:40.5,lon:132.5},{id:320,lat:40.5,lon:133},{id:322,lat:40,lon:132},
  {id:323,lat:40,lon:132.5},{id:324,lat:40,lon:133},{id:326,lat:39.5,lon:132},{id:327,lat:39.5,lon:132.5},{id:328,lat:39.5,lon:133},{id:330,lat:39,lon:132},{id:331,lat:39,lon:132.5},{id:332,lat:39,lon:133},
  {id:334,lat:38.5,lon:132},{id:335,lat:38.5,lon:132.5},{id:336,lat:38.5,lon:133},{id:338,lat:38,lon:132},{id:339,lat:38,lon:132.5},{id:340,lat:38,lon:133},{id:342,lat:37.5,lon:132},{id:343,lat:37.5,lon:132.5},
  {id:344,lat:37.5,lon:133},{id:346,lat:37,lon:132},{id:347,lat:37,lon:132.5},{id:348,lat:37,lon:133},{id:350,lat:36.5,lon:132},{id:351,lat:36.5,lon:132.5},{id:352,lat:36.5,lon:133},{id:354,lat:36,lon:132},
  {id:355,lat:36,lon:132.5},{id:356,lat:36,lon:133},{id:358,lat:35.5,lon:132},{id:359,lat:35.5,lon:132.5},{id:360,lat:35.5,lon:133},{id:362,lat:35,lon:131.5},{id:363,lat:35,lon:132},{id:365,lat:34.5,lon:131},
  {id:366,lat:34.5,lon:131.5},{id:367,lat:34,lon:130.5},{id:368,lat:33.5,lon:129},{id:369,lat:33.5,lon:129.5},{id:370,lat:33.5,lon:130},{id:371,lat:33,lon:128.5},{id:372,lat:33,lon:129},{id:374,lat:32.5,lon:128},
  {id:375,lat:32.5,lon:128.5},{id:376,lat:32.5,lon:129},{id:377,lat:32.5,lon:129.5},{id:378,lat:32,lon:127.5},{id:379,lat:32,lon:128},{id:380,lat:32,lon:128.5},{id:381,lat:32,lon:129},{id:382,lat:32,lon:129.5},
  {id:391,lat:34,lon:132},{id:392,lat:34,lon:132.5},{id:393,lat:34,lon:133},{id:410,lat:34,lon:131.5},{id:411,lat:33.5,lon:131},{id:412,lat:33.5,lon:131.5},{id:413,lat:33.5,lon:132},{id:414,lat:33.5,lon:132.5},
  {id:421,lat:33,lon:132},{id:432,lat:32.5,lon:132},{id:433,lat:32.5,lon:132.5},{id:434,lat:32.5,lon:133},{id:444,lat:32,lon:131.5},{id:445,lat:32,lon:132},{id:446,lat:32,lon:132.5},{id:447,lat:32,lon:133},
  {id:459,lat:31.5,lon:123},{id:460,lat:31.5,lon:123.5},{id:461,lat:31.5,lon:124},{id:462,lat:31.5,lon:124.5},{id:463,lat:31.5,lon:125},{id:464,lat:31.5,lon:125.5},{id:465,lat:31.5,lon:126},{id:466,lat:31.5,lon:126.5},
  {id:467,lat:31.5,lon:127},{id:468,lat:31.5,lon:127.5},{id:469,lat:31.5,lon:128},{id:470,lat:31.5,lon:128.5},{id:471,lat:31.5,lon:129},{id:472,lat:31.5,lon:129.5},{id:474,lat:31.5,lon:131.5},{id:475,lat:31.5,lon:132},
  {id:476,lat:31.5,lon:132.5},{id:477,lat:31.5,lon:133},{id:489,lat:31,lon:123},{id:490,lat:31,lon:123.5},{id:491,lat:31,lon:124},{id:492,lat:31,lon:124.5},{id:493,lat:31,lon:125},{id:494,lat:31,lon:125.5},
  {id:495,lat:31,lon:126},{id:496,lat:31,lon:126.5},{id:497,lat:31,lon:127},{id:498,lat:31,lon:127.5},{id:499,lat:31,lon:128},{id:500,lat:31,lon:128.5},{id:501,lat:31,lon:129},{id:502,lat:31,lon:129.5},
  {id:503,lat:31,lon:130},{id:504,lat:31,lon:130.5},{id:505,lat:31,lon:131},{id:506,lat:31,lon:131.5},{id:507,lat:31,lon:132},{id:508,lat:31,lon:132.5},{id:509,lat:31,lon:133},{id:521,lat:30.5,lon:123},
  {id:522,lat:30.5,lon:123.5},{id:523,lat:30.5,lon:124},{id:524,lat:30.5,lon:124.5},{id:525,lat:30.5,lon:125},{id:526,lat:30.5,lon:125.5},{id:527,lat:30.5,lon:126},{id:528,lat:30.5,lon:126.5},{id:529,lat:30.5,lon:127},
  {id:530,lat:30.5,lon:127.5},{id:531,lat:30.5,lon:128},{id:532,lat:30.5,lon:128.5},{id:533,lat:30.5,lon:129},{id:534,lat:30.5,lon:129.5},{id:535,lat:30.5,lon:130},{id:536,lat:30.5,lon:130.5},{id:537,lat:30.5,lon:131},
  {id:538,lat:30.5,lon:131.5},{id:539,lat:30.5,lon:132},{id:540,lat:30.5,lon:132.5},{id:541,lat:30.5,lon:133},{id:553,lat:30,lon:123},{id:554,lat:30,lon:123.5},{id:555,lat:30,lon:124},{id:556,lat:30,lon:124.5},
  {id:557,lat:30,lon:125},{id:558,lat:30,lon:125.5},{id:559,lat:30,lon:126},{id:560,lat:30,lon:126.5},{id:561,lat:30,lon:127},{id:562,lat:30,lon:127.5},{id:563,lat:30,lon:128},{id:564,lat:30,lon:128.5},
  {id:565,lat:30,lon:129},{id:566,lat:30,lon:129.5},{id:567,lat:30,lon:130},{id:568,lat:30,lon:130.5},{id:569,lat:30,lon:131},{id:570,lat:30,lon:131.5},{id:571,lat:30,lon:132},{id:572,lat:30,lon:132.5},
  {id:573,lat:30,lon:133},{id:5021,lat:40,lon:127.5},{id:5022,lat:40,lon:128},{id:5029,lat:39.5,lon:127},{id:5038,lat:39,lon:127},{id:5047,lat:38.5,lon:127.5},{id:5055,lat:38,lon:128},{id:5087,lat:35.5,lon:129},
  {id:5097,lat:35,lon:127.5},{id:5098,lat:35,lon:128},{id:5099,lat:35,lon:128.5},{id:5118,lat:39.5,lon:124.5},{id:5124,lat:39.5,lon:125},{id:5130,lat:38.5,lon:125},{id:5131,lat:38.5,lon:125.5},{id:5137,lat:38,lon:125},
  {id:5138,lat:38,lon:125.5},{id:5146,lat:37.5,lon:126},{id:5147,lat:37.5,lon:126.5},{id:5154,lat:37,lon:126.5},{id:5164,lat:36.5,lon:126.5},{id:5174,lat:36,lon:126.5},{id:5184,lat:35.5,lon:126.5},{id:5213,lat:34.5,lon:126.5},
  {id:5214,lat:34.5,lon:127},{id:7360,lat:35,lon:133},{id:7363,lat:35,lon:132.5},{id:7366,lat:34.5,lon:132},{id:7367,lat:34,lon:131},{id:7370,lat:33.5,lon:130.5},{id:7372,lat:33,lon:129.5},{id:7373,lat:33,lon:130},
  {id:7377,lat:32.5,lon:130},{id:7378,lat:32.5,lon:130.5},{id:7382,lat:32,lon:130},{id:7383,lat:32,lon:130.5},{id:7413,lat:33.5,lon:133},{id:7420,lat:33,lon:131.5},{id:7421,lat:33,lon:132.5},{id:7422,lat:33,lon:133},
  {id:7472,lat:31.5,lon:130},{id:7473,lat:31.5,lon:130.5},{id:7474,lat:31.5,lon:131},{id:8300,lat:43,lon:131},{id:8301,lat:43,lon:131.5},{id:8302,lat:43,lon:132},{id:8303,lat:42.5,lon:130.5},{id:8304,lat:42.5,lon:131}
];

/** 해구 목록: lat/lon = 셀 중심, swLat/swLon = 해구 남서쪽 모서리 */
export const ZONES = SW_CORNERS.map(z => ({
  id: z.id,
  lat: z.lat + CELL / 2,
  lon: z.lon + CELL / 2,
  swLat: z.lat,
  swLon: z.lon
}));
