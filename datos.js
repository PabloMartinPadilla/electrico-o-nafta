/* Valores investigados el 27/12/2026 */
const AUTOS = {
 "ev": [
  {
   "id": "xiaoma",
   "nombre": "Bestune Xiaoma",
   "precio": 11990,
   "ciudad": 10.1,
   "ruta": 12.7,
   "garantia": "",
   "cubierta": 75,
   "hibrido": false,
   "kwh": 13.9,
   "garantiaBat": "5 años o 120.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "dec": [
    [
     170,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "lumin",
   "nombre": "Changan Lumin",
   "precio": 11990,
   "ciudad": 9.8,
   "ruta": 12.3,
   "garantia": "",
   "cubierta": 75,
   "hibrido": false,
   "kwh": 17.65,
   "garantiaBat": "8 años o 120.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cp"
    ],
    "p": 8.5,
    "b": 104,
    "u": "https://www.autoblog.com.uy/2026/04/lanzamiento-changan-lumin.html",
    "f": "2026-04-08"
   },
   "dec": [
    [
     205,
     "CLTC"
    ],
    [
     190,
     "NEDC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "pony",
   "nombre": "BAW Pony EV",
   "precio": 11990,
   "ciudad": 9.5,
   "ruta": 12.5,
   "garantia": "",
   "cubierta": 75,
   "hibrido": false,
   "kwh": 13.7,
   "garantiaBat": "5 años sin límite de km",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "Citycar",
   "cm": "est"
  },
  {
   "id": "macaron",
   "nombre": "Wuling Macaron Youth",
   "precio": 12490,
   "ciudad": 10.0,
   "ruta": 12.5,
   "garantia": "",
   "cubierta": 75,
   "hibrido": false,
   "kwh": 17.3,
   "garantiaBat": "3 años o 100.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "cam",
     "sens"
    ],
    "p": 8,
    "b": 123,
    "u": "https://www.autoblog.com.uy/2026/04/lanzamiento-wuling-macaron.html",
    "f": "2026-04-07"
   },
   "dec": [
    [
     215,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "jmev2",
   "nombre": "JMC JMEV 2",
   "precio": 12990,
   "ciudad": 9.4,
   "ruta": 11.8,
   "garantia": "",
   "cubierta": 75,
   "hibrido": false,
   "kwh": 15.86,
   "garantiaBat": "8 años o 120.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "cam",
     "sens",
     "alea"
    ],
    "p": 9,
    "b": 105,
    "u": "https://www.autoblog.com.uy/2026/06/lanzamiento-jmc-jmev-2.html",
    "f": "2026-06-09"
   },
   "dec": [
    [
     200,
     "CLTC"
    ],
    [
     177,
     "NEDC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "bawe7",
   "nombre": "BAW E7",
   "precio": 12990,
   "ciudad": 10.5,
   "ruta": 13.2,
   "garantia": "",
   "cubierta": 75,
   "hibrido": false,
   "kwh": 18.72,
   "garantiaBat": "5 años sin límite de km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "dec": [
    [
     220,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "mcrown",
   "nombre": "MCrown Mini EV4",
   "precio": 13490,
   "ciudad": 9.8,
   "ruta": 12.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 16.2,
   "garantiaBat": "",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam"
    ],
    "p": 8,
    "b": 123,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-mcrown-mini-ev4.html",
    "f": "2026-11-04"
   },
   "dec": [
    [
     205,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "wulingmini",
   "nombre": "Wuling Mini EV",
   "precio": 13990,
   "ciudad": 10.7,
   "ruta": 13.4,
   "garantia": "",
   "cubierta": 75,
   "hibrido": false,
   "kwh": 26.0,
   "garantiaBat": "3 años o 100.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam"
    ],
    "p": 8,
    "b": 123,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-wuling-mini-ev.html",
    "f": "2026-05-14"
   },
   "dec": [
    [
     301,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "bawe7pro",
   "nombre": "BAW E7 Pro",
   "precio": 14490,
   "ciudad": 10.6,
   "ruta": 13.3,
   "garantia": "",
   "cubierta": 75,
   "hibrido": false,
   "kwh": 22.29,
   "garantiaBat": "5 años sin límite de km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "cam",
     "sens",
     "alea"
    ],
    "p": 10.25,
    "b": null,
    "u": "https://www.autoblog.com.uy/2026/07/lanzamiento-baw-e7-pro.html",
    "f": "2026-07-06"
   },
   "dec": [
    [
     260,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "kaiyi28",
   "nombre": "Kaiyi e-Qute 04 28 kWh",
   "precio": 15900,
   "ciudad": 11.5,
   "ruta": 14.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 28.08,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp"
    ],
    "p": 10.25,
    "b": 237,
    "u": "https://www.autoblog.com.uy/2026/06/lanzamiento-kaiyi-e-qute-04.html",
    "f": "2026-06-12"
   },
   "dec": [
    [
     301,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "kaiyi39",
   "nombre": "Kaiyi e-Qute 04 40 kWh",
   "precio": 16900,
   "ciudad": 12.3,
   "ruta": 15.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 39.82,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp"
    ],
    "p": 10.25,
    "b": 237,
    "u": "https://www.autoblog.com.uy/2026/06/lanzamiento-kaiyi-e-qute-04.html",
    "f": "2026-06-12"
   },
   "dec": [
    [
     401,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "jmev3",
   "nombre": "JMC JMEV 3 Easy",
   "precio": 16990,
   "ciudad": 11.7,
   "ruta": 14.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 30.24,
   "garantiaBat": "8 años o 120.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 250,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-jmev-3-easy-plus.html",
    "f": "2026-12-21"
   },
   "dec": [
    [
     320,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "seagull",
   "nombre": "BYD Seagull GLi",
   "precio": 18990,
   "ciudad": 10.7,
   "ruta": 13.4,
   "kwh": 30.08,
   "garantia": "3 años o 150.000 km",
   "garantiaBat": "8 años o 150.000 km",
   "seg": "Citycar",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 230,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-byd-seagull-my2025.html",
    "f": "2025-06-30"
   },
   "dec": [
    [
     300,
     ""
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "jmev3p",
   "nombre": "JMC JMEV 3 Easy Plus",
   "precio": 18990,
   "ciudad": 11.7,
   "ruta": 14.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 30.24,
   "garantiaBat": "8 años o 120.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Citycar",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 250,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-jmev-3-easy-plus.html",
    "f": "2026-12-21"
   },
   "dec": [
    [
     320,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "seagullgsi",
   "nombre": "BYD Seagull GSi",
   "precio": 20990,
   "ciudad": 10.7,
   "ruta": 13.4,
   "kwh": 38.0,
   "garantia": "3 años o 150.000 km",
   "garantiaBat": "8 años o 150.000 km",
   "seg": "Citycar",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 230,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-byd-seagull-my2025.html",
    "f": "2025-06-30"
   },
   "dec": [
    [
     380,
     ""
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "surf",
   "nombre": "BYD Seagull Surf",
   "precio": 22990,
   "ciudad": 12.3,
   "ruta": 14.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 43.2,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "seg": "Citycar",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 308,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-byd-seagull-surf.html",
    "f": "2025-09-25"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/byd-dolphin-surf---euro-ncap-2025-results---5-stars/s/a8b9bc0b-32e1-4c4e-8bf2-37ea5e70eb34",
    "t": "Allá se llama Dolphin Surf."
   },
   "dec": [
    [
     380,
     "NEDC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "nammi330",
   "nombre": "Dongfeng Nammi 330",
   "precio": 18990,
   "ciudad": 11,
   "ruta": 16,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 31.4,
   "garantiaBat": "10 años sin límite de km",
   "aviso": "Consumo tomado de otra versión.",
   "seg": "Hatchback",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "sens"
    ],
    "p": 12.8,
    "b": 309,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-dongfeng-nammi-330-314-kwh.html",
    "f": "2026-05-18"
   },
   "dec": [
    [
     330,
     "CLTC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "binguo",
   "nombre": "Wuling Binguo",
   "precio": 18990,
   "ciudad": 11.4,
   "ruta": 14.4,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 37.9,
   "garantiaBat": "3 años o 100.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca. Es para cuatro pasajeros.",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp"
    ],
    "p": 12.8,
    "b": 395,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-wuling-binguo-ev.html",
    "f": "2026-05-29"
   },
   "dec": [
    [
     410,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "ex2pro",
   "nombre": "Geely EX2 Pro",
   "precio": 20790,
   "ciudad": 10.3,
   "ruta": 14.1,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 39.4,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp"
    ],
    "p": 14.6,
    "b": 375,
    "u": "https://www.autoblog.com.uy/2026/01/lanzamiento-geely-ex2.html",
    "f": "2026-01-12"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/geely/e2/1246/",
    "t": "Allá se llama E2."
   },
   "dec": [
    [
     395,
     "NEDC"
    ],
    [
     325,
     "WLTP"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "nammi330eu",
   "nombre": "Dongfeng Nammi 330 EU",
   "precio": 20990,
   "ciudad": 11,
   "ruta": 16,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 31.4,
   "garantiaBat": "",
   "aviso": "Consumo tomado de otra versión.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens"
    ],
    "p": 12.8,
    "b": 309,
    "u": "https://www.autoblog.com.uy/2026/02/lanzamiento-dongfeng-nammi-my2026.html",
    "f": "2026-02-05"
   },
   "dec": [
    [
     330,
     "CLTC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "qq",
   "nombre": "Chery QQ EV Comfort",
   "precio": 20990,
   "ciudad": 13.3,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 42.7,
   "garantiaBat": "8 años o 200.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp"
    ],
    "p": 12.8,
    "b": 375,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-chery-qq-ev.html",
    "f": "2026-11-23"
   },
   "dec": [
    [
     400,
     "NEDC"
    ],
    [
     310,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "mg4urban",
   "nombre": "MG4 EV Urban Comfort",
   "precio": 21490,
   "ciudad": 12.7,
   "ruta": 16.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 42.8,
   "garantiaBat": "8 años o 160.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Hatchback",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.8,
    "b": 382,
    "u": "https://www.autoblog.com.uy/5027/04/lanzamiento-mg4-ev-urban.html",
    "f": "2026-08-27"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/mg/mg4+ev+urban/1156/"
   },
   "dec": [
    [
     325,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "aionut44",
   "nombre": "GAC Aion UT",
   "precio": 21990,
   "ciudad": 13.1,
   "ruta": 15.4,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 44.12,
   "garantiaBat": "",
   "aviso": "Consumo medido en otra versión.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 14.6,
    "b": 340,
    "u": "https://www.autoblog.com.uy/2025/12/lanzamiento-gac-aion-ut.html",
    "f": "2025-12-08"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/aion/ut/1236/"
   },
   "dec": [
    [
     400,
     "NEDC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "ytterby",
   "nombre": "JAC Ytterby",
   "precio": 22490,
   "ciudad": 12.4,
   "ruta": 17.2,
   "garantia": "6 años o 150.000 km",
   "seg": "Hatchback",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 41,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 15.6,
    "b": 250,
    "u": "https://www.autoblog.com.uy/2026/03/lanzamiento-jac-ytterby-european.html",
    "f": "2026-03-26"
   },
   "dec": [
    [
     320,
     "NEDC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "ex2",
   "nombre": "Geely EX2 Max",
   "precio": 22990,
   "ciudad": 10.3,
   "ruta": 14.1,
   "kwh": 39.4,
   "garantia": "5 años o 150.000 km",
   "garantiaBat": "8 años o 150.000 km",
   "seg": "Hatchback",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 14.6,
    "b": 375,
    "u": "https://www.autoblog.com.uy/2026/01/lanzamiento-geely-ex2.html",
    "f": "2026-01-12"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/geely/e2/1246/",
    "t": "Allá se llama E2."
   },
   "dec": [
    [
     395,
     "NEDC"
    ],
    [
     325,
     "WLTP"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "nammi",
   "nombre": "Dongfeng Nammi 430 EU",
   "precio": 22990,
   "ciudad": 11.0,
   "ruta": 16.0,
   "garantia": "7 años o 300.000 km",
   "seg": "Hatchback",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 42.3,
   "garantiaBat": "10 años sin límite de km",
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "c360",
     "sens",
     "alea"
    ],
    "p": 12.8,
    "b": 309,
    "u": "https://www.autoblog.com.uy/2026/02/lanzamiento-dongfeng-nammi-my2026.html",
    "f": "2026-02-05"
   },
   "dec": [
    [
     430,
     "CLTC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "binguos",
   "nombre": "Wuling Binguo S",
   "precio": 22990,
   "ciudad": 12.1,
   "ruta": 15.2,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 41.9,
   "garantiaBat": "3 años o 100.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Hatchback",
   "dec": [
    [
     430,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "qql",
   "nombre": "Chery QQ EV Luxury",
   "precio": 23990,
   "ciudad": 13.3,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 42.7,
   "garantiaBat": "8 años o 200.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 15.6,
    "b": 375,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-chery-qq-ev.html",
    "f": "2026-11-23"
   },
   "dec": [
    [
     400,
     "NEDC"
    ],
    [
     310,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "mg4urband",
   "nombre": "MG4 EV Urban Deluxe",
   "precio": 23990,
   "ciudad": 12.7,
   "ruta": 16.0,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 42.8,
   "garantiaBat": "8 años o 160.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Hatchback",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.8,
    "b": 382,
    "u": "https://www.autoblog.com.uy/5027/04/lanzamiento-mg4-ev-urban.html",
    "f": "2026-08-27"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/mg/mg4+ev+urban/1156/"
   },
   "dec": [
    [
     325,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "arcfoxt1",
   "nombre": "Arcfox T1 Full",
   "precio": 23990,
   "ciudad": 13.0,
   "ruta": 16.3,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 42.3,
   "garantiaBat": "8 años o 200.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp"
    ],
    "p": 15.6,
    "b": 459,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-arcfox-t1.html",
    "f": "2026-05-26"
   },
   "dec": [
    [
     375,
     "NEDC"
    ],
    [
     315,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "mg4std",
   "nombre": "MG4 Standard",
   "precio": 24900,
   "ciudad": 14.1,
   "ruta": 17.7,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 51.0,
   "garantiaBat": "8 años o 160.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.25,
    "b": 363,
    "u": "https://www.autoblog.com.uy/2024/10/lanzamiento-mg4-standard-2wd-51-kwh.html",
    "f": "2024-10-31"
   },
   "nc": {
    "o": "E",
    "a": 2022,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/press-media/final-year-release-with-14-cars-reflects-2022-as-new-protocol-upgrades-are-just-around-the-corner/"
   },
   "dec": [
    [
     350,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "aionut",
   "nombre": "GAC Aion UT Max",
   "precio": 24990,
   "ciudad": 13.1,
   "ruta": 15.4,
   "garantia": "5 años o 150.000 km",
   "seg": "Hatchback",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 60,
   "garantiaBat": "8 años o 160.000 km",
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 340,
    "u": "https://www.autoblog.com.uy/2025/12/lanzamiento-gac-aion-ut.html",
    "f": "2025-12-08"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/aion/ut/1236/"
   },
   "dec": [
    [
     512,
     "NEDC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "e2",
   "nombre": "BYD New E2 X GS",
   "precio": 25990,
   "ciudad": 11.8,
   "ruta": 13.3,
   "garantia": "3 años o 150.000 km",
   "seg": "Hatchback",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 45.12,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.8,
    "b": "250 a 345",
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-byd-new-e2-x-gs-facelift.html",
    "f": "2026-05-19"
   },
   "dec": [
    [
     397,
     "NEDC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "mg4",
   "nombre": "MG4 Deluxe AWD",
   "precio": 32900,
   "ciudad": 16.7,
   "ruta": 19.3,
   "garantia": "6 años o 120.000 km",
   "seg": "Hatchback",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 64,
   "garantiaBat": "8 años o 160.000 km",
   "aviso": "Es la versión de dos motores, que gasta más. Podría subir por el IMESI desde el 1/1/2027.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.25,
    "b": 363,
    "u": "https://www.autoblog.com.uy/2023/10/lanzamiento-mg4.html",
    "f": "2023-10-31"
   },
   "nc": {
    "o": "E",
    "a": 2022,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/press-media/final-year-release-with-14-cars-reflects-2022-as-new-protocol-upgrades-are-just-around-the-corner/"
   },
   "cm": "este"
  },
  {
   "id": "aiones",
   "nombre": "GAC Aion ES",
   "precio": 26990,
   "ciudad": 13.0,
   "ruta": 15.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 55.2,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "Sedán",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "sens",
     "alea"
    ],
    "p": 8,
    "b": 450,
    "u": "https://www.autoblog.com.uy/2024/11/lanzamiento-gac-aion-es.html",
    "f": "2024-11-13"
   },
   "dec": [
    [
     442,
     "NEDC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "model3",
   "nombre": "Tesla Model 3 Premium Long Range RWD",
   "precio": 44240,
   "ciudad": 11.5,
   "ruta": 13.2,
   "garantia": "4 años o 80.000 km",
   "seg": "Sedán",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 85,
   "garantiaBat": "8 años o 192.000 km",
   "aviso": "Precio estimado por Tesla para entregas desde el 1/1/2027. Antes era USD 38.240.",
   "eq": {
    "a": 9,
    "s": [
     "esc",
     "acc",
     "techo",
     "alea"
    ],
    "p": 16,
    "b": 594,
    "u": "https://www.autoblog.com.uy/2026/10/lanzamiento-tesla-model-3-my2027.html",
    "f": "2026-10-19"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/tesla/model+3/1110/"
   },
   "dec": [
    [
     750,
     "WLTP"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "sparkeuv",
   "nombre": "Chevrolet Spark EUV Activ",
   "precio": 21990,
   "ciudad": 12.7,
   "ruta": 15.9,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV chico",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 41.9,
   "garantiaBat": "8 años o 160.000 km",
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 355,
    "u": "https://www.autoblog.com.uy/2025/05/lanzamiento-chevrolet-spark-euv.html",
    "f": "2025-05-17"
   },
   "dec": [
    [
     360,
     "NEDC"
    ],
    [
     298,
     "WLTP"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "nevoq05",
   "nombre": "Nevo Q05 Comfort",
   "precio": 22990,
   "ciudad": 12.6,
   "ruta": 14.8,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 40.3,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo medido en otra versión.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 14.6,
    "b": 540,
    "u": "https://www.autoblog.com.uy/5027/08/lanzamiento-changan-nevo-q05.html",
    "f": "2026-09-18"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/changan+nevo/q05/1261/"
   },
   "dec": [
    [
     360,
     "NEDC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "yuanpro",
   "nombre": "BYD Yuan Pro GS",
   "precio": 25990,
   "ciudad": 12.7,
   "ruta": 16.8,
   "kwh": 45.12,
   "garantia": "3 años o 150.000 km",
   "garantiaBat": "8 años o 150.000 km",
   "seg": "SUV chico",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "Hay fuentes que dan hasta USD 27.990.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.8,
    "b": 265,
    "u": "https://www.autoblog.com.uy/2024/08/lanzamiento-byd-yuan-pro.html",
    "f": "2024-08-07"
   },
   "dec": [
    [
     380,
     "NEDC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "vigoe2",
   "nombre": "Dongfeng Vigo E2",
   "precio": 25990,
   "ciudad": 11.8,
   "ruta": 14.5,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 44.94,
   "garantiaBat": "8 años o 200.000 km",
   "aviso": "Consumo medido en otra versión.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.8,
    "b": 500,
    "u": "https://www.autoblog.com.uy/2026/08/lanzamiento-dongfeng-vigo-my2026.html",
    "f": "2026-08-03"
   },
   "dec": [
    [
     401,
     "CLTC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "omoda4",
   "nombre": "Omoda 4 EV Comfort",
   "precio": 25990,
   "ciudad": 13.9,
   "ruta": 17.5,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 67.0,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 480,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-omoda-4-ev.html",
    "f": "2026-12-02"
   },
   "dec": [
    [
     550,
     "NEDC"
    ],
    [
     465,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "nevoq05l",
   "nombre": "Nevo Q05 Luxury",
   "precio": 26990,
   "ciudad": 12.6,
   "ruta": 14.8,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 51.9,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 14.6,
    "b": 540,
    "u": "https://www.autoblog.com.uy/5027/08/lanzamiento-changan-nevo-q05.html",
    "f": "2026-09-18"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/changan+nevo/q05/1261/"
   },
   "dec": [
    [
     460,
     "NEDC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "yuanprox",
   "nombre": "BYD Yuan Pro X",
   "precio": 27990,
   "ciudad": 12.7,
   "ruta": 16.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 64.87,
   "garantiaBat": "",
   "aviso": "Consumo tomado de otra versión.",
   "seg": "SUV chico",
   "cm": "otra"
  },
  {
   "id": "vigo",
   "nombre": "Dongfeng Vigo E2+",
   "precio": 28990,
   "ciudad": 11.8,
   "ruta": 14.5,
   "garantia": "7 años o 300.000 km",
   "seg": "SUV chico",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 51.87,
   "garantiaBat": "10 años sin límite de km",
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 12.8,
    "b": 500,
    "u": "https://www.autoblog.com.uy/2026/08/lanzamiento-dongfeng-vigo-my2026.html",
    "f": "2026-08-03"
   },
   "dec": [
    [
     471,
     "CLTC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "yuanpromax",
   "nombre": "BYD Yuan Pro Max",
   "precio": 29990,
   "ciudad": 12.7,
   "ruta": 16.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 64.87,
   "garantiaBat": "",
   "aviso": "Consumo tomado de otra versión.",
   "seg": "SUV chico",
   "cm": "otra"
  },
  {
   "id": "fiat600e",
   "nombre": "Fiat 600e",
   "precio": 32990,
   "ciudad": 13.0,
   "ruta": 16.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 54.0,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 360,
    "u": "https://www.autoblog.com.uy/2026/01/lanzamiento-fiat-600e.html",
    "f": "2026-01-26"
   },
   "dec": [
    [
     462,
     "NEDC"
    ],
    [
     420,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "avenger_ev",
   "nombre": "Jeep Avenger Summit eléctrico",
   "precio": 37990,
   "ciudad": 13.0,
   "ruta": 16.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 54.0,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.1,
    "b": 355,
    "u": "https://www.autoblog.com.uy/2025/05/lanzamiento-jeep-avenger.html",
    "f": "2025-05-19"
   },
   "nc": {
    "o": "E",
    "a": 2024,
    "e": [
     3
    ],
    "n": null,
    "u": "https://www.euroncap.com/press-media/stellar-safety-ratings-but-not-for-stellantis/"
   },
   "dec": [
    [
     400,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "ora5m",
   "nombre": "GWM ORA 5 Middle",
   "precio": 24990,
   "ciudad": 14.1,
   "ruta": 17.2,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 58.3,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 14.6,
    "b": 362,
    "u": "https://www.autoblog.com.uy/2026/07/lanzamiento-gwm-ora-5.html",
    "f": "2026-07-07"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/gwm/ora+5/1245/"
   },
   "dec": [
    [
     520,
     "NEDC"
    ],
    [
     435,
     "WLTP"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "joy03",
   "nombre": "Bestune Joy 03 Premium",
   "precio": 25900,
   "ciudad": 14.0,
   "ruta": 17.5,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 48.35,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo medido en otra versión.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 415,
    "u": "https://www.autoblog.com.uy/2025/12/lanzamiento-bestune-joy-03.html",
    "f": "2025-12-26"
   },
   "dec": [
    [
     445,
     "CLTC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "omodae5",
   "nombre": "Omoda E5 Comfort",
   "precio": 25990,
   "ciudad": 14.1,
   "ruta": 17.7,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 51.0,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.3,
    "b": 370,
    "u": "https://www.autoblog.com.uy/2026/06/lanzamiento-omoda-e5-restyling.html",
    "f": "2026-06-03"
   },
   "nc": {
    "o": "E",
    "a": 2022,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/press-media/final-year-release-with-14-cars-reflects-2022-as-new-protocol-upgrades-are-just-around-the-corner/",
    "t": "Es el resultado del Omoda 5."
   },
   "dec": [
    [
     422,
     "NEDC"
    ],
    [
     350,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "nat",
   "nombre": "Bestune NAT Luxury",
   "precio": 25990,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 55.0,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "aeb",
     "acc",
     "cam",
     "sens",
     "alea"
    ],
    "p": 10.0,
    "b": 336,
    "u": "https://www.autoblog.com.uy/2022/11/lanzamiento-bestune-nat.html",
    "f": "2022-11-30"
   },
   "dec": [
    [
     419,
     "NEDC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "ora5",
   "nombre": "GWM ORA 5 High",
   "precio": 26990,
   "ciudad": 14.1,
   "ruta": 17.2,
   "garantia": "6 años o 150.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 58.3,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 362,
    "u": "https://www.autoblog.com.uy/2026/07/lanzamiento-gwm-ora-5.html",
    "f": "2026-07-07"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/gwm/ora+5/1245/"
   },
   "dec": [
    [
     520,
     "NEDC"
    ],
    [
     435,
     "WLTP"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "mgs5c",
   "nombre": "MG S5 EV Comfort",
   "precio": 26990,
   "ciudad": 14.4,
   "ruta": 16.6,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 49.0,
   "garantiaBat": "7 años o 150.000 km",
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.8,
    "b": 453,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
    "f": "2026-05-25"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/the-safety-of-all-road-users-remains-euro-ncap-s-driving-force/s/d2d64aaf-282a-4a88-91e1-0c95ce6574c0"
   },
   "dec": [
    [
     340,
     "WLTP"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "joy03e",
   "nombre": "Bestune Joy 03 Exclusive",
   "precio": 27900,
   "ciudad": 14.0,
   "ruta": 17.5,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 61.47,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 415,
    "u": "https://www.autoblog.com.uy/2025/12/lanzamiento-bestune-joy-03.html",
    "f": "2025-12-26"
   },
   "dec": [
    [
     565,
     "CLTC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "ewind",
   "nombre": "JMC JMEV Ewind Comfort",
   "precio": 27990,
   "ciudad": 14.3,
   "ruta": 18.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 70.38,
   "garantiaBat": "",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 14.6,
    "b": 450,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-jmev-e-wind.html",
    "f": "2026-11-23"
   },
   "dec": [
    [
     610,
     "CLTC"
    ],
    [
     520,
     "NEDC"
    ],
    [
     460,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "ex5urban",
   "nombre": "Geely EX5 Urban",
   "precio": 27990,
   "ciudad": 13.1,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 49.52,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo medido en otra versión.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 15.4,
    "b": 461,
    "u": "https://www.autoblog.com.uy/2026/09/lanzamiento-geely-ex5-urban.html",
    "f": "2026-09-14"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/geely-ex5---euro-ncap-2025-results---5-stars/s/ead1ab42-703a-4121-b161-540753eaee96"
   },
   "dec": [
    [
     410,
     "NEDC"
    ],
    [
     345,
     "WLTP"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "jolionev",
   "nombre": "GWM Haval Jolion Max EV Middle",
   "precio": 27990,
   "ciudad": 13.8,
   "ruta": 17.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 58.3,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 14.6,
    "b": 490,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-gwm-haval-jolion-max-ev.html",
    "f": "2026-12-11"
   },
   "dec": [
    [
     485,
     "NEDC"
    ],
    [
     410,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "jaecoo5",
   "nombre": "Jaecoo 5 EV Comfort",
   "precio": 27990,
   "ciudad": 13.4,
   "ruta": 16.9,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 58.9,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.3,
    "b": 480,
    "u": "https://www.autoblog.com.uy/5027/07/lanzamiento-jaecoo-5-ev-comfort.html",
    "f": "2026-08-05"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/jaecoo/5/1279/"
   },
   "dec": [
    [
     461,
     "NEDC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "friday",
   "nombre": "Forthing Friday EV",
   "precio": 27990,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 65.8,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "sens",
     "techo",
     "alea"
    ],
    "p": 10.25,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-forthing-t5-friday.html",
    "f": "2025-06-26",
    "v": "La nota es de la versión de 2025."
   },
   "cm": "est"
  },
  {
   "id": "aionvplus",
   "nombre": "GAC Aion V Plus",
   "precio": 28990,
   "ciudad": 13.6,
   "ruta": 15.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 64.5,
   "garantiaBat": "",
   "aviso": "Consumo medido en otra versión.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 427,
    "u": "https://www.autoblog.com.uy/2026/06/lanzamiento-gac-aion-v-plus.html",
    "f": "2026-06-16"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/aion/v/1169/"
   },
   "dec": [
    [
     505,
     "NEDC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "v23",
   "nombre": "iCAUR V23 2WD",
   "precio": 28990,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 59.93,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 15.4,
    "b": 234,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-icaur-v23.html",
    "f": "2026-11-25"
   },
   "dec": [
    [
     401,
     "CLTC"
    ],
    [
     360,
     "NEDC"
    ],
    [
     295,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "mgs5",
   "nombre": "MG S5 EV Luxury Standard Range",
   "precio": 29990,
   "ciudad": 14.4,
   "ruta": 16.6,
   "garantia": "6 años o 120.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 49,
   "garantiaBat": "7 años o 150.000 km",
   "aviso": "",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.8,
    "b": 453,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
    "f": "2026-05-25"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/the-safety-of-all-road-users-remains-euro-ncap-s-driving-force/s/d2d64aaf-282a-4a88-91e1-0c95ce6574c0"
   },
   "dec": [
    [
     340,
     "WLTP"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "jolionevh",
   "nombre": "GWM Haval Jolion Max EV High",
   "precio": 29990,
   "ciudad": 13.8,
   "ruta": 17.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 58.3,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 490,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-gwm-haval-jolion-max-ev.html",
    "f": "2026-12-11"
   },
   "dec": [
    [
     485,
     "NEDC"
    ],
    [
     410,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "b10",
   "nombre": "Leapmotor B10 Life",
   "precio": 29990,
   "ciudad": 14.9,
   "ruta": 16.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 56.2,
   "garantiaBat": "5 años o 100.000 km",
   "aviso": "Consumo medido en otra versión.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 430,
    "u": "https://www.autoblog.com.uy/2026/04/lanzamiento-leapmotor-b10-life-562-kwh.html",
    "f": "2026-04-14"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/leapmotor/b10/1217/"
   },
   "dec": [
    [
     442,
     "NEDC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "ewindl",
   "nombre": "JMC JMEV Ewind Luxury",
   "precio": 30990,
   "ciudad": 14.3,
   "ruta": 18.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 70.38,
   "garantiaBat": "",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 450,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-jmev-e-wind.html",
    "f": "2026-11-23"
   },
   "dec": [
    [
     610,
     "CLTC"
    ],
    [
     520,
     "NEDC"
    ],
    [
     460,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "omodae5l",
   "nombre": "Omoda E5 Luxury",
   "precio": 30990,
   "ciudad": 14.1,
   "ruta": 17.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 59.0,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 15.6,
    "b": 370,
    "u": "https://www.autoblog.com.uy/2026/06/lanzamiento-omoda-e5-restyling.html",
    "f": "2026-06-03"
   },
   "nc": {
    "o": "E",
    "a": 2022,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/press-media/final-year-release-with-14-cars-reflects-2022-as-new-protocol-upgrades-are-just-around-the-corner/",
    "t": "Es el resultado del Omoda 5."
   },
   "dec": [
    [
     505,
     "NEDC"
    ],
    [
     450,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "ex5",
   "nombre": "Geely EX5 Pro",
   "precio": 31990,
   "ciudad": 13.1,
   "ruta": 16.8,
   "kwh": 60.22,
   "garantia": "5 años o 150.000 km",
   "garantiaBat": "8 años o 150.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "Podría subir entre USD 1.200 y 1.800 por el IMESI a eléctricos desde el 1/1/2027.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 15.4,
    "b": 461,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-geely-ex5.html",
    "f": "2025-06-02"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/geely-ex5---euro-ncap-2025-results---5-stars/s/ead1ab42-703a-4121-b161-540753eaee96"
   },
   "dec": [
    [
     495,
     "NEDC"
    ],
    [
     430,
     "WLTP"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "yuanplus",
   "nombre": "BYD Yuan Plus EV480 Luxury",
   "precio": 31990,
   "ciudad": 13.1,
   "ruta": 14.6,
   "garantia": "3 años o 150.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 60.48,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 12.8,
    "b": 440,
    "u": "https://www.autoblog.com.uy/2025/03/lanzamiento-byd-yuan-plus-my2025.html",
    "f": "2025-03-26"
   },
   "nc": {
    "o": "E",
    "a": 2022,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/byd/atto+3/0992/",
    "t": "Allá se llama Atto 3."
   },
   "dec": [
    [
     480,
     "NEDC"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "aionvmax",
   "nombre": "GAC Aion V Max",
   "precio": 31990,
   "ciudad": 13.6,
   "ruta": 15.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 76.23,
   "garantiaBat": "",
   "aviso": "Consumo medido en otra versión.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 427,
    "u": "https://www.autoblog.com.uy/2025/08/lanzamiento-gac-aion-v.html",
    "f": "2025-08-13"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/aion/v/1169/"
   },
   "dec": [
    [
     602,
     "NEDC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "captivaev",
   "nombre": "Chevrolet Captiva EV Premier",
   "precio": 31990,
   "ciudad": 13.5,
   "ruta": 17.1,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 60.0,
   "garantiaBat": "8 años o 160.000 km",
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 15.6,
    "b": 532,
    "u": "https://www.autoblog.com.uy/2025/10/lanzamiento-chevrolet-captiva-ev.html",
    "f": "2025-10-10"
   },
   "dec": [
    [
     415,
     "NEDC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "mgs5lr",
   "nombre": "MG S5 EV Luxury Long Range",
   "precio": 33990,
   "ciudad": 14.4,
   "ruta": 16.6,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 62.2,
   "garantiaBat": "7 años o 150.000 km",
   "aviso": "Consumo medido en otra versión.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.8,
    "b": 453,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
    "f": "2026-05-25"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/the-safety-of-all-road-users-remains-euro-ncap-s-driving-force/s/d2d64aaf-282a-4a88-91e1-0c95ce6574c0"
   },
   "dec": [
    [
     430,
     "WLTP"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "b10d",
   "nombre": "Leapmotor B10 Design",
   "precio": 33990,
   "ciudad": 14.9,
   "ruta": 16.5,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 67.1,
   "garantiaBat": "5 años o 100.000 km",
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 430,
    "u": "https://www.autoblog.com.uy/2026/01/lanzamiento-leapmotor-b10.html",
    "f": "2026-01-02"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/leapmotor/b10/1217/"
   },
   "dec": [
    [
     516,
     "NEDC"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "lynk02",
   "nombre": "Lynk & Co 02 Pro",
   "precio": 33990,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 66.0,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 15.4,
    "b": 410,
    "u": "https://www.autoblog.com.uy/2026/02/lanzamiento-lynk-co-02-pro-ev-66-kwh.html",
    "f": "2026-02-03"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/lynk-&-co/02/1166/"
   },
   "dec": [
    [
     515,
     "NEDC"
    ],
    [
     435,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "ex5max",
   "nombre": "Geely EX5 Max",
   "precio": 35990,
   "ciudad": 13.1,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 60.22,
   "garantiaBat": "8 años o 150.000 km",
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 15.4,
    "b": 461,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-geely-ex5.html",
    "f": "2025-06-02"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/geely-ex5---euro-ncap-2025-results---5-stars/s/ead1ab42-703a-4121-b161-540753eaee96"
   },
   "dec": [
    [
     490,
     "NEDC"
    ],
    [
     425,
     "WLTP"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "c10",
   "nombre": "Leapmotor C10",
   "precio": 35990,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 69.9,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "techo",
     "alea"
    ],
    "p": 14.6,
    "b": 435,
    "u": "https://www.autoblog.com.uy/2025/04/lanzamiento-leapmotor-c10.html",
    "f": "2025-04-15"
   },
   "nc": {
    "o": "E",
    "a": 2024,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/en/results/leapmotor/c10/53757"
   },
   "dec": [
    [
     530,
     "CLTC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "evitara",
   "nombre": "Suzuki e Vitara",
   "precio": 35990,
   "ciudad": 13.8,
   "ruta": 17.4,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 61,
   "garantiaBat": "",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 310,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-e-vitara.html",
    "f": "2026-12-03"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     4
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/suzuki/e+vitara/1160/"
   },
   "dec": [
    [
     475,
     "NEDC"
    ],
    [
     426,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "sealionblue",
   "nombre": "BYD Sealion Blue EV",
   "precio": 36490,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 71.8,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 9,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 15.6,
    "b": 520,
    "u": "https://www.autoblog.com.uy/2026/09/lanzamiento-byd-sealion-blue.html",
    "f": "2026-09-22"
   },
   "dec": [
    [
     440,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "elexio",
   "nombre": "Hyundai Elexio Limited",
   "precio": 36990,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 62.0,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 9,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 27.0,
    "b": 506,
    "u": "https://www.autoblog.com.uy/5027/06/lanzamiento-hyundai-elexio.html",
    "f": "2026-10-16"
   },
   "dec": [
    [
     450,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "ev3light",
   "nombre": "Kia EV3 Light",
   "precio": 39990,
   "ciudad": 12.5,
   "ruta": 16.4,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 58.3,
   "garantiaBat": "",
   "aviso": "Consumo tomado de otra versión.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.3,
    "b": 460,
    "u": "https://www.autoblog.com.uy/2025/10/lanzamiento-kia-ev3.html",
    "f": "2025-10-13"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     4
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/kia-ev3---euro-ncap-2025-results---standard-equipment-4-stars-and-with-safety-pack-5-stars/s/92ae3909-87a5-4ca2-a394-0f4c90188f50",
    "t": "Con un paquete opcional de seguridad saca 5."
   },
   "dec": [
    [
     436,
     "WLTP"
    ]
   ],
   "cm": "otra"
  },
  {
   "id": "songev",
   "nombre": "BYD Song Plus EV GS",
   "precio": 41990,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 71.8,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 12.8,
    "b": 552,
    "u": "https://www.autoblog.com.uy/2025/07/lanzamiento-byd-song-plus-ev.html",
    "f": "2025-07-02"
   },
   "nc": {
    "o": "E",
    "a": 2023,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/en/results/byd/seal-u/50187",
    "t": "Allá se llama Seal U."
   },
   "dec": [
    [
     505,
     "NEDC"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "ev3",
   "nombre": "Kia EV3 Light+ Long Range",
   "precio": 45990,
   "ciudad": 12.5,
   "ruta": 16.4,
   "garantia": "5 años o 100.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 81.4,
   "garantiaBat": "8 años o 160.000 km",
   "aviso": "Podría subir por el IMESI a eléctricos desde el 1/1/2027.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.3,
    "b": 460,
    "u": "https://www.autoblog.com.uy/2025/10/lanzamiento-kia-ev3.html",
    "f": "2025-10-13"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     4
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/kia-ev3---euro-ncap-2025-results---standard-equipment-4-stars-and-with-safety-pack-5-stars/s/92ae3909-87a5-4ca2-a394-0f4c90188f50",
    "t": "Con un paquete opcional de seguridad saca 5."
   },
   "dec": [
    [
     605,
     "WLTP"
    ]
   ],
   "cm": "este"
  },
  {
   "id": "sealion7",
   "nombre": "BYD Sealion 7 AWD",
   "precio": 46990,
   "ciudad": 14.2,
   "ruta": 16.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 82.5,
   "garantiaBat": "",
   "aviso": "Consumo estimado por el tamaño del auto.",
   "seg": "SUV",
   "eq": {
    "a": 9,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 15.6,
    "b": 500,
    "u": "https://www.autoblog.com.uy/2025/02/lanzamiento-byd-sealion-7.html",
    "f": "2025-02-24"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/byd/sealion+7/1117/"
   },
   "dec": [
    [
     456,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "bz4x",
   "nombre": "Toyota bZ4X",
   "precio": 49990,
   "ciudad": 13.5,
   "ruta": 16.9,
   "garantia": "",
   "cubierta": 135,
   "hibrido": false,
   "kwh": 73.1,
   "garantiaBat": "",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "SUV",
   "eq": {
    "a": 8,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 14.0,
    "b": 452,
    "u": "https://www.autoblog.com.uy/2026/04/lanzamiento-toyota-bz4x.html",
    "f": "2026-04-24"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     5
    ],
    "n": null,
    "u": "https://news.euroncap.com/find-a-car/toyota-bz4x---euro-ncap-2025-results---5-stars/s/20c03f60-1d43-4836-972d-62e1ceb2f187"
   },
   "dec": [
    [
     525,
     "WLTP"
    ]
   ],
   "cm": "est"
  },
  {
   "id": "riddara55",
   "nombre": "Riddara RD6 Eco 55 (pickup)",
   "precio": 29990,
   "ciudad": 19.4,
   "ruta": 24.4,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "kwh": 55.0,
   "garantiaBat": "",
   "aviso": "Consumo estimado con la autonomía que publica la marca.",
   "seg": "Pickup",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": null,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-riddara-rd6-eco-55.html",
    "f": "2026-12-02"
   },
   "dec": [
    [
     298,
     "NEDC"
    ]
   ],
   "cm": "est"
  }
 ],
 "na": [
  {
   "id": "alto",
   "nombre": "Suzuki Alto 1.0 GL M/T",
   "precio": 13990,
   "ciudad": 5.6,
   "ruta": 4.1,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "Citycar",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "sens",
     "cp"
    ],
    "p": 7,
    "b": 214,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-suzuki-alto-my2026.html",
    "f": "2025-09-03"
   }
  },
  {
   "id": "mobi",
   "nombre": "Fiat Mobi Like 1.0 M/T",
   "precio": 14390,
   "ciudad": 5.8,
   "ruta": 5.3,
   "garantia": "3 años o 100.000 km",
   "seg": "Citycar",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cp"
    ],
    "p": 9,
    "b": 247,
    "u": "https://www.autoblog.com.uy/2024/06/lanzamiento-fiat-mobi-like-my2025.html",
    "f": "2024-06-10"
   },
   "nc": {
    "o": "L",
    "a": 2017,
    "e": [
     1,
     2
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/fiat-mobi-2-airbags"
   }
  },
  {
   "id": "kwid_evo",
   "nombre": "Renault Kwid Evolution 1.0 SCe M/T",
   "precio": 14500,
   "ciudad": 7.4,
   "ruta": 4.6,
   "garantia": "3 años o 100.000 km",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en el Kwid Intense 1.0 de 2017.",
   "seg": "Citycar",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "sens",
     "cp"
    ],
    "p": 9,
    "b": 290,
    "u": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
    "f": "2026-09-24"
   },
   "nc": {
    "o": "L",
    "a": 2017,
    "e": [
     3,
     3
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-kwid-4-airbags"
   }
  },
  {
   "id": "kwid_techno",
   "nombre": "Renault Kwid Techno 1.0 SCe M/T",
   "precio": 15200,
   "ciudad": 7.4,
   "ruta": 4.6,
   "garantia": "3 años o 100.000 km",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en el Kwid Intense 1.0 de 2017.",
   "seg": "Citycar",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp"
    ],
    "p": 8,
    "b": 290,
    "u": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
    "f": "2026-09-24"
   },
   "nc": {
    "o": "L",
    "a": 2017,
    "e": [
     3,
     3
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-kwid-4-airbags"
   }
  },
  {
   "id": "kwid_bitono",
   "nombre": "Renault Kwid Bitono 1.0 SCe M/T",
   "precio": 15600,
   "ciudad": 7.4,
   "ruta": 4.6,
   "garantia": "3 años o 100.000 km",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en el Kwid Intense 1.0 de 2017.",
   "seg": "Citycar",
   "nc": {
    "o": "L",
    "a": 2017,
    "e": [
     3,
     3
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-kwid-4-airbags"
   }
  },
  {
   "id": "kwid",
   "nombre": "Renault Kwid Outsider",
   "precio": 15900,
   "ciudad": 7.4,
   "ruta": 4.6,
   "garantia": "3 años o 100.000 km",
   "seg": "Citycar",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "Tiene caja manual y viene menos equipado que los eléctricos de su tamaño.",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 290,
    "u": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
    "f": "2026-09-24"
   },
   "nc": {
    "o": "L",
    "a": 2017,
    "e": [
     3,
     3
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-kwid-4-airbags"
   }
  },
  {
   "id": "celerio",
   "nombre": "Suzuki Celerio 1.0 GL M/T",
   "precio": 15990,
   "ciudad": 5.6,
   "ruta": 4.1,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "seg": "Citycar",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 313,
    "u": "https://www.autoblog.com.uy/2025/08/lanzamiento-suzuki-celerio-my2026.html",
    "f": "2025-08-18"
   }
  },
  {
   "id": "mobitrek",
   "nombre": "Fiat Mobi Trekking 1.0 M/T",
   "precio": 16390,
   "ciudad": 6.1,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Citycar",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 247,
    "u": "https://www.autoblog.com.uy/2023/02/lanzamiento-fiat-mobi-trekking-my2023.html",
    "f": "2023-02-28"
   },
   "nc": {
    "o": "L",
    "a": 2017,
    "e": [
     1,
     2
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/fiat-mobi-2-airbags"
   }
  },
  {
   "id": "celerio_amt",
   "nombre": "Suzuki Celerio 1.0 GL AMT",
   "precio": 17290,
   "ciudad": 5.7,
   "ruta": 4.2,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "seg": "Citycar",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 313,
    "u": "https://www.autoblog.com.uy/2025/08/lanzamiento-suzuki-celerio-my2026.html",
    "f": "2025-08-18"
   }
  },
  {
   "id": "c3live",
   "nombre": "Citroën C3 Live 1.0 M/T",
   "precio": 15990,
   "ciudad": 6.4,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 2,
    "s": [
     "esc"
    ],
    "p": null,
    "b": 315,
    "u": "https://www.autoblog.com.uy/2024/03/lanzamiento-citroen-c3-10-mt.html",
    "f": "2024-03-20"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/citroen-c3-2-airbags-2023"
   }
  },
  {
   "id": "swift",
   "nombre": "Suzuki Swift Hybrid 1.2 GL M/T",
   "precio": 16990,
   "ciudad": 4.6,
   "ruta": 4.0,
   "garantia": "3 años o 100.000 km",
   "seg": "Hatchback",
   "cubierta": 75,
   "hibrido": true,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp"
    ],
    "p": 7,
    "b": 265,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-swift-hybrid-gl-india.html",
    "f": "2026-12-04"
   },
   "nc": {
    "o": "E",
    "a": 2024,
    "e": [
     3
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/suzuki/swift/1036/"
   }
  },
  {
   "id": "hb20c",
   "nombre": "Hyundai HB20 1.0 Comfort M/T",
   "precio": 16990,
   "ciudad": 6.4,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc"
    ],
    "p": null,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
    "f": "2023-05-17"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags"
   }
  },
  {
   "id": "polotrack",
   "nombre": "Volkswagen Polo Track 1.0 MPI M/T",
   "precio": 16990,
   "ciudad": 6.1,
   "ruta": 4.9,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cp"
    ],
    "p": 10,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2025/04/lanzamiento-volkswagen-polo-track-10-mpi.html",
    "f": "2025-04-23"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     3
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-polo-polo-track-4-airbags"
   }
  },
  {
   "id": "sandero_life",
   "nombre": "Renault Sandero Life 1.0 M/T",
   "precio": 17490,
   "ciudad": 6.7,
   "ruta": 4.9,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km. Consumo medido por Autoblog en el Sandero Zen 1.0 (ciudad aproximado).",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [],
    "p": null,
    "b": 320,
    "u": "https://www.autoblog.com.uy/2021/12/lanzamiento-renault-sandero-my2022.html",
    "f": "2021-12-14"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024"
   }
  },
  {
   "id": "c3feel",
   "nombre": "Citroën C3 Feel 1.0 M/T",
   "precio": 17990,
   "ciudad": 6.4,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 315,
    "u": "https://www.autoblog.com.uy/2024/03/lanzamiento-citroen-c3-10-mt.html",
    "f": "2024-03-20"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/citroen-c3-2-airbags-2023"
   }
  },
  {
   "id": "argoend",
   "nombre": "Fiat Argo Endurance 1.3 M/T",
   "precio": 17990,
   "ciudad": 6.6,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "sens",
     "cp"
    ],
    "p": 7,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-fiat-argo-endurance.html",
    "f": "2025-06-16"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/fiat-argo-cronos-2-airbags-2021"
   }
  },
  {
   "id": "p208act",
   "nombre": "Peugeot 208 Active 1.0 M/T",
   "precio": 17990,
   "ciudad": 6.2,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cp"
    ],
    "p": 10.25,
    "b": 311,
    "u": "https://www.autoblog.com.uy/2024/08/lanzamiento-peugeot-208-my2025-restyling.html",
    "f": "2024-08-05"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     2
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/peugeot-208-4-airbags"
   }
  },
  {
   "id": "sandero",
   "nombre": "Renault Sandero Zen 1.0 M/T",
   "precio": 17990,
   "ciudad": 6.7,
   "ruta": 4.9,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km. Consumo medido por Autoblog en el Sandero Zen 1.0 (ciudad aproximado).",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "sens",
     "cp"
    ],
    "p": null,
    "b": 320,
    "u": "https://www.autoblog.com.uy/2021/12/lanzamiento-renault-sandero-my2022.html",
    "f": "2021-12-14"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024"
   }
  },
  {
   "id": "onixlt",
   "nombre": "Chevrolet Onix LT 1.0 M/T",
   "precio": 18990,
   "ciudad": 6.3,
   "ruta": 5.2,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cp"
    ],
    "p": 8,
    "b": 303,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
    "f": "2025-09-29"
   },
   "nc": {
    "o": "L",
    "a": 2019,
    "e": [
     5,
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-hatchback-6-airbags"
   }
  },
  {
   "id": "stepway",
   "nombre": "Renault Stepway Zen 1.0 M/T",
   "precio": 18990,
   "ciudad": 6.7,
   "ruta": 4.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km. Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "sens",
     "cp"
    ],
    "p": null,
    "b": 320,
    "u": "https://www.autoblog.com.uy/2023/06/lanzamiento-renault-stepway-zen-10.html",
    "f": "2023-06-22"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024"
   }
  },
  {
   "id": "swift_cvt",
   "nombre": "Suzuki Swift Hybrid 1.2 GL CVT",
   "precio": 18990,
   "ciudad": 4.6,
   "ruta": 4.0,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp"
    ],
    "p": 7,
    "b": 265,
    "u": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-swift-hybrid-gl-india.html",
    "f": "2026-12-04"
   },
   "nc": {
    "o": "E",
    "a": 2024,
    "e": [
     3
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/suzuki/swift/1036/"
   }
  },
  {
   "id": "hb20p",
   "nombre": "Hyundai HB20 1.0 Premium M/T",
   "precio": 19990,
   "ciudad": 6.4,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
    "f": "2023-05-17"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags"
   }
  },
  {
   "id": "p208sty",
   "nombre": "Peugeot 208 Style 1.0 M/T",
   "precio": 19990,
   "ciudad": 6.2,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.25,
    "b": 311,
    "u": "https://www.autoblog.com.uy/2024/08/lanzamiento-peugeot-208-my2025-restyling.html",
    "f": "2024-08-05"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     2
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/peugeot-208-4-airbags"
   }
  },
  {
   "id": "c3",
   "nombre": "Citroën C3 1.6 automático",
   "precio": 20990,
   "ciudad": 6.7,
   "ruta": 5.4,
   "garantia": "3 años o 100.000 km",
   "seg": "Hatchback",
   "cubierta": 75,
   "hibrido": false,
   "aviso": "",
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/citroen-c3-2-airbags-2023"
   }
  },
  {
   "id": "argotrekmt",
   "nombre": "Fiat Argo Trekking 1.3 M/T",
   "precio": 20990,
   "ciudad": 6.6,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2023/02/lanzamiento-fiat-argo-my2023-facelift.html",
    "f": "2023-02-27"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/fiat-argo-cronos-2-airbags-2021"
   }
  },
  {
   "id": "swift_glx",
   "nombre": "Suzuki Swift Hybrid 1.2 GLX M/T",
   "precio": 20990,
   "ciudad": 4.6,
   "ruta": 4.0,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo medido por Autoblog en el GLX M/T 2025.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 265,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-suzuki-swift-hybrid-my2027.html",
    "f": "2026-11-18"
   },
   "nc": {
    "o": "E",
    "a": 2024,
    "e": [
     3
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/suzuki/swift/1036/"
   }
  },
  {
   "id": "stepway16",
   "nombre": "Renault Stepway Zen 1.6 M/T",
   "precio": 21990,
   "ciudad": 7.3,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km. Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024"
   }
  },
  {
   "id": "argo",
   "nombre": "Fiat Argo Trekking 1.3 CVT",
   "precio": 22490,
   "ciudad": 6.6,
   "ruta": 5.9,
   "garantia": "3 años o 100.000 km",
   "seg": "Hatchback",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2024/08/lanzamiento-fiat-argo-trekking-13-cvt.html",
    "f": "2024-08-22"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/fiat-argo-cronos-2-airbags-2021"
   }
  },
  {
   "id": "onixltz",
   "nombre": "Chevrolet Onix LTZ 1.0 Turbo M/T",
   "precio": 22490,
   "ciudad": 6.2,
   "ruta": 4.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 11.0,
    "b": 303,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
    "f": "2025-09-29"
   },
   "nc": {
    "o": "L",
    "a": 2019,
    "e": [
     5,
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-hatchback-6-airbags"
   }
  },
  {
   "id": "hb20",
   "nombre": "Hyundai HB20 1.6 Premium M/T",
   "precio": 22900,
   "ciudad": 6.9,
   "ruta": 5.3,
   "garantia": "5 años sin límite de km",
   "seg": "Hatchback",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
    "f": "2023-05-17"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags"
   }
  },
  {
   "id": "c3you",
   "nombre": "Citroën C3 You! 1.0 Turbo CVT",
   "precio": 22990,
   "ciudad": 7.4,
   "ruta": 6.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 315,
    "u": "https://www.autoblog.com.uy/2025/02/lanzamiento-citroen-c3-you-10-turbo-200.html",
    "f": "2025-02-03"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/citroen-c3-2-airbags-2023"
   }
  },
  {
   "id": "swift_glx_cvt",
   "nombre": "Suzuki Swift Hybrid 1.2 GLX CVT",
   "precio": 22990,
   "ciudad": 4.6,
   "ruta": 4.0,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 265,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-suzuki-swift-hybrid-my2027.html",
    "f": "2026-11-18"
   },
   "nc": {
    "o": "E",
    "a": 2024,
    "e": [
     3
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/suzuki/swift/1036/"
   }
  },
  {
   "id": "p208",
   "nombre": "Peugeot 208 T200 MHEV Allure 1.0 CVT",
   "precio": 23490,
   "ciudad": 6.5,
   "ruta": 6.1,
   "garantia": "3 años o 100.000 km",
   "seg": "Hatchback",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.25,
    "b": 311,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-peugeot-208-t200-mhev.html",
    "f": "2026-11-05"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     2
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/peugeot-208-4-airbags"
   }
  },
  {
   "id": "mg3",
   "nombre": "MG3 Hybrid+ 1.5 E-AT",
   "precio": 23990,
   "ciudad": 4.3,
   "ruta": 4.9,
   "garantia": "6 años o 120.000 km",
   "seg": "Hatchback",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.25,
    "b": 293,
    "u": "https://www.autoblog.com.uy/2026/01/lanzamiento-mg3-hybrid.html",
    "f": "2026-02-02"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     4
    ],
    "n": null,
    "u": "https://www.euroncap.com/press-media/mg-3-receives-four-stars-but-suffers-rare-and-serious-seat-failure-in-euro-ncap-crash-test/",
    "t": "En la prueba falló la traba del asiento del conductor. MG se comprometió a rediseñarla."
   }
  },
  {
   "id": "clio_zen",
   "nombre": "Renault Clio V Zen 1.0 TCe M/T",
   "precio": 24490,
   "ciudad": 6.9,
   "ruta": 5.3,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km. Consumo medido por Autoblog en el Intens; son los mejores registros de la prueba, no promedios.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 391,
    "u": "https://www.autoblog.com.uy/2023/02/lanzamiento-renault-clio-v.html",
    "f": "2023-02-03"
   }
  },
  {
   "id": "polo",
   "nombre": "Volkswagen Polo Comfortline",
   "precio": 24490,
   "ciudad": 6.5,
   "ruta": 5.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "sens",
     "cp",
     "alea"
    ],
    "p": 6.5,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-polo-restyling.html",
    "f": "2023-08-17"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     3
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-polo-polo-track-4-airbags"
   }
  },
  {
   "id": "onix",
   "nombre": "Chevrolet Onix Premier AT",
   "precio": 24790,
   "ciudad": 6.4,
   "ruta": 4.8,
   "garantia": "3 años o 100.000 km",
   "seg": "Hatchback",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Su consumo en ciudad va de 9,4 a 15,6 km por litro según quién lo midió. Usamos el que gasta menos.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 11.0,
    "b": 303,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
    "f": "2025-09-29"
   },
   "nc": {
    "o": "L",
    "a": 2019,
    "e": [
     5,
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-hatchback-6-airbags"
   }
  },
  {
   "id": "onixrs",
   "nombre": "Chevrolet Onix RS 1.0 Turbo A/T",
   "precio": 24990,
   "ciudad": 6.4,
   "ruta": 4.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 11.0,
    "b": 303,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
    "f": "2025-09-29"
   },
   "nc": {
    "o": "L",
    "a": 2019,
    "e": [
     5,
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-hatchback-6-airbags"
   }
  },
  {
   "id": "hb20at",
   "nombre": "Hyundai HB20 1.6 Premium A/T",
   "precio": 24990,
   "ciudad": 7.4,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
    "f": "2023-05-17"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags"
   }
  },
  {
   "id": "k3cross",
   "nombre": "Kia K3 Cross LX 1.4 M/T",
   "precio": 24990,
   "ciudad": 6.7,
   "ruta": 5.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la GT-Line automática.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "cam",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 14,
    "u": "https://www.autoblog.com.uy/2025/11/lanzamiento-kia-k3-sedan-y-cross-lx-14.html",
    "f": "2025-11-12"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross"
   }
  },
  {
   "id": "stepway16cvt",
   "nombre": "Renault Stepway Intens 1.6 CVT",
   "precio": 24990,
   "ciudad": 7.5,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km. Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024"
   }
  },
  {
   "id": "p208gt",
   "nombre": "Peugeot 208 GT T200 MHEV 1.0 CVT",
   "precio": 25490,
   "ciudad": 6.5,
   "ruta": 6.1,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.25,
    "b": 311,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-peugeot-208-t200-mhev.html",
    "f": "2026-11-05"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     2
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/peugeot-208-4-airbags"
   }
  },
  {
   "id": "yaris",
   "nombre": "Toyota Yaris Hatch 1.5 XLS CVT",
   "precio": 25990,
   "ciudad": 6.7,
   "ruta": 5.9,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio es de febrero de 2026. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "cam",
     "cp",
     "alea"
    ],
    "p": 6.8,
    "b": 310,
    "u": "https://www.autoblog.com.uy/2026/02/lanzamiento-toyota-yaris-hatch-my2026.html",
    "f": "2026-02-04"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     2
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/toyota-yaris-sedan-hatchback-6-airbags"
   }
  },
  {
   "id": "clio",
   "nombre": "Renault Clio V Intens 1.0 TCe M/T",
   "precio": 26990,
   "ciudad": 6.9,
   "ruta": 5.3,
   "garantia": "3 años o 100.000 km",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km. Consumo medido por Autoblog en el Intens; son los mejores registros de la prueba, no promedios.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 391,
    "u": "https://www.autoblog.com.uy/2023/02/lanzamiento-renault-clio-v.html",
    "f": "2023-02-03"
   }
  },
  {
   "id": "polo_high",
   "nombre": "Volkswagen Polo Highline A/T",
   "precio": 26990,
   "ciudad": 6.8,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de la medición de Brasil.",
   "seg": "Hatchback",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 300,
    "u": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-polo-restyling.html",
    "f": "2023-08-17"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     3
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-polo-polo-track-4-airbags"
   }
  },
  {
   "id": "k3crossat",
   "nombre": "Kia K3 Cross EX 1.4 A/T",
   "precio": 27990,
   "ciudad": 6.7,
   "ruta": 5.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la GT-Line automática.",
   "seg": "Hatchback",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 14,
    "u": "https://www.autoblog.com.uy/2024/03/lanzamiento-kia-k3-sedan-y-k3-cross.html",
    "f": "2024-03-21"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross"
   }
  },
  {
   "id": "yaris_s",
   "nombre": "Toyota Yaris Hatch 1.5 S CVT",
   "precio": 27990,
   "ciudad": 6.7,
   "ruta": 5.9,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio es de febrero de 2026. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "Hatchback",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "cam",
     "cp",
     "techo",
     "alea"
    ],
    "p": 6.8,
    "b": 310,
    "u": "https://www.autoblog.com.uy/2026/02/lanzamiento-toyota-yaris-hatch-my2026.html",
    "f": "2026-02-04"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     2
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/toyota-yaris-sedan-hatchback-6-airbags"
   }
  },
  {
   "id": "soluto",
   "nombre": "Kia Soluto LX Plus 1.4 M/T",
   "precio": 17990,
   "ciudad": 7.3,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la versión manual de 2019.",
   "seg": "Sedán",
   "eq": {
    "a": 2,
    "s": [
     "cam",
     "sens",
     "cp"
    ],
    "p": 7,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2026/06/lanzamiento-kia-soluto-my2026.html",
    "f": "2026-06-10"
   }
  },
  {
   "id": "hb20s",
   "nombre": "Hyundai HB20S 1.0 Comfort M/T",
   "precio": 18990,
   "ciudad": 6.3,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc"
    ],
    "p": null,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
    "f": "2023-05-17"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags"
   }
  },
  {
   "id": "dzire",
   "nombre": "Suzuki Dzire Hybrid 1.2 GLX M/T",
   "precio": 18990,
   "ciudad": 4.6,
   "ruta": 4.0,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 378,
    "u": "https://www.autoblog.com.uy/2025/05/lanzamiento-suzuki-dzire-hybrid.html",
    "f": "2025-05-07"
   }
  },
  {
   "id": "logan",
   "nombre": "Renault Logan Zen 1.0 M/T",
   "precio": 19290,
   "ciudad": 6.7,
   "ruta": 4.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km. Consumo estimado a partir de un auto parecido.",
   "seg": "Sedán",
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024"
   }
  },
  {
   "id": "onixplt",
   "nombre": "Chevrolet Onix Plus LT 1.0 M/T",
   "precio": 19990,
   "ciudad": 6.1,
   "ruta": 5.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cp"
    ],
    "p": 8,
    "b": 500,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
    "f": "2025-09-29"
   },
   "nc": {
    "o": "L",
    "a": 2019,
    "e": [
     5,
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-plus-6-airbags"
   }
  },
  {
   "id": "solutoat",
   "nombre": "Kia Soluto LX Plus 1.4 A/T",
   "precio": 19990,
   "ciudad": 7.3,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la versión manual de 2019.",
   "seg": "Sedán",
   "eq": {
    "a": 2,
    "s": [
     "cam",
     "sens",
     "cp"
    ],
    "p": 7,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2026/06/lanzamiento-kia-soluto-my2026.html",
    "f": "2026-06-10"
   }
  },
  {
   "id": "hb20sp",
   "nombre": "Hyundai HB20S 1.0 Premium M/T",
   "precio": 20990,
   "ciudad": 6.3,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
    "f": "2023-05-17"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags"
   }
  },
  {
   "id": "dzire_cvt",
   "nombre": "Suzuki Dzire Hybrid 1.2 GLX CVT",
   "precio": 20990,
   "ciudad": 4.6,
   "ruta": 4.0,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 378,
    "u": "https://www.autoblog.com.uy/2025/05/lanzamiento-suzuki-dzire-hybrid.html",
    "f": "2025-05-07"
   }
  },
  {
   "id": "onixpltz",
   "nombre": "Chevrolet Onix Plus LTZ 1.0 Turbo M/T",
   "precio": 23490,
   "ciudad": 6.4,
   "ruta": 5.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 11.0,
    "b": 500,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
    "f": "2025-09-29"
   },
   "nc": {
    "o": "L",
    "a": 2019,
    "e": [
     5,
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-plus-6-airbags"
   }
  },
  {
   "id": "hb20s16",
   "nombre": "Hyundai HB20S 1.6 Premium M/T",
   "precio": 23990,
   "ciudad": 6.9,
   "ruta": 5.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
    "f": "2023-05-17"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags"
   }
  },
  {
   "id": "k3",
   "nombre": "Kia K3 Sedán LX 1.4 M/T",
   "precio": 23990,
   "ciudad": 6.8,
   "ruta": 5.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la GT-Line automática.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "cam",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 544,
    "u": "https://www.autoblog.com.uy/2025/11/lanzamiento-kia-k3-sedan-y-cross-lx-14.html",
    "f": "2025-11-12"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross"
   }
  },
  {
   "id": "versadrive",
   "nombre": "Nissan Versa Drive Sense 1.6 M/T",
   "precio": 23990,
   "ciudad": 7.4,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "sens",
     "cp"
    ],
    "p": 7,
    "b": 424,
    "u": "https://www.autoblog.com.uy/2026/07/lanzamiento-nissan-versa-drive.html",
    "f": "2026-07-27"
   }
  },
  {
   "id": "virtus",
   "nombre": "Volkswagen Virtus Trendline 170 TSI 1.0 A/T",
   "precio": 25690,
   "ciudad": 6.9,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "sens",
     "cp",
     "alea"
    ],
    "p": 6.5,
    "b": 521,
    "u": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-virtus-restyling.html",
    "f": "2023-08-17"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-virtus-6-airbags"
   }
  },
  {
   "id": "onixpp",
   "nombre": "Chevrolet Onix Plus Premier 1.0 Turbo A/T",
   "precio": 25990,
   "ciudad": 6.9,
   "ruta": 5.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 11.0,
    "b": 500,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
    "f": "2025-09-29"
   },
   "nc": {
    "o": "L",
    "a": 2019,
    "e": [
     5,
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-plus-6-airbags"
   }
  },
  {
   "id": "versasense",
   "nombre": "Nissan Versa Sense 1.6 M/T",
   "precio": 25990,
   "ciudad": 7.4,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "cp"
    ],
    "p": 9,
    "b": 466,
    "u": "https://www.autoblog.com.uy/2026/07/lanzamiento-nissan-versa-restyling.html",
    "f": "2026-07-27"
   }
  },
  {
   "id": "versa",
   "nombre": "Nissan Versa 1.6 Sense CVT",
   "precio": 26990,
   "ciudad": 7.4,
   "ruta": 5.7,
   "garantia": "3 años o 100.000 km",
   "seg": "Sedán",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "cp"
    ],
    "p": 9,
    "b": 466,
    "u": "https://www.autoblog.com.uy/2026/07/lanzamiento-nissan-versa-restyling.html",
    "f": "2026-07-27"
   }
  },
  {
   "id": "k3at",
   "nombre": "Kia K3 Sedán EX 1.4 A/T",
   "precio": 26990,
   "ciudad": 6.8,
   "ruta": 5.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la GT-Line automática.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 544,
    "u": "https://www.autoblog.com.uy/2024/03/lanzamiento-kia-k3-sedan-y-k3-cross.html",
    "f": "2024-03-21"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross"
   }
  },
  {
   "id": "virtus_comf",
   "nombre": "Volkswagen Virtus Comfortline 170 TSI 1.0 A/T",
   "precio": 27690,
   "ciudad": 6.9,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "sens",
     "cp",
     "alea"
    ],
    "p": 6.5,
    "b": 521,
    "u": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-virtus-restyling.html",
    "f": "2023-08-17"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-virtus-6-airbags"
   }
  },
  {
   "id": "versaadv",
   "nombre": "Nissan Versa Advance 1.6 CVT",
   "precio": 27990,
   "ciudad": 7.4,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "sens",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 482,
    "u": "https://www.autoblog.com.uy/2026/07/lanzamiento-nissan-versa-restyling.html",
    "f": "2026-07-27"
   }
  },
  {
   "id": "virtus_high",
   "nombre": "Volkswagen Virtus Highline 170 TSI 1.0 A/T",
   "precio": 31990,
   "ciudad": 6.9,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Sedán",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 521,
    "u": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-virtus-restyling.html",
    "f": "2023-08-17"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-virtus-6-airbags"
   }
  },
  {
   "id": "corolla",
   "nombre": "Toyota Corolla Hybrid XEI 1.8 e-CVT",
   "precio": 35990,
   "ciudad": 5.2,
   "ruta": 5.4,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo medido por Autoblog en el SE-G 2019, unidad con solo 36 km.",
   "seg": "Sedán",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "cam",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 471,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-toyota-corolla-my2025.html",
    "f": "2025-06-10"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     4
    ],
    "n": 7,
    "u": "https://www.latinncap.com/es/resultado/toyota-corolla-7-airbags-2024"
   }
  },
  {
   "id": "corolla_seg",
   "nombre": "Toyota Corolla Hybrid SEG 1.8 e-CVT",
   "precio": 39990,
   "ciudad": 5.2,
   "ruta": 5.4,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 135,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo medido por Autoblog en el SE-G 2019, unidad con solo 36 km.",
   "seg": "Sedán",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 471,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-toyota-corolla-my2025.html",
    "f": "2025-06-10"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     4
    ],
    "n": 7,
    "u": "https://www.latinncap.com/es/resultado/toyota-corolla-7-airbags-2024"
   }
  },
  {
   "id": "basaltlive",
   "nombre": "Citroën Basalt Live Pack 1.0 M/T",
   "precio": 15990,
   "ciudad": 6.4,
   "ruta": 5.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV chico",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cp"
    ],
    "p": 10,
    "b": 490,
    "u": "https://www.autoblog.com.uy/2025/05/lanzamiento-citroen-basalt.html",
    "f": "2025-05-21"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/citroen-basalt-4-airbags"
   }
  },
  {
   "id": "basaltfeel",
   "nombre": "Citroën Basalt Feel 1.0 M/T",
   "precio": 16990,
   "ciudad": 6.4,
   "ruta": 5.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV chico",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 490,
    "u": "https://www.autoblog.com.uy/2025/05/lanzamiento-citroen-basalt.html",
    "f": "2025-05-21"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/citroen-basalt-4-airbags"
   }
  },
  {
   "id": "gx3gb",
   "nombre": "Geely GX3 Pro GB 1.5 M/T",
   "precio": 16990,
   "ciudad": 8.2,
   "ruta": 6.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en el GX3 manual de 2019, con motor 1.5.",
   "seg": "SUV chico",
   "eq": {
    "a": 2,
    "s": [
     "cam",
     "sens",
     "alea"
    ],
    "p": 8,
    "b": 260,
    "u": "https://www.autoblog.com.uy/2023/09/lanzamiento-geely-gx3-pro-gb-y-gc-15-mt.html",
    "f": "2023-09-26"
   }
  },
  {
   "id": "tiggo2",
   "nombre": "Chery Tiggo 2 Pro 1.5 M/T",
   "precio": 16990,
   "ciudad": 7.9,
   "ruta": 6.2,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "nc": {
    "o": "L",
    "a": 2026,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/chery-chirey-tiggo-2-tiggo-2-pro-tiggo-2-pro-max-4-airbags"
   }
  },
  {
   "id": "gx3gc",
   "nombre": "Geely GX3 Pro GC 1.5 M/T",
   "precio": 17990,
   "ciudad": 8.2,
   "ruta": 6.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en el GX3 manual de 2019, con motor 1.5.",
   "seg": "SUV chico",
   "eq": {
    "a": 2,
    "s": [
     "cam",
     "sens",
     "techo",
     "alea"
    ],
    "p": 8,
    "b": 260,
    "u": "https://www.autoblog.com.uy/2023/09/lanzamiento-geely-gx3-pro-gb-y-gc-15-mt.html",
    "f": "2023-09-26"
   }
  },
  {
   "id": "basalt",
   "nombre": "Citroën Basalt 1.0 Turbo 200 CVT Shine",
   "precio": 20990,
   "ciudad": 7.0,
   "ruta": 6.2,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV chico",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 490,
    "u": "https://www.autoblog.com.uy/2025/05/lanzamiento-citroen-basalt.html",
    "f": "2025-05-21"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/citroen-basalt-4-airbags"
   }
  },
  {
   "id": "gx3gf",
   "nombre": "Geely GX3 Pro GF 1.5 CVT",
   "precio": 20990,
   "ciudad": 8.2,
   "ruta": 6.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en el GX3 manual de 2019, con motor 1.5.",
   "seg": "SUV chico",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "sens",
     "techo",
     "alea"
    ],
    "p": 8,
    "b": 260,
    "u": "https://www.autoblog.com.uy/2023/02/lanzamiento-geely-gx3-pro.html",
    "f": "2023-02-01"
   }
  },
  {
   "id": "tiggo2cvt",
   "nombre": "Chery Tiggo 2 Pro 1.5 CVT",
   "precio": 21990,
   "ciudad": 7.9,
   "ruta": 6.2,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "nc": {
    "o": "L",
    "a": 2026,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/chery-chirey-tiggo-2-tiggo-2-pro-tiggo-2-pro-max-4-airbags"
   }
  },
  {
   "id": "tera_trend",
   "nombre": "Volkswagen Tera Trend 1.0 MPI M/T",
   "precio": 22890,
   "ciudad": 7.0,
   "ruta": 5.4,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "sens",
     "cp"
    ],
    "p": 10.1,
    "b": 350,
    "u": "https://www.autoblog.com.uy/2025/07/lanzamiento-volkswagen-tera.html",
    "f": "2025-07-21"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-tera-6-airbags"
   }
  },
  {
   "id": "fronx",
   "nombre": "Suzuki Fronx Hybrid 1.5 GL M/T",
   "precio": 22990,
   "ciudad": 6.0,
   "ruta": 4.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 304,
    "u": "https://www.autoblog.com.uy/2024/11/lanzamiento-suzuki-fronx-hybrid-gl.html",
    "f": "2024-11-26"
   }
  },
  {
   "id": "pulsemt",
   "nombre": "Fiat Pulse Drive 1.3 M/T",
   "precio": 23990,
   "ciudad": 6.7,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV chico",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 370,
    "u": "https://www.autoblog.com.uy/2026/03/lanzamiento-fiat-pulse-my2026-facelift.html",
    "f": "2026-03-03"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     2
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/fiat-pulse-4-airbags"
   }
  },
  {
   "id": "avenger",
   "nombre": "Jeep Avenger Altitude T200 MHEV 1.0 CVT",
   "precio": 24990,
   "ciudad": 6.9,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 321,
    "u": "https://www.autoblog.com.uy/5027/08/lanzamiento-jeep-avenger-hybrid-mhev.html",
    "f": "2026-08-25"
   },
   "nc": {
    "o": "E",
    "a": 2024,
    "e": [
     3
    ],
    "n": null,
    "u": "https://www.euroncap.com/press-media/stellar-safety-ratings-but-not-for-stellantis/",
    "t": "Probaron el Avenger eléctrico."
   }
  },
  {
   "id": "magnite",
   "nombre": "Nissan Magnite Advance 1.0 Turbo M/T",
   "precio": 24990,
   "ciudad": 6.5,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la Exclusive CVT.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 336,
    "u": "https://www.autoblog.com.uy/2025/07/lanzamiento-nissan-magnite.html",
    "f": "2025-07-16"
   }
  },
  {
   "id": "fronx_at",
   "nombre": "Suzuki Fronx Hybrid 1.5 GL A/T",
   "precio": 24990,
   "ciudad": 6.0,
   "ruta": 4.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": 304,
    "u": "https://www.autoblog.com.uy/2024/11/lanzamiento-suzuki-fronx-hybrid-gl.html",
    "f": "2024-11-26"
   }
  },
  {
   "id": "nivus_mt",
   "nombre": "Volkswagen Nivus Comfortline 170 TSI 1.0 M/T",
   "precio": 25690,
   "ciudad": 7.0,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 415,
    "u": "https://www.autoblog.com.uy/2025/03/lanzamiento-volkswagen-nivus-my2025.html",
    "f": "2025-03-13"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nivus-6-airbags"
   }
  },
  {
   "id": "kardian_evo",
   "nombre": "Renault Kardian Evolution 1.0 TCe 120 EDC",
   "precio": 25800,
   "ciudad": 6.1,
   "ruta": 5.1,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "El precio es de setiembre de 2025. Confirmalo. Consumo medido por Autoblog en la Première Edition (mismo motor y caja).",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp"
    ],
    "p": 10.1,
    "b": 358,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
    "f": "2025-09-01"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/renault-kardian-6-airbags-2025"
   }
  },
  {
   "id": "pulsecvt",
   "nombre": "Fiat Pulse Drive 1.3 CVT",
   "precio": 25990,
   "ciudad": 6.5,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV chico",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 370,
    "u": "https://www.autoblog.com.uy/2026/03/lanzamiento-fiat-pulse-my2026-facelift.html",
    "f": "2026-03-03"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     2
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/fiat-pulse-4-airbags"
   }
  },
  {
   "id": "fronx_glx",
   "nombre": "Suzuki Fronx Hybrid 1.5 GLX M/T",
   "precio": 25990,
   "ciudad": 6.0,
   "ruta": 4.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 304,
    "u": "https://www.autoblog.com.uy/2023/10/lanzamiento-suzuki-fronx-hybrid.html",
    "f": "2023-10-13"
   }
  },
  {
   "id": "magnitecvt",
   "nombre": "Nissan Magnite Advance 1.0 Turbo CVT",
   "precio": 26490,
   "ciudad": 6.5,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la Exclusive CVT.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 336,
    "u": "https://www.autoblog.com.uy/2025/07/lanzamiento-nissan-magnite.html",
    "f": "2025-07-16"
   }
  },
  {
   "id": "tera_comf",
   "nombre": "Volkswagen Tera Comfort 170 TSI 1.0 A/T",
   "precio": 26790,
   "ciudad": 7.2,
   "ruta": 6.1,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en la High.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 350,
    "u": "https://www.autoblog.com.uy/2025/07/lanzamiento-volkswagen-tera.html",
    "f": "2025-07-21"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-tera-6-airbags"
   }
  },
  {
   "id": "sonic",
   "nombre": "Chevrolet Sonic Premier 1.0 Turbo A/T",
   "precio": 26990,
   "ciudad": 7.2,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "bsm",
     "cam",
     "cp",
     "alea"
    ],
    "p": 11.0,
    "b": 392,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-chevrolet-sonic.html",
    "f": "2026-05-08"
   }
  },
  {
   "id": "kardian",
   "nombre": "Renault Kardian Techno 1.0 TCe 120 EDC",
   "precio": 27500,
   "ciudad": 6.1,
   "ruta": 5.1,
   "garantia": "3 años o 100.000 km",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "El precio es de setiembre de 2025. Confirmalo. Consumo medido por Autoblog en la Première Edition (mismo motor y caja).",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 358,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
    "f": "2025-09-01"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/renault-kardian-6-airbags-2025"
   }
  },
  {
   "id": "tracker",
   "nombre": "Chevrolet Tracker LT AT",
   "precio": 27990,
   "ciudad": 8.5,
   "ruta": 5.6,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV chico",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "sens",
     "cp"
    ],
    "p": 8,
    "b": 393,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-tracker-my2026.html",
    "f": "2025-09-08"
   }
  },
  {
   "id": "avengerl",
   "nombre": "Jeep Avenger Longitude T200 MHEV 1.0 CVT",
   "precio": 27990,
   "ciudad": 6.9,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 321,
    "u": "https://www.autoblog.com.uy/5027/08/lanzamiento-jeep-avenger-hybrid-mhev.html",
    "f": "2026-08-25"
   },
   "nc": {
    "o": "E",
    "a": 2024,
    "e": [
     3
    ],
    "n": null,
    "u": "https://www.euroncap.com/press-media/stellar-safety-ratings-but-not-for-stellantis/",
    "t": "Probaron el Avenger eléctrico."
   }
  },
  {
   "id": "fronx_glx_at",
   "nombre": "Suzuki Fronx Hybrid 1.5 GLX A/T",
   "precio": 27990,
   "ciudad": 6.0,
   "ruta": 4.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 304,
    "u": "https://www.autoblog.com.uy/2023/10/lanzamiento-suzuki-fronx-hybrid.html",
    "f": "2023-10-13"
   }
  },
  {
   "id": "tcross_mt",
   "nombre": "Volkswagen T-Cross Trendline 170 TSI 1.0 M/T",
   "precio": 28190,
   "ciudad": 6.8,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 373,
    "u": "https://www.autoblog.com.uy/2024/08/lanzamiento-volkswagen-t-cross-my2025.html",
    "f": "2024-08-15"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-t-cross-6-airbags-2024"
   }
  },
  {
   "id": "tera",
   "nombre": "Volkswagen Tera High 170 TSI 1.0 A/T",
   "precio": 28990,
   "ciudad": 7.2,
   "ruta": 6.1,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV chico",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "El precio es de setiembre de 2025. Confirmalo.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 350,
    "u": "https://www.autoblog.com.uy/2025/07/lanzamiento-volkswagen-tera.html",
    "f": "2025-07-21"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-tera-6-airbags"
   }
  },
  {
   "id": "pulse",
   "nombre": "Fiat Pulse Impetus T200 1.0 CVT",
   "precio": 28990,
   "ciudad": 7.5,
   "ruta": 5.6,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV chico",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "aeb",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 370,
    "u": "https://www.autoblog.com.uy/2026/03/lanzamiento-fiat-pulse-my2026-facelift.html",
    "f": "2026-03-03"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     2
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/fiat-pulse-4-airbags"
   }
  },
  {
   "id": "nivus",
   "nombre": "Volkswagen Nivus Comfortline 200 TSI 1.0 A/T",
   "precio": 28990,
   "ciudad": 7.0,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en el Nivus Highline 200 TSI 2021 (mismo motor).",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 415,
    "u": "https://www.autoblog.com.uy/2025/03/lanzamiento-volkswagen-nivus-my2025.html",
    "f": "2025-03-13"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nivus-6-airbags"
   }
  },
  {
   "id": "tera_outfit",
   "nombre": "Volkswagen Tera Outfit 170 TSI 1.0 A/T",
   "precio": 29990,
   "ciudad": 7.2,
   "ruta": 6.1,
   "garantia": "3 años o 100.000 km",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en la High.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 350,
    "u": "https://www.autoblog.com.uy/2025/07/lanzamiento-volkswagen-tera.html",
    "f": "2025-07-21"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-tera-6-airbags"
   }
  },
  {
   "id": "kardian_iconic",
   "nombre": "Renault Kardian Iconic 1.0 TCe 120 EDC",
   "precio": 30000,
   "ciudad": 6.1,
   "ruta": 5.1,
   "garantia": "3 años o 100.000 km",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "El precio es de setiembre de 2025. Confirmalo. Consumo medido por Autoblog en la Première Edition (mismo motor y caja).",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 358,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
    "f": "2025-09-01"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/renault-kardian-6-airbags-2025"
   }
  },
  {
   "id": "tcross",
   "nombre": "Volkswagen T-Cross Trendline 200 TSI 1.0 A/T",
   "precio": 30490,
   "ciudad": 6.8,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo medido por Autoblog en el T-Cross Highline 200 TSI 2021 (mismo motor).",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 373,
    "u": "https://www.autoblog.com.uy/2024/08/lanzamiento-volkswagen-t-cross-my2025.html",
    "f": "2024-08-15"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-t-cross-6-airbags-2024"
   }
  },
  {
   "id": "trackerltz",
   "nombre": "Chevrolet Tracker LTZ 1.2 Turbo A/T",
   "precio": 31990,
   "ciudad": 8.5,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 11.0,
    "b": 393,
    "u": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-tracker-my2026.html",
    "f": "2025-09-08"
   }
  },
  {
   "id": "nivus_high",
   "nombre": "Volkswagen Nivus Highline 200 TSI 1.0 A/T",
   "precio": 32990,
   "ciudad": 7.0,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en el Nivus Highline 200 TSI 2021 (mismo motor).",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 415,
    "u": "https://www.autoblog.com.uy/2025/03/lanzamiento-volkswagen-nivus-my2025.html",
    "f": "2025-03-13"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-nivus-6-airbags"
   }
  },
  {
   "id": "yariscross_xei",
   "nombre": "Toyota Yaris Cross Hybrid XEI 1.5 e-CVT",
   "precio": 32990,
   "ciudad": 3.2,
   "ruta": 4.2,
   "garantia": "3 años o 100.000 km (extensible a 10 años o 200.000 km)",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo medido por Autoblog en la SEG.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 391,
    "u": "https://www.autoblog.com.uy/2025/12/lanzamiento-toyota-yaris-cross-hybrid.html",
    "f": "2025-12-05"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     2
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/toyota-yaris-cross-6-airbags"
   }
  },
  {
   "id": "tcross_comf",
   "nombre": "Volkswagen T-Cross Comfortline 200 TSI 1.0 A/T",
   "precio": 33290,
   "ciudad": 6.8,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en el T-Cross Highline 200 TSI 2021 (mismo motor).",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.1,
    "b": 373,
    "u": "https://www.autoblog.com.uy/2024/08/lanzamiento-volkswagen-t-cross-my2025.html",
    "f": "2024-08-15"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-t-cross-6-airbags-2024"
   }
  },
  {
   "id": "trackerpre",
   "nombre": "Chevrolet Tracker Premier 1.2 Turbo A/T",
   "precio": 33790,
   "ciudad": 8.5,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "bsm",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 11.0,
    "b": 393,
    "u": "https://www.autoblog.com.uy/2025/11/lanzamiento-chevrolet-tracker-premier.html",
    "f": "2025-11-04"
   }
  },
  {
   "id": "yariscross",
   "nombre": "Toyota Yaris Cross Hybrid SEG 1.5 e-CVT",
   "precio": 35990,
   "ciudad": 3.2,
   "ruta": 4.2,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV chico",
   "cubierta": 135,
   "hibrido": true,
   "aviso": "El precio es de marzo de 2026. Confirmalo.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10,
    "b": 391,
    "u": "https://www.autoblog.com.uy/2025/12/lanzamiento-toyota-yaris-cross-hybrid.html",
    "f": "2025-12-05"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     2
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/toyota-yaris-cross-6-airbags"
   }
  },
  {
   "id": "tcross_high",
   "nombre": "Volkswagen T-Cross Highline 200 TSI 1.0 A/T",
   "precio": 36490,
   "ciudad": 6.8,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en el T-Cross Highline 200 TSI 2021 (mismo motor).",
   "seg": "SUV chico",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "bsm",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.1,
    "b": 373,
    "u": "https://www.autoblog.com.uy/2024/08/lanzamiento-volkswagen-t-cross-my2025.html",
    "f": "2024-08-15"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-t-cross-6-airbags-2024"
   }
  },
  {
   "id": "jolionmt",
   "nombre": "GWM Haval Jolion Elite 1.5T M/T",
   "precio": 19990,
   "ciudad": 8.0,
   "ruta": 6.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la versión 2022.",
   "seg": "SUV",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.25,
    "b": 430,
    "u": "https://www.autoblog.com.uy/2024/10/lanzamiento-haval-jolion-facelift.html",
    "f": "2024-10-21"
   }
  },
  {
   "id": "jolion",
   "nombre": "GWM Haval Jolion Deluxe 1.5T DCT",
   "precio": 21990,
   "ciudad": 8.0,
   "ruta": 6.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido en la versión 2022.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.25,
    "b": 430,
    "u": "https://www.autoblog.com.uy/2024/10/lanzamiento-haval-jolion-facelift.html",
    "f": "2024-10-21"
   }
  },
  {
   "id": "duster",
   "nombre": "Renault Duster Intens Plus 1.6 SCe M/T",
   "precio": 25800,
   "ciudad": 7.3,
   "ruta": 5.6,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo medido por Autoblog en el Duster 2020 1.6 M/T.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp"
    ],
    "p": 8,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2024/03/lanzamiento-renault-duster-my2024.html",
    "f": "2024-03-20"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/renault-duster-2-airbags"
   }
  },
  {
   "id": "duster_cvt",
   "nombre": "Renault Duster Intens Plus 1.6 SCe CVT",
   "precio": 26800,
   "ciudad": 7.5,
   "ruta": 5.7,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo medido por Autoblog en el Duster 2020 1.6 CVT.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp"
    ],
    "p": 8,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2024/03/lanzamiento-renault-duster-my2024.html",
    "f": "2024-03-20"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/renault-duster-2-airbags"
   }
  },
  {
   "id": "fastback",
   "nombre": "Fiat Fastback Audace T200 1.0 CVT",
   "precio": 26990,
   "ciudad": 7.0,
   "ruta": 5.9,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "aeb",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 600,
    "u": "https://www.autoblog.com.uy/2024/02/lanzamiento-fiat-fastback-my2024.html",
    "f": "2024-02-02"
   },
   "nc": {
    "o": "L",
    "a": 2026,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/fiat-fastback-4-airbags"
   }
  },
  {
   "id": "wrvsport",
   "nombre": "Honda WR-V Sport 1.5 CVT",
   "precio": 27900,
   "ciudad": 7.1,
   "ruta": 6.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 458,
    "u": "https://www.autoblog.com.uy/2026/09/lanzamiento-honda-wr-v-sport-15-cvt.html",
    "f": "2026-09-21"
   }
  },
  {
   "id": "p2008",
   "nombre": "Peugeot 2008 T200 MHEV Allure 1.0 CVT",
   "precio": 27990,
   "ciudad": 6.9,
   "ruta": 5.7,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": true,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.3,
    "b": 403,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-peugeot-2008-t200-mhev.html",
    "f": "2026-11-05"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     1
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/peugeot-2008-4-airbags"
   }
  },
  {
   "id": "tiggo4",
   "nombre": "Chery Tiggo 4 CSH Luxury 1.5 híbrido",
   "precio": 27990,
   "ciudad": 4.8,
   "ruta": 6.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo medido por Autotest, de Argentina. En ruta, a 100 km/h.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.25,
    "b": 342,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-chery-tiggo-4-hybrid.html",
    "f": "2025-06-17"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     4
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/mercedes-star-shines-bright-as-euro-ncap-s-final-results-deliver-safer-options-for-every-buyer/s/145a210d-bb9e-4ade-bf34-e205256b285b"
   }
  },
  {
   "id": "fastbackimp",
   "nombre": "Fiat Fastback Impetus T200 1.0 CVT",
   "precio": 28990,
   "ciudad": 7.0,
   "ruta": 5.9,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "aeb",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": 600,
    "u": "https://www.autoblog.com.uy/2024/02/lanzamiento-fiat-fastback-my2024.html",
    "f": "2024-02-02"
   },
   "nc": {
    "o": "L",
    "a": 2026,
    "e": [
     0
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/fiat-fastback-4-airbags"
   }
  },
  {
   "id": "creta",
   "nombre": "Hyundai Creta Safe 1.0 T-GDi A/T",
   "precio": 29990,
   "ciudad": 7.5,
   "ruta": 6.5,
   "garantia": "5 años sin límite de km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 422,
    "u": "https://www.autoblog.com.uy/2025/04/lanzamiento-hyundai-creta-my2025.html",
    "f": "2025-04-02"
   }
  },
  {
   "id": "wrv",
   "nombre": "Honda WR-V EX 1.5 CVT",
   "precio": 29990,
   "ciudad": 7.0,
   "ruta": 6.6,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 458,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-honda-wr-v-ex-15-cvt.html",
    "f": "2026-05-11"
   }
  },
  {
   "id": "cityraygc",
   "nombre": "Geely Cityray GC 1.5T DCT",
   "precio": 29990,
   "ciudad": 7.2,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "cp",
     "alea"
    ],
    "p": 13.2,
    "b": 571,
    "u": "https://www.autoblog.com.uy/2025/03/lanzamiento-geely-cityray.html",
    "f": "2025-03-28"
   }
  },
  {
   "id": "renegade",
   "nombre": "Jeep Renegade Altitude 1.3 T270 A/T",
   "precio": 29990,
   "ciudad": 7.6,
   "ruta": 6.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8.4,
    "b": 385,
    "u": "https://www.autoblog.com.uy/2025/08/lanzamiento-jeep-renegade-altitude-13.html",
    "f": "2025-08-14"
   },
   "nc": {
    "o": "L",
    "a": 2023,
    "e": [
     1
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/jeep-renegade-2-airbags-2023"
   }
  },
  {
   "id": "p2008gt",
   "nombre": "Peugeot 2008 GT T200 MHEV 1.0 CVT",
   "precio": 29990,
   "ciudad": 6.9,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.3,
    "b": 403,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-peugeot-2008-t200-mhev.html",
    "f": "2026-11-05"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     1
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/peugeot-2008-4-airbags"
   }
  },
  {
   "id": "duster_iconic",
   "nombre": "Renault Duster Iconic Plus 1.6 SCe CVT",
   "precio": 30800,
   "ciudad": 7.5,
   "ruta": 5.7,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo medido por Autoblog en el Duster 2020 1.6 CVT.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp"
    ],
    "p": 8,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2024/03/lanzamiento-renault-duster-my2024.html",
    "f": "2024-03-20"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/renault-duster-2-airbags"
   }
  },
  {
   "id": "tiggo4p",
   "nombre": "Chery Tiggo 4 CSH Premium 1.5 híbrido",
   "precio": 30990,
   "ciudad": 4.8,
   "ruta": 6.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Consumo medido por Autotest, de Argentina. En ruta, a 100 km/h.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10.25,
    "b": 342,
    "u": "https://www.autoblog.com.uy/2025/06/lanzamiento-chery-tiggo-4-hybrid.html",
    "f": "2025-06-17"
   },
   "nc": {
    "o": "E",
    "a": 2025,
    "e": [
     4
    ],
    "n": null,
    "u": "https://news.euroncap.com/safercars/mercedes-star-shines-bright-as-euro-ncap-s-final-results-deliver-safer-options-for-every-buyer/s/145a210d-bb9e-4ade-bf34-e205256b285b"
   }
  },
  {
   "id": "duster_t",
   "nombre": "Renault Duster Iconic Plus 1.3 TCe CVT",
   "precio": 31200,
   "ciudad": 7.5,
   "ruta": 5.7,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp"
    ],
    "p": 8,
    "b": 475,
    "u": "https://www.autoblog.com.uy/2024/03/lanzamiento-renault-duster-my2024.html",
    "f": "2024-03-20"
   },
   "nc": {
    "o": "L",
    "a": 2021,
    "e": [
     0
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/renault-duster-2-airbags"
   }
  },
  {
   "id": "wrvexl",
   "nombre": "Honda WR-V EX-L 1.5 CVT",
   "precio": 31900,
   "ciudad": 7.1,
   "ruta": 6.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 458,
    "u": "https://www.autoblog.com.uy/2025/11/lanzamiento-honda-wr-v_01134291704.html",
    "f": "2025-11-27"
   }
  },
  {
   "id": "cityray",
   "nombre": "Geely Cityray GK",
   "precio": 31990,
   "ciudad": 7.2,
   "ruta": 5.7,
   "garantia": "5 años o 150.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 13.2,
    "b": 571,
    "u": "https://www.autoblog.com.uy/2025/03/lanzamiento-geely-cityray.html",
    "f": "2025-03-28"
   }
  },
  {
   "id": "kickssense",
   "nombre": "Nissan Kicks Sense 1.0T EDC",
   "precio": 31990,
   "ciudad": 6.2,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.3,
    "b": "454 a 479",
    "u": "https://www.autoblog.com.uy/2025/11/lanzamiento-nissan-kicks.html",
    "f": "2025-11-13"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/nissan-nuevo-kicks-6-airbags-2025"
   }
  },
  {
   "id": "cretalim",
   "nombre": "Hyundai Creta Limited 1.0 T-GDi A/T",
   "precio": 32990,
   "ciudad": 7.5,
   "ruta": 6.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.25,
    "b": 422,
    "u": "https://www.autoblog.com.uy/2025/04/lanzamiento-hyundai-creta-my2025.html",
    "f": "2025-04-02"
   }
  },
  {
   "id": "kicks",
   "nombre": "Nissan Kicks 1.0T Advance EDC",
   "precio": 33990,
   "ciudad": 6.2,
   "ruta": 5.5,
   "garantia": "3 años o 100.000 km",
   "seg": "SUV",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.3,
    "b": "454 a 479",
    "u": "https://www.autoblog.com.uy/2025/11/lanzamiento-nissan-kicks.html",
    "f": "2025-11-13"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/nissan-nuevo-kicks-6-airbags-2025"
   }
  },
  {
   "id": "cityraygf",
   "nombre": "Geely Cityray GF 1.5T DCT",
   "precio": 33990,
   "ciudad": 7.2,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de un auto parecido.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 13.2,
    "b": 571,
    "u": "https://www.autoblog.com.uy/2025/03/lanzamiento-geely-cityray.html",
    "f": "2025-03-28"
   }
  },
  {
   "id": "hrv",
   "nombre": "Honda HR-V EX-L 1.5 CVT",
   "precio": 34900,
   "ciudad": 6.8,
   "ruta": 6.1,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": 354,
    "u": "https://www.autoblog.com.uy/2025/10/lanzamiento-honda-hr-v-my2026-facelift.html",
    "f": "2025-10-08"
   }
  },
  {
   "id": "compass",
   "nombre": "Jeep Compass Sport 1.3 T270 A/T",
   "precio": 34990,
   "ciudad": 8.4,
   "ruta": 7.0,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8.4,
    "b": 390,
    "u": "https://www.autoblog.com.uy/2025/02/lanzamiento-jeep-compass-my2025.html",
    "f": "2025-02-26"
   }
  },
  {
   "id": "boreal_evo",
   "nombre": "Renault Boreal Evolution 1.3 TCe EDC",
   "precio": 36000,
   "ciudad": 6.2,
   "ruta": 5.3,
   "garantia": "3 años o 100.000 km",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en la Iconic.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 586,
    "u": "https://www.autoblog.com.uy/2026/04/lanzamiento-renault-boreal.html",
    "f": "2026-04-23"
   },
   "nc": {
    "o": "L",
    "a": 2026,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/renault-boreal-6-airbags"
   }
  },
  {
   "id": "kicksexc",
   "nombre": "Nissan Kicks Exclusive 1.0T EDC",
   "precio": 36490,
   "ciudad": 6.2,
   "ruta": 5.5,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 12.3,
    "b": "454 a 479",
    "u": "https://www.autoblog.com.uy/2025/11/lanzamiento-nissan-kicks.html",
    "f": "2025-11-13"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/nissan-nuevo-kicks-6-airbags-2025"
   }
  },
  {
   "id": "corollacross",
   "nombre": "Toyota Corolla Cross Hybrid XEI 1.8 e-CVT",
   "precio": 38990,
   "ciudad": 4.5,
   "ruta": 5.0,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 135,
   "hibrido": true,
   "aviso": "Consumo medido por Autoblog en el SE-G 2021.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "cam",
     "c360",
     "cp",
     "alea"
    ],
    "p": 9,
    "b": 440,
    "u": "https://www.autoblog.com.uy/2025/08/lanzamiento-toyota-corolla-cross-hybrid.html",
    "f": "2025-08-19"
   }
  },
  {
   "id": "kona",
   "nombre": "Hyundai Kona Hybrid Safe 1.6 DCT",
   "precio": 39990,
   "ciudad": 4.0,
   "ruta": 5.2,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 12.3,
    "b": 466,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-hyundai-kona-hybrid-my2027.html",
    "f": "2026-11-30"
   },
   "nc": {
    "o": "E",
    "a": 2023,
    "e": [
     4
    ],
    "n": null,
    "u": "https://news.euroncap.com/images-and-videos/all/hyundai-kona---euro-ncap-2023-results---4-stars/s/8f489793-0cc1-4801-a788-d97aa89a5c1c"
   }
  },
  {
   "id": "boreal",
   "nombre": "Renault Boreal Iconic 1.3 TCe EDC",
   "precio": 41000,
   "ciudad": 6.2,
   "ruta": 5.3,
   "garantia": "3 años o 100.000 km",
   "cubierta": 135,
   "hibrido": false,
   "aviso": "El precio es de mayo de 2026. Confirmalo. Consumo medido por Autoblog en la Iconic.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10,
    "b": 586,
    "u": "https://www.autoblog.com.uy/2026/04/lanzamiento-renault-boreal.html",
    "f": "2026-04-23"
   },
   "nc": {
    "o": "L",
    "a": 2026,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/renault-boreal-6-airbags"
   }
  },
  {
   "id": "taos",
   "nombre": "Volkswagen Taos Comfortline 250 TSI 1.4 A/T",
   "precio": 41390,
   "ciudad": 7.3,
   "ruta": 6.7,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en la Highline.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10,
    "b": 498,
    "u": "https://www.autoblog.com.uy/2026/04/lanzamiento-volkswagen-taos-my2026.html",
    "f": "2026-05-01"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-taos-6-airbags-2025"
   }
  },
  {
   "id": "corollacross_seg",
   "nombre": "Toyota Corolla Cross Hybrid SEG 1.8 e-CVT",
   "precio": 41990,
   "ciudad": 4.5,
   "ruta": 5.0,
   "garantia": "3 años o 100.000 km (extensible a 4 años o 120.000 km)",
   "cubierta": 135,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo medido por Autoblog en el SE-G 2021.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "c360",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 9,
    "b": 440,
    "u": "https://www.autoblog.com.uy/2025/08/lanzamiento-toyota-corolla-cross-hybrid.html",
    "f": "2025-08-19"
   }
  },
  {
   "id": "taos_high",
   "nombre": "Volkswagen Taos Highline 250 TSI 1.4 A/T",
   "precio": 43490,
   "ciudad": 7.3,
   "ruta": 6.7,
   "garantia": "3 años o 100.000 km",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo medido por Autoblog en la Highline.",
   "seg": "SUV",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "techo",
     "alea"
    ],
    "p": 10,
    "b": 498,
    "u": "https://www.autoblog.com.uy/2026/04/lanzamiento-volkswagen-taos-my2026.html",
    "f": "2026-05-01"
   },
   "nc": {
    "o": "L",
    "a": 2025,
    "e": [
     5
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/volkswagen-taos-6-airbags-2025"
   }
  },
  {
   "id": "rav4",
   "nombre": "Toyota RAV4 Hybrid S Plus 2.5 e-CVT 2WD",
   "precio": 58990,
   "ciudad": 5.2,
   "ruta": 5.1,
   "garantia": "",
   "cubierta": 100,
   "hibrido": true,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo medido en la generación anterior.",
   "seg": "SUV",
   "eq": {
    "a": 7,
    "s": [
     "esc",
     "aeb",
     "acc",
     "lka",
     "bsm",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.25,
    "b": 514,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-toyota-rav4-hybrid.html",
    "f": "2026-05-20"
   },
   "nc": {
    "o": "E",
    "a": 2026,
    "e": [
     5
    ],
    "n": null,
    "u": "https://www.euroncap.com/assessments/toyota/rav4/1260/"
   }
  },
  {
   "id": "stradaend",
   "nombre": "Fiat Strada Endurance Cabina Plus 1.3 M/T",
   "precio": 16490,
   "ciudad": 6.5,
   "ruta": 5.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Pickup",
   "eq": {
    "a": 2,
    "s": [
     "esc"
    ],
    "p": null,
    "b": null,
    "u": "https://www.autoblog.com.uy/2023/10/lanzamiento-fiat-strada-my2024.html",
    "f": "2023-10-20"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     1
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/fiat-strada-cabina-simple-2-airbags"
   }
  },
  {
   "id": "saveiro",
   "nombre": "Volkswagen Saveiro Cabina Simple 1.6 M/T",
   "precio": 17590,
   "ciudad": 7.6,
   "ruta": 6.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Pickup",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cp"
    ],
    "p": 9,
    "b": null,
    "u": "https://www.autoblog.com.uy/2024/09/lanzamiento-volkswagen-saveiro-my2025.html",
    "f": "2024-09-09"
   }
  },
  {
   "id": "strada",
   "nombre": "Fiat Strada Freedom Cabina Doble 1.3 M/T",
   "precio": 17990,
   "ciudad": 6.6,
   "ruta": 5.8,
   "garantia": "3 años o 100.000 km",
   "seg": "Pickup",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": null,
    "u": "https://www.autoblog.com.uy/2023/10/lanzamiento-fiat-strada-my2024.html",
    "f": "2023-10-20"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     1
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/fiat-strada-cabina-doble-4-airbags"
   }
  },
  {
   "id": "saveiro_cd",
   "nombre": "Volkswagen Saveiro Cabina Doble 1.6 M/T",
   "precio": 19290,
   "ciudad": 7.5,
   "ruta": 6.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Pickup",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cp"
    ],
    "p": 9,
    "b": null,
    "u": "https://www.autoblog.com.uy/2024/09/lanzamiento-volkswagen-saveiro-my2025.html",
    "f": "2024-09-09"
   }
  },
  {
   "id": "oroch_cargo",
   "nombre": "Renault Oroch Cargo 1.6 SCe M/T",
   "precio": 19800,
   "ciudad": 7.3,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "Pickup",
   "eq": {
    "a": 2,
    "s": [
     "esc"
    ],
    "p": null,
    "b": null,
    "u": "https://www.autoblog.com.uy/2022/06/lanzamiento-renault-oroch-my2022.html",
    "f": "2022-06-06"
   }
  },
  {
   "id": "montanalt",
   "nombre": "Chevrolet Montana LT 1.2 Turbo A/T",
   "precio": 20990,
   "ciudad": 7.7,
   "ruta": 6.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Pickup",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "cp"
    ],
    "p": 8,
    "b": null,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-chevrolet-montana-my2027.html",
    "f": "2026-11-10"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-montana-6-airbags"
   }
  },
  {
   "id": "stradavol",
   "nombre": "Fiat Strada Volcano Cabina Doble 1.3 CVT",
   "precio": 21290,
   "ciudad": 6.7,
   "ruta": 6.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Pickup",
   "eq": {
    "a": 4,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 7,
    "b": null,
    "u": "https://www.autoblog.com.uy/2023/10/lanzamiento-fiat-strada-my2024.html",
    "f": "2023-10-20"
   },
   "nc": {
    "o": "L",
    "a": 2022,
    "e": [
     1
    ],
    "n": 4,
    "u": "https://www.latinncap.com/es/resultado/fiat-strada-cabina-doble-4-airbags"
   }
  },
  {
   "id": "oroch_zen",
   "nombre": "Renault Oroch Zen 1.6 SCe M/T",
   "precio": 23000,
   "ciudad": 7.3,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "Pickup",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "sens"
    ],
    "p": null,
    "b": null,
    "u": "https://www.autoblog.com.uy/2022/06/lanzamiento-renault-oroch-my2022.html",
    "f": "2022-06-06"
   }
  },
  {
   "id": "oroch_outsider",
   "nombre": "Renault Oroch Intens Outsider 1.6 SCe M/T",
   "precio": 24600,
   "ciudad": 7.3,
   "ruta": 5.6,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "Pickup",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": null,
    "u": "https://www.autoblog.com.uy/2023/09/lanzamiento-renault-oroch-intens.html",
    "f": "2023-09-13"
   }
  },
  {
   "id": "montana",
   "nombre": "Chevrolet Montana LTZ 1.2 Turbo A/T",
   "precio": 24990,
   "ciudad": 7.7,
   "ruta": 6.3,
   "garantia": "3 años o 100.000 km",
   "seg": "Pickup",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": null,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-chevrolet-montana-my2027.html",
    "f": "2026-11-10"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-montana-6-airbags"
   }
  },
  {
   "id": "oroch",
   "nombre": "Renault Oroch Intens 1.3 TCe CVT",
   "precio": 26000,
   "ciudad": 7.5,
   "ruta": 5.7,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Hay listas con otro precio. Confirmalo. Consumo estimado a partir de un auto parecido.",
   "seg": "Pickup",
   "eq": {
    "a": 2,
    "s": [
     "esc",
     "sens",
     "cp"
    ],
    "p": 8,
    "b": null,
    "u": "https://www.autoblog.com.uy/2022/06/lanzamiento-renault-oroch-my2022.html",
    "f": "2022-06-06"
   }
  },
  {
   "id": "montanapre",
   "nombre": "Chevrolet Montana Premier 1.2 Turbo A/T",
   "precio": 26990,
   "ciudad": 7.7,
   "ruta": 6.3,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Pickup",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8,
    "b": null,
    "u": "https://www.autoblog.com.uy/2026/11/lanzamiento-chevrolet-montana-my2027.html",
    "f": "2026-11-10"
   },
   "nc": {
    "o": "L",
    "a": 2024,
    "e": [
     3
    ],
    "n": 6,
    "u": "https://www.latinncap.com/es/resultado/chevrolet-montana-6-airbags"
   }
  },
  {
   "id": "toro",
   "nombre": "Fiat Toro Freedom 1.3 T270 A/T",
   "precio": 29990,
   "ciudad": 9.0,
   "ruta": 7.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Pickup",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 8.4,
    "b": null,
    "u": "https://www.autoblog.com.uy/2024/04/lanzamiento-fiat-toro-freedom-13-t270.html",
    "f": "2024-04-08"
   },
   "nc": {
    "o": "L",
    "a": 2018,
    "e": [
     4,
     4
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/fiat-toro-2-airbags"
   }
  },
  {
   "id": "torovol",
   "nombre": "Fiat Toro Volcano 1.3 T270 A/T",
   "precio": 32990,
   "ciudad": 9.0,
   "ruta": 7.8,
   "garantia": "",
   "cubierta": 100,
   "hibrido": false,
   "aviso": "Consumo estimado a partir de la medición de Brasil.",
   "seg": "Pickup",
   "eq": {
    "a": 6,
    "s": [
     "esc",
     "aeb",
     "lka",
     "cam",
     "sens",
     "cp",
     "alea"
    ],
    "p": 10.1,
    "b": null,
    "u": "https://www.autoblog.com.uy/2026/05/lanzamiento-fiat-toro-my2026-restyling.html",
    "f": "2026-05-18"
   },
   "nc": {
    "o": "L",
    "a": 2018,
    "e": [
     4,
     4
    ],
    "n": 2,
    "u": "https://www.latinncap.com/es/resultado/fiat-toro-2-airbags"
   }
  }
 ]
};
const PARES = [
 {
  "titulo": "Citycar",
  "ev": "seagull",
  "na": "kwid"
 },
 {
  "titulo": "Chico automático",
  "ev": "seagullgsi",
  "na": "c3"
 },
 {
  "titulo": "Hatchback",
  "ev": "ex2",
  "na": "onix"
 },
 {
  "titulo": "SUV chico",
  "ev": "yuanpro",
  "na": "tracker"
 },
 {
  "titulo": "SUV compacto",
  "ev": "ex5",
  "na": "cityray"
 }
];
const G = {
 "tc": 41.3,
 "ui": 6.7415,
 "fechaTc": "24/12/2026",
 "dolarSucive": 41.826,
 "patenteMinima": 8770.1,
 "bonifPatente": 20,
 "ivaInteres": 22,
 "seguroPct": 4.5,
 "wallbox": 550,
 "instalacion": 27000,
 "perdidaLenta": 7,
 "perdidaRapida": 5,
 "bateriaKwh": 200,
 "bat12": 120,
 "tarifas": {
  "valle": {
   "nombre": "Madrugada, 0 a 7 h (tarifa Triple Horario)",
   "precio": 2.98,
   "fijoExtra": 163.1
  },
  "llano": {
   "nombre": "De día, fuera de la punta (Triple Horario)",
   "precio": 6.31,
   "fijoExtra": 163.1
  },
  "punta": {
   "nombre": "En la punta, de tarde-noche (Triple Horario)",
   "precio": 14.68,
   "fijoExtra": 163.1
  },
  "doble": {
   "nombre": "Fuera de la punta (tarifa Doble Horario)",
   "precio": 5.821,
   "fijoExtra": 163.1
  },
  "simple": {
   "nombre": "A cualquier hora (tarifa Simple)",
   "precio": 10.311,
   "fijoExtra": 0
  }
 },
 "mant": {
  "ev": {
   "service": 0.012,
   "minimo": 160,
   "vidaCubiertas": 36000,
   "frenos": 0.003
  },
  "na": {
   "service": 0.03,
   "minimo": 230,
   "vidaCubiertas": 45000,
   "frenos": 0.006
  }
 },
 "curvas": {
  "ev": {
   "base": [
    81,
    69,
    61,
    57,
    50,
    45,
    39,
    33,
    30,
    26,
    23,
    21,
    19,
    17,
    15,
    14,
    12,
    11,
    10,
    9,
    8.1,
    7.3,
    6.6,
    5.9,
    5.3
   ],
   "pesimista": [
    68,
    58,
    48,
    41,
    35,
    30,
    25,
    20,
    16,
    13,
    11,
    9,
    8,
    7,
    6,
    5,
    4,
    4,
    3,
    3,
    2.9,
    2.8,
    2.7,
    2.6,
    2.5
   ],
   "optimista": [
    88,
    80,
    70,
    64,
    58,
    53,
    46,
    42,
    40,
    40,
    38,
    36,
    34,
    33,
    31,
    29,
    28,
    27,
    25,
    24,
    23.0,
    22.1,
    21.2,
    20.4,
    19.6
   ]
  },
  "na": {
   "base": [
    70,
    67,
    59,
    58,
    54,
    49,
    43,
    39,
    37,
    37,
    35,
    33,
    32,
    30,
    29,
    27,
    26,
    25,
    23,
    22,
    21.0,
    20.1,
    19.2,
    18.4,
    17.6
   ],
   "pesimista": [
    64,
    61,
    54,
    53,
    49,
    45,
    39,
    36,
    34,
    34,
    30,
    27,
    25,
    22,
    20,
    18,
    16,
    14,
    13,
    11,
    9.3,
    7.9,
    6.7,
    5.7,
    4.8
   ],
   "optimista": [
    75,
    72,
    63,
    62,
    58,
    53,
    46,
    42,
    40,
    40,
    39,
    37,
    36,
    35,
    33,
    32,
    31,
    30,
    29,
    28,
    27.0,
    26.1,
    25.2,
    24.3,
    23.5
   ]
  }
 },
 "tasas": {
  "ev": {
   "USD": 5.5,
   "UI": 5.0,
   "UYU": 9.25
  },
  "na": {
   "USD": 8.0,
   "UI": 6.9,
   "UYU": 9.9
  }
 },
 "usado": {
  "ur": 1951.01,
  "tramites": 203,
  "revision": 150,
  "informeBateria": 100,
  "honorario": 2,
  "iva": 22,
  "seguroMin": 22000,
  "seguroViejo": 20000,
  "kmAnio": 15000,
  "descuento": 0.93,
  "degradacion": 2.3,
  "tasas": {
   "USD": 8,
   "UI": 6.9,
   "UYU": 9.9
  },
  "mant": {
   "ev": [
    0.012,
    0.02,
    0.031
   ],
   "na": [
    0.03,
    0.05,
    0.066
   ]
  },
  "cortes": [
   80000,
   160000
  ]
 },
 "empadronar": 329
};
const BASE = {
 "km": 1000,
 "ciudad": 70,
 "casa": 85,
 "lenta": 10,
 "rapida": 5,
 "horario": "valle",
 "anios": 5,
 "curva": "base",
 "nafta": 87.01,
 "alzaNafta": 4.5,
 "alzaLuz": 4.5,
 "precioLenta": 12.23,
 "precioRapida": 16.23,
 "perdidaCasa": 12,
 "dolar": 2.2,
 "inflacion": 4.55,
 "tc": 41.3,
 "ajusteConsumo": 0,
 "cargador": null,
 "cambiaBateria": false,
 "bateriaAnio": 8,
 "bateriaCosto": null
};
const ESCENARIOS = [
 {
  "id": "poco",
  "nombre": "Uso poco",
  "txt": "500 km por mes, casi todo ciudad",
  "set": {
   "km": 500,
   "ciudad": 80,
   "casa": 95,
   "lenta": 5,
   "rapida": 0,
   "anios": 5,
   "curva": "base"
  }
 },
 {
  "id": "normal",
  "nombre": "Uso normal",
  "txt": "1.000 km por mes, ciudad y algo de ruta",
  "set": {
   "km": 1000,
   "ciudad": 70,
   "casa": 85,
   "lenta": 10,
   "rapida": 5,
   "anios": 5,
   "curva": "base"
  }
 },
 {
  "id": "mucho",
  "nombre": "Uso mucho",
  "txt": "5.000 km por mes, tipo Uber o taxi",
  "set": {
   "km": 5000,
   "ciudad": 90,
   "casa": 60,
   "lenta": 15,
   "rapida": 25,
   "anios": 5,
   "curva": "pesimista"
  }
 }
];
const FUENTES = [
 {
  "g": "Autos",
  "n": "Dólar billete, cierre del BCU",
  "v": "$ 41,3 por USD",
  "f": "2026-12-24",
  "l": "https://www.bcu.gub.uy/estadisticas-e-indicadores/paginas/cotizaciones.aspx",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Unidad Indexada (UI)",
  "v": "$ 6,742 por UI",
  "f": "2026-12-24",
  "l": "https://www.bcu.gub.uy/estadisticas-e-indicadores/paginas/cotizaciones.aspx",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "BYD Seagull GLi: precio de lista 0 km, con impuestos",
  "v": "USD 18.990",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "BYD Seagull GLi: consumo en ciudad",
  "v": "10,7 kWh/100 km (entre 10,7 y 12)",
  "f": "2024-03",
  "l": "https://www.autoblog.com.uy/2024/03/prueba-byd-seagull-ev400-3888-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del Seagull y aplicado a esta."
 },
 {
  "g": "Autos",
  "n": "BYD Seagull GLi: consumo en ruta",
  "v": "13,4 kWh/100 km (entre 13,4 y 15)",
  "f": "2024-03",
  "l": "https://www.autoblog.com.uy/2024/03/prueba-byd-seagull-ev400-3888-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del Seagull y aplicado a esta."
 },
 {
  "g": "Autos",
  "n": "BYD Seagull GSi: precio de lista 0 km, con impuestos",
  "v": "USD 20.990",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Renault Kwid Outsider: precio de lista 0 km, con impuestos",
  "v": "USD 15.900 (entre 15.000 y 15.900)",
  "f": "2026-09-24",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": "Precio de lanzamiento. Caja manual."
 },
 {
  "g": "Autos",
  "n": "Renault Kwid Outsider: consumo en ciudad",
  "v": "7,4 L/100 km (entre 6,9 y 8,3)",
  "f": "2017-12",
  "l": "https://www.autoblog.com.uy/2017/12/prueba-renault-kwid-intense-10.html",
  "t": "mercado",
  "d": false,
  "o": "Medido en 2017 en una versión anterior."
 },
 {
  "g": "Autos",
  "n": "Renault Kwid Outsider: consumo en ruta",
  "v": "4,6 L/100 km (entre 4,6 y 6,5)",
  "f": "2017-12",
  "l": "https://www.autoblog.com.uy/2017/12/prueba-renault-kwid-intense-10.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Citroën C3 1.6 automático: precio de lista 0 km, con impuestos",
  "v": "USD 20.990",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Citroën C3 1.6 automático: consumo en ciudad",
  "v": "6,7 L/100 km (entre 6,7 y 7,9)",
  "f": "2022-11",
  "l": "https://www.autoblog.com.uy/2022/11/prueba-doble-citroen-c3-12-mt-feel-y-16.html?m=0",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Citroën C3 1.6 automático: consumo en ruta",
  "v": "5,4 L/100 km (entre 5,4 y 6,4)",
  "f": "2022-11",
  "l": "https://www.autoblog.com.uy/2022/11/prueba-doble-citroen-c3-12-mt-feel-y-16.html?m=0",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely EX2 Max: precio de lista 0 km, con impuestos",
  "v": "USD 22.990",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely EX2 Max: consumo en ciudad",
  "v": "10,3 kWh/100 km (entre 10,3 y 11,5)",
  "f": "2026-01-16",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-geely-ex2-max-394-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely EX2 Max: consumo en ruta",
  "v": "14,1 kWh/100 km (entre 14,1 y 15,8)",
  "f": "2026-01-16",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-geely-ex2-max-394-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Chevrolet Onix Premier AT: precio de lista 0 km, con impuestos",
  "v": "USD 24.790",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Chevrolet Onix Premier AT: consumo en ciudad",
  "v": "6,4 L/100 km (entre 6,4 y 10,6)",
  "f": "2020-03",
  "l": "https://www.autoblog.com.uy/2020/03/prueba-chevrolet-onix-plus-premier-10.html",
  "t": "mercado",
  "d": false,
  "o": "Medido en 2020 en el Onix Plus con la misma mecánica. Otra prueba da 10,6."
 },
 {
  "g": "Autos",
  "n": "Chevrolet Onix Premier AT: consumo en ruta",
  "v": "4,8 L/100 km (entre 4,8 y 7,2)",
  "f": "2020-03",
  "l": "https://www.autoblog.com.uy/2020/03/prueba-chevrolet-onix-plus-premier-10.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "BYD Yuan Pro GS: precio de lista 0 km, con impuestos",
  "v": "USD 25.990 (entre 25.990 y 27.990)",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": "Otras fuentes dan hasta 27.990."
 },
 {
  "g": "Autos",
  "n": "BYD Yuan Pro GS: consumo en ciudad",
  "v": "12,7 kWh/100 km (entre 12,7 y 17)",
  "f": "2024-09",
  "l": "https://www.autoblog.com.uy/2024/09/prueba-byd-yuan-pro-gs-4512-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "BYD Yuan Pro GS: consumo en ruta",
  "v": "16,8 kWh/100 km (entre 16,8 y 22,4)",
  "f": "2024-09",
  "l": "https://www.autoblog.com.uy/2024/09/prueba-byd-yuan-pro-gs-4512-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Chevrolet Tracker LT AT: precio de lista 0 km, con impuestos",
  "v": "USD 27.990",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Chevrolet Tracker LT AT: consumo en ciudad",
  "v": "8,5 L/100 km (entre 8,5 y 9,1)",
  "f": "2020-09",
  "l": "https://www.autoblog.com.uy/2020/09/prueba-chevrolet-tracker-premier-12.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Chevrolet Tracker LT AT: consumo en ruta",
  "v": "5,6 L/100 km (entre 5,6 y 7,3)",
  "f": "2020-09",
  "l": "https://www.autoblog.com.uy/2020/09/prueba-chevrolet-tracker-premier-12.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely EX5 Pro: precio de lista 0 km, con impuestos",
  "v": "USD 31.990 (entre 31.990 y 32.000)",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely EX5 Pro: consumo en ciudad",
  "v": "13,1 kWh/100 km (entre 13,1 y 15,2)",
  "f": "2025-07-11",
  "l": "https://www.autoblog.com.uy/2025/07/prueba-geely-ex5-max-6022-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely EX5 Pro: consumo en ruta",
  "v": "16,8 kWh/100 km (entre 16,8 y 19,5)",
  "f": "2025-07-11",
  "l": "https://www.autoblog.com.uy/2025/07/prueba-geely-ex5-max-6022-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely Cityray GK: precio de lista 0 km, con impuestos",
  "v": "USD 31.990 (entre 31.990 y 32.000)",
  "f": "2026-12-26",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely Cityray GK: consumo en ciudad",
  "v": "7,2 L/100 km (entre 7,2 y 8,5)",
  "f": "2025-04",
  "l": "https://www.autoblog.com.uy/2025/04/prueba-geely-cityray-gf-15-290t-dct.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely Cityray GK: consumo en ruta",
  "v": "5,7 L/100 km (entre 5,7 y 6,8)",
  "f": "2025-04",
  "l": "https://www.autoblog.com.uy/2025/04/prueba-geely-cityray-gf-15-290t-dct.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "BYD Seagull GLi: garantía de la batería",
  "v": "8 años o 150.000 km",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-byd-seagull-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely EX2 Max: garantía de la batería",
  "v": "8 años o 150.000 km",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "BYD Yuan Pro GS: garantía de la batería",
  "v": "8 años o 150.000 km",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Geely EX5 Pro: garantía de la batería",
  "v": "8 años o 150.000 km",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Energía",
  "n": "Nafta Súper 95, precio al público",
  "v": "$ 87,01/litro",
  "f": "2026-12-01",
  "l": "https://www.gub.uy/ministerio-industria-energia-mineria/comunicacion/noticias/baja-38-precio-nafta-gasoil-se-mantiene-sin-cambios-diciembre",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Energía",
  "n": "Triple Horario, valle 00:00-07:00 todos los días (con IVA 22%)",
  "v": "$ 2,98/kWh",
  "f": "2026-01-01",
  "l": "https://portal.ute.com.uy/movilidad-electrica-clientes",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Energía",
  "n": "Triple Horario, llano (con IVA 22%)",
  "v": "$ 6,31/kWh",
  "f": "2026-01-01",
  "l": "https://portal.ute.com.uy/movilidad-electrica-clientes",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Energía",
  "n": "Triple Horario, punta (con IVA 22%)",
  "v": "$ 14,68/kWh",
  "f": "2026-01-01",
  "l": "https://portal.ute.com.uy/movilidad-electrica-clientes",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Energía",
  "n": "Doble Horario, fuera de punta (con IVA 22%)",
  "v": "$ 5,821/kWh",
  "f": "2026-01-01",
  "l": "https://www.impo.com.uy/bases/decretos/339-2025",
  "t": "oficial",
  "d": false,
  "o": "El pliego la publica sin IVA (4,771). Le sumamos el 22%."
 },
 {
  "g": "Energía",
  "n": "Residencial Simple, 101 a 600 kWh/mes (con IVA 22%)",
  "v": "$ 10,311/kWh",
  "f": "2026-01-01",
  "l": "https://www.impo.com.uy/bases/decretos/339-2025",
  "t": "oficial",
  "d": false,
  "o": "El pliego la publica sin IVA (8,452). Le sumamos el 22%."
 },
 {
  "g": "Energía",
  "n": "Cargo fijo mensual Simple",
  "v": "$ 324,9/mes, exento de IVA",
  "f": "2026-01-01",
  "l": "https://www.impo.com.uy/bases/decretos/339-2025",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Energía",
  "n": "Cargo fijo mensual Doble y Triple Horario",
  "v": "$ 488/mes, exento de IVA",
  "f": "2026-01-01",
  "l": "https://www.impo.com.uy/bases/decretos/339-2025",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Energía",
  "n": "Carga lenta en la red de UTE, con el cargo por conectar",
  "v": "$ 12,23/kWh",
  "f": "2026-01-01",
  "l": "https://portal.ute.com.uy/movilidad-electrica-carga-de-vehiculos?tab=3",
  "t": "estimado",
  "d": true,
  "o": "Suma el cargo por conectar, repartido en una carga de 30 kWh."
 },
 {
  "g": "Energía",
  "n": "Carga rápida en la red de UTE, con el cargo por conectar",
  "v": "$ 16,23/kWh",
  "f": "2026-01-01",
  "l": "https://portal.ute.com.uy/movilidad-electrica-carga-de-vehiculos?tab=3",
  "t": "estimado",
  "d": true,
  "o": "Suma el cargo por conectar, repartido en una carga de 30 kWh."
 },
 {
  "g": "Energía",
  "n": "Descuento a taxi, Uber y Cabify en red UTE",
  "v": "40% sobre energía, sin cargo base",
  "f": "2026-12-31",
  "l": "https://portal.ute.com.uy/movilidad-electrica-carga-de-vehiculos?tab=3",
  "t": "oficial",
  "d": false,
  "o": "Vence el 31/12/2026 y no encontramos renovación. No lo aplicamos."
 },
 {
  "g": "Energía",
  "n": "Energía que se pierde al cargar en casa",
  "v": "12% (entre 7 y 24)",
  "f": "2026-08-06",
  "l": "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/laden/ladeverluste-elektroauto-studie/",
  "t": "estimado",
  "d": true,
  "o": "Punto medio entre cargador de pared (7%) y enchufe común (15%), medidos en Alemania."
 },
 {
  "g": "Energía",
  "n": "Energía que se pierde en carga rápida",
  "v": "5% (entre 2 y 8)",
  "f": "2026-08-06",
  "l": "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/laden/ladeverluste-elektroauto-studie/",
  "t": "estimado",
  "d": true,
  "o": "ADAC da un rango. Usamos 5%."
 },
 {
  "g": "Energía",
  "n": "Cargador de pared de 7 kW",
  "v": "USD 550 (entre 480 y 745)",
  "f": "2026-12-27",
  "l": "https://movilidadelectrica.com.uy/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Energía",
  "n": "Instalación del cargador, hasta 5 m del tablero",
  "v": "$ 27.000 (entre 18.000 y 45.000)",
  "f": "sin fecha",
  "l": "https://electricista.uy/instalacion-cargadores-autos-electricos/",
  "t": "estimado",
  "d": true,
  "o": "Una sola fuente, sin fecha, que no se pudo volver a abrir. Pedí presupuesto."
 },
 {
  "g": "Energía",
  "n": "Plan Redondo: descuento único por comprar un cargador de pared (SAVE)",
  "v": "$ 5.000, una sola vez",
  "f": "2026-09-01",
  "l": "https://www.drivo.com.uy/blog/beneficios-ute-autos-electricos",
  "t": "mercado",
  "d": false,
  "o": "No lo descontamos: exige un equipo de la lista de UTE."
 },
 {
  "g": "Energía",
  "n": "Aumento anual de la nafta, en pesos",
  "v": "4,5% anual (entre 3 y 8)",
  "f": "2026-12-27",
  "l": "https://www.gub.uy/instituto-nacional-estadistica/comunicacion/publicaciones/anuario-estadistico-nacional-2025-102a-edicion/91-precios/918-precio",
  "t": "estimado",
  "d": true,
  "o": "Supuesto igual para nafta y luz. La nafta subió cerca de 5% por año desde 2023."
 },
 {
  "g": "Energía",
  "n": "Aumento anual de la electricidad, en pesos",
  "v": "4,5% anual (entre 2 y 6)",
  "f": "2026-12-27",
  "l": "https://www.elobservador.com.uy/economia-y-empresas/ute-aprobo-proponer-una-suba-promedio-46-las-tarifas-enero-n6067884",
  "t": "estimado",
  "d": true,
  "o": "Supuesto igual para nafta y luz. UTE propuso 4,6% para enero de 2027, falta aprobarlo."
 },
 {
  "g": "Préstamos",
  "n": "BBVA, auto a nafta en dólares",
  "v": "8% TEA",
  "f": "2026-12 (pagina 25-27/12/2026)",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/automotor.html",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Préstamos",
  "n": "BBVA, auto eléctrico en dólares",
  "v": "5,5% TEA",
  "f": "2026-12 (pagina vista 26/12/2026)",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/prestamo-para-autos-electricos.html",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Préstamos",
  "n": "BBVA, auto a nafta en UI",
  "v": "6,9% TEA",
  "f": "2026-12 (pagina 25-27/12/2026)",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/automotor.html",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Préstamos",
  "n": "BBVA, auto eléctrico en UI",
  "v": "5% TEA",
  "f": "2026-12 (pagina vista 26/12/2026)",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/prestamo-para-autos-electricos.html",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Préstamos",
  "n": "BBVA, auto a nafta en pesos",
  "v": "9,9% TEA",
  "f": "2026-12 (pagina 25-27/12/2026)",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/automotor.html",
  "t": "oficial",
  "d": false,
  "o": "Promoción hasta el 31/12/2026."
 },
 {
  "g": "Préstamos",
  "n": "BBVA, auto eléctrico en pesos",
  "v": "9,25% TEA",
  "f": "2026-12 (pagina vista 26/12/2026)",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/prestamo-para-autos-electricos.html",
  "t": "oficial",
  "d": false,
  "o": "Promoción hasta el 31/12/2026."
 },
 {
  "g": "Préstamos",
  "n": "Scotiabank, auto a nafta en dólares",
  "v": "7,5% TEA",
  "f": "2026-12",
  "l": "https://www.scotiabank.com.uy/Personas/Prestamos/Prestamo-Automotor/prestamo-automotor",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Préstamos",
  "n": "Scotiabank, híbridos y eléctricos en dólares o UI",
  "v": "5% TEA",
  "f": "2026-12 (vista 27/12/2026)",
  "l": "https://www.scotiabank.com.uy/Personas/Prestamos/Prestamo-Automotor/prestamo-hibridos-y-electricos",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Préstamos",
  "n": "Itaú, cualquier auto en dólares o UI",
  "v": "8,5% TEA + IVA (entre 7 y 8,5)",
  "f": "2026-12-01",
  "l": "https://www.itau.com.uy/inst/aci/docs/tarifario.pdf",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Préstamos",
  "n": "IVA sobre los intereses",
  "v": "22% sobre los intereses",
  "f": "2024 (TO DGI)",
  "l": "https://www.impo.com.uy/bases/todgi-2023/10-2024",
  "t": "oficial",
  "d": false,
  "o": "Ningún banco aclara si su tasa ya lo incluye. Suponemos que no."
 },
 {
  "g": "Préstamos",
  "n": "Gastos de otorgar el préstamo",
  "v": "3,05% del capital, una vez (entre 0 y 3,05)",
  "f": "2026-04-27",
  "l": "https://cdn.aglty.io/scotiabank-uruguay/cartillas-condiciones-de-productos/bp/2026/04-abril/28-actualizacion-cartillas/F1918_20260427_BP-P.A._AUTOMOTOR_DOLARES_USA_Y_UI.pdf",
  "t": "estimado",
  "d": true,
  "o": "Comisión de Scotiabank más IVA. Otros bancos no cobran."
 },
 {
  "g": "Préstamos",
  "n": "Seguro de vida del préstamo",
  "v": "0,1% mensual sobre saldo (entre 0 y 0,25)",
  "f": "2026-08-20",
  "l": "https://www.bbva.com.uy/content/dam/public-web/uruguay/documents/cartilla-contractual-de-producto/Cartilla-Prestamos-Automotores.pdf",
  "t": "estimado",
  "d": true,
  "o": "Scotiabank cobra 0,1% desde USD 15.000. BBVA, hasta 0,25%."
 },
 {
  "g": "Préstamos",
  "n": "Inflación esperada para 2027",
  "v": "4,55% anual",
  "f": "2026-12-18",
  "l": "https://www.bloomberglinea.com/latinoamerica/uruguay/a-cuanto-podria-llegar-el-dolar-en-uruguay-en-2027-las-proyecciones-de-los-analistas/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Préstamos",
  "n": "Suba anual del dólar",
  "v": "2,2% anual (entre 0 y 5)",
  "f": "2026-12-18",
  "l": "https://www.bloomberglinea.com/latinoamerica/uruguay/a-cuanto-podria-llegar-el-dolar-en-uruguay-en-2027-las-proyecciones-de-los-analistas/",
  "t": "estimado",
  "d": true,
  "o": "Encuesta del BCU para 2027 y 2028. Después suponemos que sigue igual."
 },
 {
  "g": "Costos fijos",
  "n": "Patente de un 0 km a nafta",
  "v": "5% anual del valor de mercado sin IVA",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Costos fijos",
  "n": "Patente a nafta, del segundo año en adelante",
  "v": "4,5% anual del valor de mercado vigente al 30/09/2025",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": "Usamos el valor de reventa de cada año. El texto no menciona descontar el IVA en los usados."
 },
 {
  "g": "Costos fijos",
  "n": "Patente de un eléctrico 0 km que vale hasta USD 19.000 sin IVA",
  "v": "3% anual del valor sin IVA",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Costos fijos",
  "n": "Patente de un eléctrico 0 km que vale de USD 19.001 a 25.000 sin IVA",
  "v": "4% anual del valor sin IVA",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Costos fijos",
  "n": "Patente de un eléctrico 0 km que vale más de USD 25.000 sin IVA",
  "v": "5% anual del valor sin IVA",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Costos fijos",
  "n": "Patente del eléctrico desde 2028",
  "v": "Lo mismo que el año de compra",
  "f": "s/d",
  "l": "https://movilidadelectrica.app/impuestos-y-beneficios",
  "t": "estimado",
  "d": true,
  "o": "Todavía no hay norma. Suponemos que sigue pagando lo mismo que al comprarlo."
 },
 {
  "g": "Costos fijos",
  "n": "Descuento por pagar la patente anual al contado",
  "v": "20%",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": "Lo aplicamos a los dos autos."
 },
 {
  "g": "Costos fijos",
  "n": "Dólar que usa SUCIVE para la patente",
  "v": "$ 41,826/USD",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Costos fijos",
  "n": "Patente mínima por año",
  "v": "$ 8.770,1/año",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Costos fijos",
  "n": "Matrículas y documento del auto",
  "v": "$ 5.322,29",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Costos fijos",
  "n": "Gestoría y certificados",
  "v": "USD 200 (entre 0 y 400)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Sin fuente. Igual para los dos."
 },
 {
  "g": "Costos fijos",
  "n": "Seguro total por año, igual para los dos autos",
  "v": "4,5% del precio por año (entre 3 y 6,5)",
  "f": "2026-12-27",
  "l": "https://datosuruguay.com/autos-electricos/byd/experiencias/tramites-impuestos-y-seguros",
  "t": "estimado",
  "d": true,
  "o": "No encontramos cotizaciones de 2026 para nafteros. Mismo porcentaje para los dos."
 },
 {
  "g": "Costos fijos",
  "n": "IMESI a eléctricos desde 2027, valor de importación hasta USD 19.000",
  "v": "0%",
  "f": "desde 2027-01-01",
  "l": "https://www.autoblog.com.uy/2026/07/gobierno-aplicara-imesi-electricos-con.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Costos fijos",
  "n": "IMESI a eléctricos desde 2027, de USD 19.001 a 27.000",
  "v": "5%",
  "f": "desde 2027-01-01",
  "l": "https://www.autoblog.com.uy/2026/07/gobierno-aplicara-imesi-electricos-con.html",
  "t": "mercado",
  "d": false,
  "o": "Las tasas salen de la prensa. En octubre se analizaba postergarlo y no encontramos una decisión."
 },
 {
  "g": "Costos fijos",
  "n": "IMESI a eléctricos desde 2027, más de USD 27.000",
  "v": "9%",
  "f": "desde 2027-01-01",
  "l": "https://www.autoblog.com.uy/2026/07/gobierno-aplicara-imesi-electricos-con.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Uso y reventa",
  "n": "Cubierta de 14 pulgadas, cada una",
  "v": "USD 75 (entre 56 y 103)",
  "f": "2026-12",
  "l": "https://www.sodimac.com.uy/sodimac-uy/category/cat30022/neumaticos-y-llantas/",
  "t": "estimado",
  "d": true,
  "o": "Precio estimado a partir de cubiertas económicas publicadas."
 },
 {
  "g": "Uso y reventa",
  "n": "Cubierta de 16 pulgadas, cada una",
  "v": "USD 100 (entre 65 y 150)",
  "f": "2026-12",
  "l": "https://www.sodimac.com.uy/sodimac-uy/category/cat30022/neumaticos-y-llantas/",
  "t": "estimado",
  "d": true,
  "o": "Sin precio abierto en Uruguay."
 },
 {
  "g": "Uso y reventa",
  "n": "Cubierta de 17 o 18 pulgadas, cada una",
  "v": "USD 135 (entre 85 y 200)",
  "f": "2026-12",
  "l": "https://www.sodimac.com.uy/sodimac-uy/category/cat30022/neumaticos-y-llantas/",
  "t": "estimado",
  "d": true,
  "o": "Sin precio abierto en Uruguay."
 },
 {
  "g": "Uso y reventa",
  "n": "Duración de un juego de cubiertas, nafta",
  "v": "45.000 km (entre 35.000 y 55.000)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Sin fuente firme."
 },
 {
  "g": "Uso y reventa",
  "n": "Duración de un juego de cubiertas, eléctrico",
  "v": "36.000 km (entre 28.000 y 45.000)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Sin fuente firme. Suponemos 20% menos por el peso y la fuerza de arranque."
 },
 {
  "g": "Uso y reventa",
  "n": "Frenos (pastillas y discos), nafta",
  "v": "USD 0,006/km (entre 0,003 y 0,01)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Sin fuente firme."
 },
 {
  "g": "Uso y reventa",
  "n": "Frenos, eléctrico",
  "v": "USD 0,003/km (entre 0,001 y 0,006)",
  "f": "2026-12",
  "l": "https://ecarga.uy/blog/cuanto-cuesta-tener-auto-electrico-uruguay",
  "t": "estimado",
  "d": true,
  "o": "Sin fuente firme. El motor ayuda a frenar."
 },
 {
  "g": "Uso y reventa",
  "n": "Batería de 12 V, igual para ambos",
  "v": "USD 120 cada 4 años (entre 80 y 200)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Sin fuente firme. Igual para los dos."
 },
 {
  "g": "Uso y reventa",
  "n": "Cambio de la batería principal",
  "v": "USD 200/kWh (entre 100 y 300)",
  "f": "2026-12",
  "l": "https://about.bnef.com/insights/clean-transport/battery-pack-prices-rise-5-to-117-per-kilowatt-hour-as-storage-demand-and-policy-changes-push-up-costs-bloombergnef/",
  "t": "estimado",
  "d": true,
  "o": "Cerca del doble del precio de fábrica. No hay precio publicado en Uruguay."
 },
 {
  "g": "Uso y reventa",
  "n": "Degradación media anual de batería",
  "v": "2,3% por año (entre 1,5 y 3)",
  "f": "2026-04-28",
  "l": "https://www.geotab.com/blog/ev-battery-health/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Uso y reventa",
  "n": "Uso normal",
  "v": "12.000 km/año (entre 10.000 y 17.000)",
  "f": "2026-12-23",
  "l": "https://www.drivo.com.uy/blog/conviene-comprar-auto-electrico-uruguay",
  "t": "estimado",
  "d": true,
  "o": "Sin cifra oficial. A partir de los km de autos usados publicados."
 },
 {
  "g": "Uso y reventa",
  "n": "Uso tipo Uber o taxi",
  "v": "60.000 km/año (entre 40.000 y 89.000)",
  "f": "2019-03",
  "l": "https://970universal.com/wp-content/uploads/2019/03/informefinalt.oneroso12032019.pdf",
  "t": "estimado",
  "d": true,
  "o": "A partir de datos de taxis de 2019 y de choferes de aplicaciones de 2023."
 },
 {
  "g": "Uso y reventa",
  "n": "Reventa del auto a nafta",
  "v": "70% al año, 59% a los 3, 54% a los 5 y 37% a los 10",
  "f": "2026-12-26",
  "l": "https://usadojusto.uy/estadisticas",
  "t": "estimado",
  "d": true,
  "o": "Avisos de usados en Uruguay, con 7% de rebaja por negociación."
 },
 {
  "g": "Uso y reventa",
  "n": "Reventa del eléctrico",
  "v": "81% al año, 61% a los 3, 50% a los 5 y 26% a los 10",
  "f": "2026-12-23",
  "l": "https://usadojusto.uy/precio/byd-e2",
  "t": "estimado",
  "d": true,
  "o": "Avisos de usados en Uruguay hasta el año 4. Desde el año 5 es un supuesto: en Estados Unidos a los 5 años conservan 41%."
 },
 {
  "g": "Autos",
  "n": "BYD New E2 X GS: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "BYD New E2 X GS: consumo en ciudad y en ruta",
  "v": "8,5 y 7,5 km por kWh (11,8 y 13,3 kWh/100 km)",
  "f": "2022-03-11",
  "l": "https://www.autoblog.com.uy/2022/03/prueba-byd-new-e2-gs-at-449-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión o año."
 },
 {
  "g": "Autos",
  "n": "BYD Yuan Plus EV480 Luxury: precio de lista 0 km",
  "v": "USD 31.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "BYD Yuan Plus EV480 Luxury: consumo en ciudad y en ruta",
  "v": "7,6 y 6,8 km por kWh (13,1 y 14,6 kWh/100 km)",
  "f": "2022-10-28",
  "l": "https://www.autoblog.com.uy/2022/10/prueba-byd-yuan-plus-ev480-gs-at-6048.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión o año."
 },
 {
  "g": "Autos",
  "n": "GWM ORA 5 High: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "GWM ORA 5 High: consumo en ciudad y en ruta",
  "v": "7,1 y 5,8 km por kWh (14,1 y 17,2 kWh/100 km)",
  "f": "2026-09-04",
  "l": "https://www.autoblog.com.uy/2027/06/prueba-gwm-ora-5-high-583-kwh.html",
  "t": "mercado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Chevrolet Spark EUV Activ: precio de lista 0 km",
  "v": "USD 21.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Chevrolet Spark EUV Activ: consumo en ciudad y en ruta",
  "v": "7,9 y 6,3 km por kWh (12,7 y 15,9 kWh/100 km)",
  "f": "2025-08-15",
  "l": "https://www.autoblog.com.uy/2025/08/prueba-chevrolet-spark-euv-activ-419-kwh.html",
  "t": "mercado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "JAC Ytterby: precio de lista 0 km",
  "v": "USD 22.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "JAC Ytterby: consumo en ciudad y en ruta",
  "v": "8,1 y 5,8 km por kWh (12,4 y 17,2 kWh/100 km)",
  "f": "2024-08-02",
  "l": "https://www.autoblog.com.uy/2024/08/prueba-jac-e-s3-ytterby-41-kwh.html",
  "t": "mercado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "MG S5 EV Luxury Standard Range: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "MG S5 EV Luxury Standard Range: consumo en ciudad y en ruta",
  "v": "6,9 y 6,0 km por kWh (14,4 y 16,6 kWh/100 km)",
  "f": "2026-08-14",
  "l": "https://www.autoblog.com.uy/2026/07/prueba-mgs5-ev-luxury-long-range-622-kwh.html",
  "t": "mercado",
  "d": true,
  "o": "No se pudo volver a abrir para confirmarlo."
 },
 {
  "g": "Autos",
  "n": "MG4 Deluxe AWD: precio de lista 0 km",
  "v": "USD 32.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "MG4 Deluxe AWD: consumo en ciudad y en ruta",
  "v": "6,0 y 5,2 km por kWh (16,7 y 19,3 kWh/100 km)",
  "f": "2023-12-27",
  "l": "https://www.autoblog.com.uy/2023/12/prueba-mg4-deluxe-awd-64-kwh.html",
  "t": "mercado",
  "d": true,
  "o": "No se pudo volver a abrir para confirmarlo."
 },
 {
  "g": "Autos",
  "n": "GAC Aion UT Max: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "GAC Aion UT Max: consumo en ciudad y en ruta",
  "v": "7,6 y 6,5 km por kWh (13,1 y 15,4 kWh/100 km)",
  "f": "2026-03-06",
  "l": "https://www.autoblog.com.uy/2026/03/prueba-gac-aion-ut-max-60-kwh.html",
  "t": "mercado",
  "d": true,
  "o": "No se pudo volver a abrir para confirmarlo."
 },
 {
  "g": "Autos",
  "n": "Dongfeng Nammi 430 EU: precio de lista 0 km",
  "v": "USD 22.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Dongfeng Nammi 430 EU: consumo en ciudad y en ruta",
  "v": "9,1 y 6,2 km por kWh (11 y 16 kWh/100 km)",
  "f": "2024-11-29",
  "l": "https://www.autoblog.com.uy/2024/11/prueba-nammi-by-dongfeng-430-423-kwh.html",
  "t": "mercado",
  "d": true,
  "o": "No se pudo volver a abrir para confirmarlo."
 },
 {
  "g": "Autos",
  "n": "Dongfeng Vigo E2+: precio de lista 0 km",
  "v": "USD 28.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Dongfeng Vigo E2+: consumo en ciudad y en ruta",
  "v": "8,5 y 6,9 km por kWh (11,8 y 14,5 kWh/100 km)",
  "f": "2026-01-22",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-dongfeng-vigo-e2-5187-kwh.html",
  "t": "mercado",
  "d": true,
  "o": "No se pudo volver a abrir para confirmarlo."
 },
 {
  "g": "Autos",
  "n": "Kia EV3 Light+ Long Range: precio de lista 0 km",
  "v": "USD 45.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Kia EV3 Light+ Long Range: consumo en ciudad y en ruta",
  "v": "8,0 y 6,1 km por kWh (12,5 y 16,4 kWh/100 km)",
  "f": "2025-12-19",
  "l": "https://www.autoblog.com.uy/2025/12/prueba-kia-ev3-light-2wd-long-range-814.html",
  "t": "mercado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Tesla Model 3 Premium Long Range RWD: precio de lista 0 km",
  "v": "USD 44.240",
  "f": "2026-11-24",
  "l": "https://www.autoblog.com.uy/2026/11/tesla-se-anticipo-al-imesi-en-2027-los.html",
  "t": "estimado",
  "d": false,
  "o": "Estimado por Tesla para 2027."
 },
 {
  "g": "Autos",
  "n": "Tesla Model 3 Premium Long Range RWD: consumo en ciudad y en ruta",
  "v": "8,7 y 7,6 km por kWh (11,5 y 13,2 kWh/100 km)",
  "f": "2026-10-15",
  "l": "https://www.autoblog.com.uy/2026/10/prueba-doble-tesla-model-3-premium-long.html",
  "t": "estimado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Mobi Like 1.0 M/T: precio de lista 0 km",
  "v": "USD 14.390",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Mobi Like 1.0 M/T: consumo en ciudad y en ruta",
  "v": "17,2 y 18,9 km por litro (5,8 y 5,3 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 14,5 y 15,9 km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Autos",
  "n": "Hyundai HB20 1.6 Premium M/T: precio de lista 0 km",
  "v": "USD 22.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Hyundai HB20 1.6 Premium M/T: consumo en ciudad y en ruta",
  "v": "14,5 y 18,9 km por litro (6,9 y 5,3 L/100 km)",
  "f": "2020-07-24",
  "l": "https://www.autoblog.com.uy/2020/07/prueba-hyundai-hb20-16-unique-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión o año."
 },
 {
  "g": "Autos",
  "n": "Suzuki Swift Hybrid 1.2 GL M/T: precio de lista 0 km",
  "v": "USD 16.990",
  "f": "2026-12-04",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-swift-hybrid-gl-india.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Suzuki Swift Hybrid 1.2 GL M/T: consumo en ciudad y en ruta",
  "v": "21,7 y 25,0 km por litro (4,6 y 4 L/100 km)",
  "f": "2025-06-13",
  "l": "https://www.autoblog.com.uy/2025/06/prueba-suzuki-swift-hybrid-12-glx-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión o año."
 },
 {
  "g": "Autos",
  "n": "MG3 Hybrid+ 1.5 E-AT: precio de lista 0 km",
  "v": "USD 23.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "MG3 Hybrid+ 1.5 E-AT: consumo en ciudad y en ruta",
  "v": "23,3 y 20,4 km por litro (4,3 y 4,9 L/100 km)",
  "f": "2026-02-20",
  "l": "https://www.autoblog.com.uy/2026/02/prueba-mg3-hybrid-15-e-at.html",
  "t": "mercado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Argo Trekking 1.3 CVT: precio de lista 0 km",
  "v": "USD 22.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Argo Trekking 1.3 CVT: consumo en ciudad y en ruta",
  "v": "15,2 y 16,9 km por litro (6,6 y 5,9 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,8 y 14,3 km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Autos",
  "n": "Peugeot 208 T200 MHEV Allure 1.0 CVT: precio de lista 0 km",
  "v": "USD 23.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Peugeot 208 T200 MHEV Allure 1.0 CVT: consumo en ciudad y en ruta",
  "v": "15,4 y 16,4 km por litro (6,5 y 6,1 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,0 y 13,9 km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Autos",
  "n": "Citroën Basalt 1.0 Turbo 200 CVT Shine: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Citroën Basalt 1.0 Turbo 200 CVT Shine: consumo en ciudad y en ruta",
  "v": "14,3 y 16,1 km por litro (7 y 6,2 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,0 y 13,7 km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Autos",
  "n": "Nissan Versa 1.6 Sense CVT: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Nissan Versa 1.6 Sense CVT: consumo en ciudad y en ruta",
  "v": "13,5 y 17,5 km por litro (7,4 y 5,7 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,5 y 14,9 km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Autos",
  "n": "Volkswagen Tera High 170 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 28.990",
  "f": "2025-09-11",
  "l": "https://www.autoblog.com.uy/2025/09/prueba-volkswagen-tera-trend-10-mpi-mt.html",
  "t": "mercado",
  "d": false,
  "o": "Precio viejo, sin confirmar."
 },
 {
  "g": "Autos",
  "n": "Volkswagen Tera High 170 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "13,9 y 16,4 km por litro (7,2 y 6,1 L/100 km)",
  "f": "2025-09-11",
  "l": "https://www.autoblog.com.uy/2025/09/prueba-volkswagen-tera-trend-10-mpi-mt.html",
  "t": "estimado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Pulse Impetus T200 1.0 CVT: precio de lista 0 km",
  "v": "USD 28.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Pulse Impetus T200 1.0 CVT: consumo en ciudad y en ruta",
  "v": "13,3 y 17,9 km por litro (7,5 y 5,6 L/100 km)",
  "f": "2022-05-20",
  "l": "https://www.autoblog.com.uy/2022/05/prueba-fiat-pulse-impetus-t200-10-cvt.html",
  "t": "mercado",
  "d": true,
  "o": "No se pudo volver a abrir para confirmarlo."
 },
 {
  "g": "Autos",
  "n": "Fiat Fastback Audace T200 1.0 CVT: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Fastback Audace T200 1.0 CVT: consumo en ciudad y en ruta",
  "v": "14,3 y 16,9 km por litro (7 y 5,9 L/100 km)",
  "f": "2023-05-05",
  "l": "https://www.autoblog.com.uy/2023/05/prueba-fiat-fastback-impetus-t200-10-cvt.html",
  "t": "mercado",
  "d": true,
  "o": "No se pudo volver a abrir para confirmarlo."
 },
 {
  "g": "Autos",
  "n": "Peugeot 2008 T200 MHEV Allure 1.0 CVT: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Peugeot 2008 T200 MHEV Allure 1.0 CVT: consumo en ciudad y en ruta",
  "v": "14,5 y 17,5 km por litro (6,9 y 5,7 L/100 km)",
  "f": "2024-10-18",
  "l": "https://www.autoblog.com.uy/2024/10/prueba-peugeot-2008-gt-10-turbo-200-cvt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión o año."
 },
 {
  "g": "Autos",
  "n": "Hyundai Creta Safe 1.0 T-GDi A/T: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Hyundai Creta Safe 1.0 T-GDi A/T: consumo en ciudad y en ruta",
  "v": "13,3 y 15,4 km por litro (7,5 y 6,5 L/100 km)",
  "f": "2022-08",
  "l": "https://www.autoblog.com.uy/2022/08/prueba-hyundai-creta-limited-10-t-gdi-at.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión o año."
 },
 {
  "g": "Autos",
  "n": "Honda WR-V EX 1.5 CVT: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Honda WR-V EX 1.5 CVT: consumo en ciudad y en ruta",
  "v": "14,3 y 15,2 km por litro (7 y 6,6 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,0 y 12,8 km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Autos",
  "n": "Nissan Kicks 1.0T Advance EDC: precio de lista 0 km",
  "v": "USD 33.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Nissan Kicks 1.0T Advance EDC: consumo en ciudad y en ruta",
  "v": "16,1 y 18,2 km por litro (6,2 y 5,5 L/100 km)",
  "f": "2026-01-23",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-nissan-kicks-10t-advance-edc.html",
  "t": "mercado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Toyota Yaris Cross Hybrid SEG 1.5 e-CVT: precio de lista 0 km",
  "v": "USD 35.990",
  "f": "2026-03-20",
  "l": "https://www.autoblog.com.uy/2026/03/prueba-toyota-yaris-cross-hybrid-seg-15.html",
  "t": "mercado",
  "d": false,
  "o": "Precio viejo, sin confirmar."
 },
 {
  "g": "Autos",
  "n": "Toyota Yaris Cross Hybrid SEG 1.5 e-CVT: consumo en ciudad y en ruta",
  "v": "31,2 y 23,8 km por litro (3,2 y 4,2 L/100 km)",
  "f": "2026-03-20",
  "l": "https://www.autoblog.com.uy/2026/03/prueba-toyota-yaris-cross-hybrid-seg-15.html",
  "t": "mercado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Strada Freedom Cabina Doble 1.3 M/T: precio de lista 0 km",
  "v": "USD 17.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Fiat Strada Freedom Cabina Doble 1.3 M/T: consumo en ciudad y en ruta",
  "v": "15,2 y 17,2 km por litro (6,6 y 5,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,8 y 14,5 km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Autos",
  "n": "Chevrolet Montana LTZ 1.2 Turbo A/T: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos",
  "n": "Chevrolet Montana LTZ 1.2 Turbo A/T: consumo en ciudad y en ruta",
  "v": "13,0 y 15,9 km por litro (7,7 y 6,3 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,0 y 13,5 km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Bestune Xiaoma: precio de lista 0 km",
  "v": "USD 11.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Bestune Xiaoma: consumo en ciudad y en ruta",
  "v": "9,9 y 7,9 km por kWh (10,1 y 12,7 kWh/100 km)",
  "f": "2025-03-18",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-bestune-xiaoma.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (170 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Changan Lumin: precio de lista 0 km",
  "v": "USD 11.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Changan Lumin: consumo en ciudad y en ruta",
  "v": "10,2 y 8,1 km por kWh (9,8 y 12,3 kWh/100 km)",
  "f": "2026-04",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-changan-lumin.html?m=1",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (190 km NEDC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BAW Pony EV: precio de lista 0 km",
  "v": "USD 11.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BAW Pony EV: consumo en ciudad y en ruta",
  "v": "10,5 y 8,0 km por kWh (9,5 y 12,5 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV 2: precio de lista 0 km",
  "v": "USD 12.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV 2: consumo en ciudad y en ruta",
  "v": "10,6 y 8,5 km por kWh (9,4 y 11,8 kWh/100 km)",
  "f": "2026-06",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-jmc-jmev-2.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (177 km NEDC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BAW E7: precio de lista 0 km",
  "v": "USD 12.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BAW E7: consumo en ciudad y en ruta",
  "v": "9,5 y 7,6 km por kWh (10,5 y 13,2 kWh/100 km)",
  "f": "2026-04-02",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-baw-l7-ev-my2026.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (220 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BAW E7 Pro: precio de lista 0 km",
  "v": "USD 14.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BAW E7 Pro: consumo en ciudad y en ruta",
  "v": "9,4 y 7,5 km por kWh (10,6 y 13,3 kWh/100 km)",
  "f": "2026-07-06",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-baw-e7-pro.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (260 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "MCrown Mini EV4: precio de lista 0 km",
  "v": "USD 13.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "MCrown Mini EV4: consumo en ciudad y en ruta",
  "v": "10,2 y 8,1 km por kWh (9,8 y 12,3 kWh/100 km)",
  "f": "2026-12-09",
  "l": "https://enchufados.uy/novedades/autos-electricos-mas-baratos-uruguay-2026",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (205 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Kaiyi e-Qute 04 28 kWh: precio de lista 0 km",
  "v": "USD 15.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Kaiyi e-Qute 04 28 kWh: consumo en ciudad y en ruta",
  "v": "8,7 y 6,9 km por kWh (11,5 y 14,5 kWh/100 km)",
  "f": "2026-06-12",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-kaiyi-e-qute-04.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (301 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Kaiyi e-Qute 04 40 kWh: precio de lista 0 km",
  "v": "USD 16.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Kaiyi e-Qute 04 40 kWh: consumo en ciudad y en ruta",
  "v": "8,1 y 6,5 km por kWh (12,3 y 15,5 kWh/100 km)",
  "f": "2026-06-12",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-kaiyi-e-qute-04.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (401 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV 3 Easy: precio de lista 0 km",
  "v": "USD 16.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV 3 Easy: consumo en ciudad y en ruta",
  "v": "8,5 y 6,8 km por kWh (11,7 y 14,7 kWh/100 km)",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-jmev-3-easy-plus.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (320 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV 3 Easy Plus: precio de lista 0 km",
  "v": "USD 18.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV 3 Easy Plus: consumo en ciudad y en ruta",
  "v": "8,5 y 6,8 km por kWh (11,7 y 14,7 kWh/100 km)",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-jmev-3-easy-plus.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (320 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV Ewind Comfort: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV Ewind Comfort: consumo en ciudad y en ruta",
  "v": "7,0 y 5,6 km por kWh (14,3 y 18 kWh/100 km)",
  "f": "2026-11-24",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-jmev-e-wind-los-apuntes-del.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (610 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV Ewind Luxury: precio de lista 0 km",
  "v": "USD 30.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "JMC JMEV Ewind Luxury: consumo en ciudad y en ruta",
  "v": "7,0 y 5,6 km por kWh (14,3 y 18 kWh/100 km)",
  "f": "2026-11-24",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-jmev-e-wind-los-apuntes-del.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (610 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Dongfeng Nammi 330: precio de lista 0 km",
  "v": "USD 18.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Dongfeng Nammi 330: consumo en ciudad y en ruta",
  "v": "9,1 y 6,2 km por kWh (11 y 16 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Nammi 430, que es casi el mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Dongfeng Nammi 330 EU: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Dongfeng Nammi 330 EU: consumo en ciudad y en ruta",
  "v": "9,1 y 6,2 km por kWh (11 y 16 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Nammi 430, que es casi el mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Dongfeng Vigo E2: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Dongfeng Vigo E2: consumo en ciudad y en ruta",
  "v": "8,5 y 6,9 km por kWh (11,8 y 14,5 kWh/100 km)",
  "f": "2026-01-22",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-dongfeng-vigo-e2-5187-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Geely EX2 Pro: precio de lista 0 km",
  "v": "USD 20.790",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Geely EX2 Pro: consumo en ciudad y en ruta",
  "v": "9,7 y 7,1 km por kWh (10,3 y 14,1 kWh/100 km)",
  "f": "2026-01-12",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-geely-ex2-max-394-kwh.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Geely EX5 Urban: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Geely EX5 Urban: consumo en ciudad y en ruta",
  "v": "7,6 y 6,0 km por kWh (13,1 y 16,8 kWh/100 km)",
  "f": "2026-09-14",
  "l": "https://www.autoblog.com.uy/2025/07/prueba-geely-ex5-max-6022-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Geely EX5 Max: precio de lista 0 km",
  "v": "USD 35.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Geely EX5 Max: consumo en ciudad y en ruta",
  "v": "7,6 y 6,0 km por kWh (13,1 y 16,8 kWh/100 km)",
  "f": "2025-07-11",
  "l": "https://www.autoblog.com.uy/2025/07/prueba-geely-ex5-max-6022-kwh.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Chery QQ EV Comfort: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Chery QQ EV Comfort: consumo en ciudad y en ruta",
  "v": "7,5 y 6,0 km por kWh (13,3 y 16,8 kWh/100 km)",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chery-qq-ev.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (310 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Chery QQ EV Luxury: precio de lista 0 km",
  "v": "USD 23.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Chery QQ EV Luxury: consumo en ciudad y en ruta",
  "v": "7,5 y 6,0 km por kWh (13,3 y 16,8 kWh/100 km)",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chery-qq-ev.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (310 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Seagull Surf: precio de lista 0 km",
  "v": "USD 22.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Seagull Surf: consumo en ciudad y en ruta",
  "v": "8,1 y 6,8 km por kWh (12,3 y 14,6 kWh/100 km)",
  "f": "2025-10-29",
  "l": "https://www.autoblog.com.uy/2025/10/contacto-byd-seagull-surf-432-kwh.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Yuan Pro X: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Yuan Pro X: consumo en ciudad y en ruta",
  "v": "7,9 y 6,2 km por kWh (12,7 y 16 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Yuan Pro GS, que es casi el mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Yuan Pro Max: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Yuan Pro Max: consumo en ciudad y en ruta",
  "v": "7,9 y 6,2 km por kWh (12,7 y 16 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Yuan Pro GS, que es casi el mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Sealion Blue EV: precio de lista 0 km",
  "v": "USD 36.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Sealion Blue EV: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Song Plus EV GS: precio de lista 0 km",
  "v": "USD 41.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Song Plus EV GS: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Sealion 7 AWD: precio de lista 0 km",
  "v": "USD 46.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "BYD Sealion 7 AWD: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG4 EV Urban Comfort: precio de lista 0 km",
  "v": "USD 21.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG4 EV Urban Comfort: consumo en ciudad y en ruta",
  "v": "7,9 y 6,2 km por kWh (12,7 y 16 kWh/100 km)",
  "f": "2026-08-27",
  "l": "https://www.autoblog.com.uy/5027/04/lanzamiento-mg4-ev-urban.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (325 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG4 EV Urban Deluxe: precio de lista 0 km",
  "v": "USD 23.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG4 EV Urban Deluxe: consumo en ciudad y en ruta",
  "v": "7,9 y 6,2 km por kWh (12,7 y 16 kWh/100 km)",
  "f": "2026-08-27",
  "l": "https://www.autoblog.com.uy/5027/04/lanzamiento-mg4-ev-urban.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (325 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG4 Standard: precio de lista 0 km",
  "v": "USD 24.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG4 Standard: consumo en ciudad y en ruta",
  "v": "7,1 y 5,6 km por kWh (14,1 y 17,7 kWh/100 km)",
  "f": "2024-10-31",
  "l": "https://www.autoblog.com.uy/2024/10/lanzamiento-mg4-standard-2wd-51-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (350 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG S5 EV Comfort: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG S5 EV Comfort: consumo en ciudad y en ruta",
  "v": "6,9 y 6,0 km por kWh (14,4 y 16,6 kWh/100 km)",
  "f": "2026-08-14",
  "l": "https://www.autoblog.com.uy/2026/07/prueba-mgs5-ev-luxury-long-range-622-kwh.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG S5 EV Luxury Long Range: precio de lista 0 km",
  "v": "USD 33.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "MG S5 EV Luxury Long Range: consumo en ciudad y en ruta",
  "v": "6,9 y 6,0 km por kWh (14,4 y 16,6 kWh/100 km)",
  "f": "2026-08-14",
  "l": "https://www.autoblog.com.uy/2026/07/prueba-mgs5-ev-luxury-long-range-622-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "GAC Aion UT: precio de lista 0 km",
  "v": "USD 21.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "GAC Aion UT: consumo en ciudad y en ruta",
  "v": "7,6 y 6,5 km por kWh (13,1 y 15,4 kWh/100 km)",
  "f": "2026-03-06",
  "l": "https://www.autoblog.com.uy/2026/03/prueba-gac-aion-ut-max-60-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "GAC Aion ES: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "GAC Aion ES: consumo en ciudad y en ruta",
  "v": "7,7 y 6,7 km por kWh (13 y 15 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "GAC Aion V Plus: precio de lista 0 km",
  "v": "USD 28.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "GAC Aion V Plus: consumo en ciudad y en ruta",
  "v": "7,4 y 6,3 km por kWh (13,6 y 15,8 kWh/100 km)",
  "f": "2025-09-19",
  "l": "https://www.autoblog.com.uy/2025/09/prueba-gac-aion-v-7526-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "GAC Aion V Max: precio de lista 0 km",
  "v": "USD 31.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "GAC Aion V Max: consumo en ciudad y en ruta",
  "v": "7,4 y 6,3 km por kWh (13,6 y 15,8 kWh/100 km)",
  "f": "2025-09-19",
  "l": "https://www.autoblog.com.uy/2025/09/prueba-gac-aion-v-7526-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "GWM ORA 5 Middle: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "GWM ORA 5 Middle: consumo en ciudad y en ruta",
  "v": "7,1 y 5,8 km por kWh (14,1 y 17,2 kWh/100 km)",
  "f": "2026-09-04",
  "l": "https://www.autoblog.com.uy/2027/06/prueba-gwm-ora-5-high-583-kwh.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "GWM Haval Jolion Max EV Middle: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "GWM Haval Jolion Max EV Middle: consumo en ciudad y en ruta",
  "v": "7,2 y 5,8 km por kWh (13,8 y 17,3 kWh/100 km)",
  "f": "2026-12-11",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-gwm-haval-jolion-max-ev.html?m=0",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (410 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "GWM Haval Jolion Max EV High: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "GWM Haval Jolion Max EV High: consumo en ciudad y en ruta",
  "v": "7,2 y 5,8 km por kWh (13,8 y 17,3 kWh/100 km)",
  "f": "2026-12-11",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-gwm-haval-jolion-max-ev.html?m=0",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (410 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Nevo Q05 Comfort: precio de lista 0 km",
  "v": "USD 22.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Nevo Q05 Comfort: consumo en ciudad y en ruta",
  "v": "7,9 y 6,8 km por kWh (12,6 y 14,8 kWh/100 km)",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/2026/12/prueba-nevo-q05-elite-519-kwh.html?m=0",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Nevo Q05 Luxury: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Nevo Q05 Luxury: consumo en ciudad y en ruta",
  "v": "7,9 y 6,8 km por kWh (12,6 y 14,8 kWh/100 km)",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/2026/12/prueba-nevo-q05-elite-519-kwh.html?m=0",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Arcfox T1 Full: precio de lista 0 km",
  "v": "USD 23.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Arcfox T1 Full: consumo en ciudad y en ruta",
  "v": "7,7 y 6,1 km por kWh (13 y 16,3 kWh/100 km)",
  "f": "2026-05-26",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-arcfox-t1.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (315 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Omoda 4 EV Comfort: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Omoda 4 EV Comfort: consumo en ciudad y en ruta",
  "v": "7,2 y 5,7 km por kWh (13,9 y 17,5 kWh/100 km)",
  "f": "2026-12-02",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-omoda-4-ev.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (465 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Omoda E5 Comfort: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Omoda E5 Comfort: consumo en ciudad y en ruta",
  "v": "7,1 y 5,6 km por kWh (14,1 y 17,7 kWh/100 km)",
  "f": "2026-06-03",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-omoda-e5-restyling.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (350 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Omoda E5 Luxury: precio de lista 0 km",
  "v": "USD 30.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Omoda E5 Luxury: consumo en ciudad y en ruta",
  "v": "7,1 y 5,6 km por kWh (14,1 y 17,7 kWh/100 km)",
  "f": "2026-06-03",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-omoda-e5-restyling.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (450 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Jaecoo 5 EV Comfort: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Jaecoo 5 EV Comfort: consumo en ciudad y en ruta",
  "v": "7,5 y 5,9 km por kWh (13,4 y 16,9 kWh/100 km)",
  "f": "2026-08-05",
  "l": "https://www.autoblog.com.uy/5027/07/lanzamiento-jaecoo-5-ev-comfort.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (461 km NEDC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Bestune Joy 03 Premium: precio de lista 0 km",
  "v": "USD 25.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Bestune Joy 03 Premium: consumo en ciudad y en ruta",
  "v": "7,1 y 5,7 km por kWh (14 y 17,5 kWh/100 km)",
  "f": "2026-11-06",
  "l": "https://www.autoblog.com.uy/2026/10/prueba-bestune-joy-03-exclusive-6147-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Bestune Joy 03 Exclusive: precio de lista 0 km",
  "v": "USD 27.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Bestune Joy 03 Exclusive: consumo en ciudad y en ruta",
  "v": "7,1 y 5,7 km por kWh (14 y 17,5 kWh/100 km)",
  "f": "2026-11-06",
  "l": "https://www.autoblog.com.uy/2026/10/prueba-bestune-joy-03-exclusive-6147-kwh.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Bestune NAT Luxury: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Bestune NAT Luxury: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Forthing Friday EV: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Forthing Friday EV: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Leapmotor B10 Life: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Leapmotor B10 Life: consumo en ciudad y en ruta",
  "v": "6,7 y 6,1 km por kWh (14,9 y 16,5 kWh/100 km)",
  "f": "2026-05-15",
  "l": "https://www.autoblog.com.uy/2026/05/prueba-leapmotor-b10-design-671-kwh.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en otra versión del mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Leapmotor B10 Design: precio de lista 0 km",
  "v": "USD 33.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Leapmotor B10 Design: consumo en ciudad y en ruta",
  "v": "6,7 y 6,1 km por kWh (14,9 y 16,5 kWh/100 km)",
  "f": "2026-05-15",
  "l": "https://www.autoblog.com.uy/2026/05/prueba-leapmotor-b10-design-671-kwh.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Leapmotor C10: precio de lista 0 km",
  "v": "USD 35.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Leapmotor C10: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "iCAUR V23 2WD: precio de lista 0 km",
  "v": "USD 28.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "iCAUR V23 2WD: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Lynk & Co 02 Pro: precio de lista 0 km",
  "v": "USD 33.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Lynk & Co 02 Pro: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Chevrolet Captiva EV Premier: precio de lista 0 km",
  "v": "USD 31.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Chevrolet Captiva EV Premier: consumo en ciudad y en ruta",
  "v": "7,4 y 5,8 km por kWh (13,5 y 17,1 kWh/100 km)",
  "f": "2026-01",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-chevrolet-captiva-ev-premier-60.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Fiat 600e: precio de lista 0 km",
  "v": "USD 32.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Fiat 600e: consumo en ciudad y en ruta",
  "v": "7,7 y 6,2 km por kWh (13 y 16 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Hyundai Elexio Limited: precio de lista 0 km",
  "v": "USD 36.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Hyundai Elexio Limited: consumo en ciudad y en ruta",
  "v": "7,0 y 6,0 km por kWh (14,2 y 16,8 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Jeep Avenger Summit eléctrico: precio de lista 0 km",
  "v": "USD 37.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Jeep Avenger Summit eléctrico: consumo en ciudad y en ruta",
  "v": "7,7 y 6,2 km por kWh (13 y 16 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Estimado por el tamaño del auto: no encontramos una medición."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Kia EV3 Light: precio de lista 0 km",
  "v": "USD 39.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Kia EV3 Light: consumo en ciudad y en ruta",
  "v": "8,0 y 6,1 km por kWh (12,5 y 16,4 kWh/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del EV3 de batería grande, que es casi el mismo auto."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Wuling Macaron Youth: precio de lista 0 km",
  "v": "USD 12.490",
  "f": "2026-12",
  "l": "https://enchufados.uy/novedades/autos-electricos-mas-baratos-uruguay-2026",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Wuling Macaron Youth: consumo en ciudad y en ruta",
  "v": "10,0 y 8,0 km por kWh (10 y 12,5 kWh/100 km)",
  "f": "2026-04-07",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-wuling-macaron.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (215 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Wuling Mini EV: precio de lista 0 km",
  "v": "USD 13.990",
  "f": "2026-12",
  "l": "https://enchufados.uy/novedades/autos-electricos-mas-baratos-uruguay-2026",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Wuling Mini EV: consumo en ciudad y en ruta",
  "v": "9,3 y 7,5 km por kWh (10,7 y 13,4 kWh/100 km)",
  "f": "2026-05-14",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-wuling-mini-ev.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (301 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Wuling Binguo: precio de lista 0 km",
  "v": "USD 18.990",
  "f": "2026-12",
  "l": "https://enchufados.uy/novedades/autos-electricos-mas-baratos-uruguay-2026",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Wuling Binguo: consumo en ciudad y en ruta",
  "v": "8,8 y 6,9 km por kWh (11,4 y 14,4 kWh/100 km)",
  "f": "2026-05-29",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-wuling-binguo-ev.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (410 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Wuling Binguo S: precio de lista 0 km",
  "v": "USD 22.990",
  "f": "2026-12",
  "l": "https://enchufados.uy/novedades/autos-electricos-mas-baratos-uruguay-2026",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Wuling Binguo S: consumo en ciudad y en ruta",
  "v": "8,3 y 6,6 km por kWh (12,1 y 15,2 kWh/100 km)",
  "f": "2026-04-06",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-wuling-bingo-s.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (430 km CLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Toyota bZ4X: precio de lista 0 km",
  "v": "USD 49.990",
  "f": "2026-04-24",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-toyota-bz4x.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Toyota bZ4X: consumo en ciudad y en ruta",
  "v": "7,4 y 5,9 km por kWh (13,5 y 16,9 kWh/100 km)",
  "f": "2026-04-24",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-toyota-bz4x.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (525 km WLTC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Suzuki e Vitara: precio de lista 0 km",
  "v": "USD 35.990",
  "f": "2026-12-03",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-e-vitara.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Suzuki e Vitara: consumo en ciudad y en ruta",
  "v": "7,2 y 5,7 km por kWh (13,8 y 17,4 kWh/100 km)",
  "f": "2026-12-03",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-e-vitara.html",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (426 km WLTP), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos eléctricos",
  "n": "Riddara RD6 Eco 55 (pickup): precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://enchufados.uy/novedades/autos-electricos-mas-baratos-uruguay-2026",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos eléctricos",
  "n": "Riddara RD6 Eco 55 (pickup): consumo en ciudad y en ruta",
  "v": "5,2 y 4,1 km por kWh (19,4 y 24,4 kWh/100 km)",
  "f": "2026-12-09",
  "l": "https://enchufados.uy/novedades/autos-electricos-mas-baratos-uruguay-2026",
  "t": "estimado",
  "d": true,
  "o": "Calculado con la autonomía publicada (298 km NEDC), ajustada a lo que miden las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix LT 1.0 M/T: precio de lista 0 km",
  "v": "USD 18.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix LT 1.0 M/T: consumo en ciudad y en ruta",
  "v": "15,9 y 19,2 km por litro (6,3 y 5,2 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,5 y 16,3 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix LTZ 1.0 Turbo M/T: precio de lista 0 km",
  "v": "USD 22.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix LTZ 1.0 Turbo M/T: consumo en ciudad y en ruta",
  "v": "16,1 y 20,8 km por litro (6,2 y 4,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,7 y 17,7 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix RS 1.0 Turbo A/T: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix RS 1.0 Turbo A/T: consumo en ciudad y en ruta",
  "v": "15,6 y 20,8 km por litro (6,4 y 4,8 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Onix Premier."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix Plus LT 1.0 M/T: precio de lista 0 km",
  "v": "USD 19.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix Plus LT 1.0 M/T: consumo en ciudad y en ruta",
  "v": "16,4 y 20,0 km por litro (6,1 y 5 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,9 y 17,1 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix Plus LTZ 1.0 Turbo M/T: precio de lista 0 km",
  "v": "USD 23.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix Plus LTZ 1.0 Turbo M/T: consumo en ciudad y en ruta",
  "v": "15,6 y 20,0 km por litro (6,4 y 5 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,3 y 16,8 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix Plus Premier 1.0 Turbo A/T: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Onix Plus Premier 1.0 Turbo A/T: consumo en ciudad y en ruta",
  "v": "14,5 y 18,9 km por litro (6,9 y 5,3 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,2 y 16,0 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Sonic Premier 1.0 Turbo A/T: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Sonic Premier 1.0 Turbo A/T: consumo en ciudad y en ruta",
  "v": "13,9 y 17,9 km por litro (7,2 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Onix automático en la tabla de INMETRO, con algo más por el tamaño."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Tracker LTZ 1.2 Turbo A/T: precio de lista 0 km",
  "v": "USD 31.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Tracker LTZ 1.2 Turbo A/T: consumo en ciudad y en ruta",
  "v": "11,8 y 17,9 km por litro (8,5 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Medido en la Tracker LT, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Tracker Premier 1.2 Turbo A/T: precio de lista 0 km",
  "v": "USD 33.790",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Tracker Premier 1.2 Turbo A/T: consumo en ciudad y en ruta",
  "v": "11,8 y 17,9 km por litro (8,5 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Medido en la Tracker LT, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Montana LT 1.2 Turbo A/T: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Montana LT 1.2 Turbo A/T: consumo en ciudad y en ruta",
  "v": "13,0 y 15,9 km por litro (7,7 y 6,3 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,0 y 13,5 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Montana Premier 1.2 Turbo A/T: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chevrolet Montana Premier 1.2 Turbo A/T: consumo en ciudad y en ruta",
  "v": "13,0 y 15,9 km por litro (7,7 y 6,3 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,0 y 13,5 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën C3 Live 1.0 M/T: precio de lista 0 km",
  "v": "USD 15.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën C3 Live 1.0 M/T: consumo en ciudad y en ruta",
  "v": "15,6 y 17,2 km por litro (6,4 y 5,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,2 y 14,5 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën C3 Feel 1.0 M/T: precio de lista 0 km",
  "v": "USD 17.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën C3 Feel 1.0 M/T: consumo en ciudad y en ruta",
  "v": "15,6 y 17,2 km por litro (6,4 y 5,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,2 y 14,5 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën C3 You! 1.0 Turbo CVT: precio de lista 0 km",
  "v": "USD 22.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën C3 You! 1.0 Turbo CVT: consumo en ciudad y en ruta",
  "v": "13,5 y 15,2 km por litro (7,4 y 6,6 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,5 y 12,9 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën Basalt Live Pack 1.0 M/T: precio de lista 0 km",
  "v": "USD 15.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën Basalt Live Pack 1.0 M/T: consumo en ciudad y en ruta",
  "v": "15,6 y 16,9 km por litro (6,4 y 5,9 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,2 y 14,3 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën Basalt Feel 1.0 M/T: precio de lista 0 km",
  "v": "USD 16.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Citroën Basalt Feel 1.0 M/T: consumo en ciudad y en ruta",
  "v": "15,6 y 16,9 km por litro (6,4 y 5,9 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,2 y 14,3 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Mobi Trekking 1.0 M/T: precio de lista 0 km",
  "v": "USD 16.390",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Mobi Trekking 1.0 M/T: consumo en ciudad y en ruta",
  "v": "16,4 y 17,9 km por litro (6,1 y 5,6 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 14,0 y 15,1 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Argo Endurance 1.3 M/T: precio de lista 0 km",
  "v": "USD 17.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Argo Endurance 1.3 M/T: consumo en ciudad y en ruta",
  "v": "15,2 y 17,2 km por litro (6,6 y 5,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,9 y 14,7 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Argo Trekking 1.3 M/T: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Argo Trekking 1.3 M/T: consumo en ciudad y en ruta",
  "v": "15,2 y 17,2 km por litro (6,6 y 5,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,9 y 14,7 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Pulse Drive 1.3 M/T: precio de lista 0 km",
  "v": "USD 23.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Pulse Drive 1.3 M/T: consumo en ciudad y en ruta",
  "v": "14,9 y 17,2 km por litro (6,7 y 5,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,6 y 14,5 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Pulse Drive 1.3 CVT: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Pulse Drive 1.3 CVT: consumo en ciudad y en ruta",
  "v": "15,4 y 17,2 km por litro (6,5 y 5,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,0 y 14,7 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Fastback Impetus T200 1.0 CVT: precio de lista 0 km",
  "v": "USD 28.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Fastback Impetus T200 1.0 CVT: consumo en ciudad y en ruta",
  "v": "14,3 y 16,9 km por litro (7 y 5,9 L/100 km)",
  "f": "2023-05-05",
  "l": "https://www.autoblog.com.uy/2023/05/prueba-fiat-fastback-impetus-t200-10-cvt.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Strada Endurance Cabina Plus 1.3 M/T: precio de lista 0 km",
  "v": "USD 16.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Strada Endurance Cabina Plus 1.3 M/T: consumo en ciudad y en ruta",
  "v": "15,4 y 17,2 km por litro (6,5 y 5,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,0 y 14,7 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Strada Volcano Cabina Doble 1.3 CVT: precio de lista 0 km",
  "v": "USD 21.290",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Strada Volcano Cabina Doble 1.3 CVT: consumo en ciudad y en ruta",
  "v": "14,9 y 15,9 km por litro (6,7 y 6,3 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,6 y 13,5 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Toro Freedom 1.3 T270 A/T: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Toro Freedom 1.3 T270 A/T: consumo en ciudad y en ruta",
  "v": "11,1 y 12,8 km por litro (9 y 7,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 9,4 y 10,8 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Toro Volcano 1.3 T270 A/T: precio de lista 0 km",
  "v": "USD 32.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Fiat Toro Volcano 1.3 T270 A/T: consumo en ciudad y en ruta",
  "v": "11,1 y 12,8 km por litro (9 y 7,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 9,4 y 10,8 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Honda WR-V Sport 1.5 CVT: precio de lista 0 km",
  "v": "USD 27.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Honda WR-V Sport 1.5 CVT: consumo en ciudad y en ruta",
  "v": "14,1 y 15,2 km por litro (7,1 y 6,6 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,0 y 12,8 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Honda WR-V EX-L 1.5 CVT: precio de lista 0 km",
  "v": "USD 31.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Honda WR-V EX-L 1.5 CVT: consumo en ciudad y en ruta",
  "v": "14,1 y 15,2 km por litro (7,1 y 6,6 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,0 y 12,8 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Honda HR-V EX-L 1.5 CVT: precio de lista 0 km",
  "v": "USD 34.900",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Honda HR-V EX-L 1.5 CVT: consumo en ciudad y en ruta",
  "v": "14,7 y 16,4 km por litro (6,8 y 6,1 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,5 y 13,9 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20 1.0 Comfort M/T: precio de lista 0 km",
  "v": "USD 16.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20 1.0 Comfort M/T: consumo en ciudad y en ruta",
  "v": "15,6 y 18,2 km por litro (6,4 y 5,5 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,3 y 15,4 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20 1.0 Premium M/T: precio de lista 0 km",
  "v": "USD 19.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20 1.0 Premium M/T: consumo en ciudad y en ruta",
  "v": "15,6 y 18,2 km por litro (6,4 y 5,5 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,3 y 15,4 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20 1.6 Premium A/T: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20 1.6 Premium A/T: consumo en ciudad y en ruta",
  "v": "13,5 y 17,9 km por litro (7,4 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "El del 1.6 manual, con algo más por la caja automática."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20S 1.0 Comfort M/T: precio de lista 0 km",
  "v": "USD 18.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20S 1.0 Comfort M/T: consumo en ciudad y en ruta",
  "v": "15,9 y 18,2 km por litro (6,3 y 5,5 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,4 y 15,4 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20S 1.0 Premium M/T: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20S 1.0 Premium M/T: consumo en ciudad y en ruta",
  "v": "15,9 y 18,2 km por litro (6,3 y 5,5 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,4 y 15,4 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20S 1.6 Premium M/T: precio de lista 0 km",
  "v": "USD 23.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai HB20S 1.6 Premium M/T: consumo en ciudad y en ruta",
  "v": "14,5 y 18,9 km por litro (6,9 y 5,3 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del HB20 1.6 manual."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai Creta Limited 1.0 T-GDi A/T: precio de lista 0 km",
  "v": "USD 32.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai Creta Limited 1.0 T-GDi A/T: consumo en ciudad y en ruta",
  "v": "13,3 y 15,4 km por litro (7,5 y 6,5 L/100 km)",
  "f": "2022-08",
  "l": "https://www.autoblog.com.uy/2022/08/prueba-hyundai-creta-limited-10-t-gdi-at.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai Kona Hybrid Safe 1.6 DCT: precio de lista 0 km",
  "v": "USD 39.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Hyundai Kona Hybrid Safe 1.6 DCT: consumo en ciudad y en ruta",
  "v": "25,0 y 19,2 km por litro (4 y 5,2 L/100 km)",
  "f": "2024-07-19",
  "l": "https://www.autoblog.com.uy/2024/07/prueba-doble-hyundai-kona-hybrid-safe.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely GX3 Pro GB 1.5 M/T: precio de lista 0 km",
  "v": "USD 16.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely GX3 Pro GB 1.5 M/T: consumo en ciudad y en ruta",
  "v": "12,2 y 15,9 km por litro (8,2 y 6,3 L/100 km)",
  "f": "2019-07-26",
  "l": "https://www.autoblog.com.uy/2019/07/prueba-geely-gx3-15-gf.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en el GX3 manual de 2019, con motor 1.5."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely GX3 Pro GC 1.5 M/T: precio de lista 0 km",
  "v": "USD 17.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely GX3 Pro GC 1.5 M/T: consumo en ciudad y en ruta",
  "v": "12,2 y 15,9 km por litro (8,2 y 6,3 L/100 km)",
  "f": "2019-07-26",
  "l": "https://www.autoblog.com.uy/2019/07/prueba-geely-gx3-15-gf.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en el GX3 manual de 2019, con motor 1.5."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely GX3 Pro GF 1.5 CVT: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely GX3 Pro GF 1.5 CVT: consumo en ciudad y en ruta",
  "v": "12,2 y 15,9 km por litro (8,2 y 6,3 L/100 km)",
  "f": "2019-07-26",
  "l": "https://www.autoblog.com.uy/2019/07/prueba-geely-gx3-15-gf.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en el GX3 manual de 2019, con motor 1.5."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely Cityray GC 1.5T DCT: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely Cityray GC 1.5T DCT: consumo en ciudad y en ruta",
  "v": "13,9 y 17,5 km por litro (7,2 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el de la Cityray GK, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely Cityray GF 1.5T DCT: precio de lista 0 km",
  "v": "USD 33.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Geely Cityray GF 1.5T DCT: consumo en ciudad y en ruta",
  "v": "13,9 y 17,5 km por litro (7,2 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el de la Cityray GK, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "GWM Haval Jolion Elite 1.5T M/T: precio de lista 0 km",
  "v": "USD 19.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "GWM Haval Jolion Elite 1.5T M/T: consumo en ciudad y en ruta",
  "v": "12,5 y 14,5 km por litro (8 y 6,9 L/100 km)",
  "f": "2022-10",
  "l": "https://www.autoblog.com.uy/2022/10/prueba-haval-jolion-top-15-gdit-7dct.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la versión 2022."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "GWM Haval Jolion Deluxe 1.5T DCT: precio de lista 0 km",
  "v": "USD 21.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "GWM Haval Jolion Deluxe 1.5T DCT: consumo en ciudad y en ruta",
  "v": "12,5 y 14,5 km por litro (8 y 6,9 L/100 km)",
  "f": "2022-10",
  "l": "https://www.autoblog.com.uy/2022/10/prueba-haval-jolion-top-15-gdit-7dct.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la versión 2022."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chery Tiggo 2 Pro 1.5 M/T: precio de lista 0 km",
  "v": "USD 16.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chery Tiggo 2 Pro 1.5 M/T: consumo en ciudad y en ruta",
  "v": "12,7 y 16,1 km por litro (7,9 y 6,2 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Medido en el Tiggo 2 Pro 1.0 turbo. Este lleva otro motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chery Tiggo 2 Pro 1.5 CVT: precio de lista 0 km",
  "v": "USD 21.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chery Tiggo 2 Pro 1.5 CVT: consumo en ciudad y en ruta",
  "v": "12,7 y 16,1 km por litro (7,9 y 6,2 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Medido en el Tiggo 2 Pro 1.0 turbo. Este lleva otro motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chery Tiggo 4 CSH Luxury 1.5 híbrido: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chery Tiggo 4 CSH Luxury 1.5 híbrido: consumo en ciudad y en ruta",
  "v": "20,8 y 16,7 km por litro (4,8 y 6 L/100 km)",
  "f": "2026-11-30",
  "l": "https://autotest.com.ar/pruebas/chery-tiggo-4-hibrido-test-drive/",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autotest, de Argentina. En ruta, a 100 km/h."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chery Tiggo 4 CSH Premium 1.5 híbrido: precio de lista 0 km",
  "v": "USD 30.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Chery Tiggo 4 CSH Premium 1.5 híbrido: consumo en ciudad y en ruta",
  "v": "20,8 y 16,7 km por litro (4,8 y 6 L/100 km)",
  "f": "2026-11-30",
  "l": "https://autotest.com.ar/pruebas/chery-tiggo-4-hibrido-test-drive/",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autotest, de Argentina. En ruta, a 100 km/h."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia Soluto LX Plus 1.4 M/T: precio de lista 0 km",
  "v": "USD 17.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia Soluto LX Plus 1.4 M/T: consumo en ciudad y en ruta",
  "v": "13,7 y 17,9 km por litro (7,3 y 5,6 L/100 km)",
  "f": "2019-09-26",
  "l": "https://www.autoblog.com.uy/2019/09/prueba-kia-soluto-ex-plus-14-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la versión manual de 2019."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia Soluto LX Plus 1.4 A/T: precio de lista 0 km",
  "v": "USD 19.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia Soluto LX Plus 1.4 A/T: consumo en ciudad y en ruta",
  "v": "13,7 y 17,9 km por litro (7,3 y 5,6 L/100 km)",
  "f": "2019-09-26",
  "l": "https://www.autoblog.com.uy/2019/09/prueba-kia-soluto-ex-plus-14-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la versión manual de 2019."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia K3 Sedán LX 1.4 M/T: precio de lista 0 km",
  "v": "USD 23.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia K3 Sedán LX 1.4 M/T: consumo en ciudad y en ruta",
  "v": "14,7 y 16,9 km por litro (6,8 y 5,9 L/100 km)",
  "f": "2024-05-10",
  "l": "https://www.autoblog.com.uy/2024/05/prueba-doble-kia-k3-cross-y-sedan-gt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la GT-Line automática."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia K3 Sedán EX 1.4 A/T: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia K3 Sedán EX 1.4 A/T: consumo en ciudad y en ruta",
  "v": "14,7 y 16,9 km por litro (6,8 y 5,9 L/100 km)",
  "f": "2024-05-10",
  "l": "https://www.autoblog.com.uy/2024/05/prueba-doble-kia-k3-cross-y-sedan-gt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la GT-Line automática."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia K3 Cross LX 1.4 M/T: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia K3 Cross LX 1.4 M/T: consumo en ciudad y en ruta",
  "v": "14,9 y 16,9 km por litro (6,7 y 5,9 L/100 km)",
  "f": "2024-05-10",
  "l": "https://www.autoblog.com.uy/2024/05/prueba-doble-kia-k3-cross-y-sedan-gt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la GT-Line automática."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia K3 Cross EX 1.4 A/T: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Kia K3 Cross EX 1.4 A/T: consumo en ciudad y en ruta",
  "v": "14,9 y 16,9 km por litro (6,7 y 5,9 L/100 km)",
  "f": "2024-05-10",
  "l": "https://www.autoblog.com.uy/2024/05/prueba-doble-kia-k3-cross-y-sedan-gt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la GT-Line automática."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Jeep Avenger Altitude T200 MHEV 1.0 CVT: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Jeep Avenger Altitude T200 MHEV 1.0 CVT: consumo en ciudad y en ruta",
  "v": "14,5 y 17,5 km por litro (6,9 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Peugeot 2008, que comparte motor y caja."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Jeep Avenger Longitude T200 MHEV 1.0 CVT: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Jeep Avenger Longitude T200 MHEV 1.0 CVT: consumo en ciudad y en ruta",
  "v": "14,5 y 17,5 km por litro (6,9 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Peugeot 2008, que comparte motor y caja."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Jeep Renegade Altitude 1.3 T270 A/T: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Jeep Renegade Altitude 1.3 T270 A/T: consumo en ciudad y en ruta",
  "v": "13,2 y 14,7 km por litro (7,6 y 6,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,1 y 12,4 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Jeep Compass Sport 1.3 T270 A/T: precio de lista 0 km",
  "v": "USD 34.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Jeep Compass Sport 1.3 T270 A/T: consumo en ciudad y en ruta",
  "v": "11,9 y 14,3 km por litro (8,4 y 7 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 10,1 y 12,1 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Versa Drive Sense 1.6 M/T: precio de lista 0 km",
  "v": "USD 23.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Versa Drive Sense 1.6 M/T: consumo en ciudad y en ruta",
  "v": "13,5 y 17,5 km por litro (7,4 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Versa automático."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Versa Sense 1.6 M/T: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Versa Sense 1.6 M/T: consumo en ciudad y en ruta",
  "v": "13,5 y 17,5 km por litro (7,4 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Versa automático."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Versa Advance 1.6 CVT: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Versa Advance 1.6 CVT: consumo en ciudad y en ruta",
  "v": "13,5 y 17,9 km por litro (7,4 y 5,6 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,5 y 15,0 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Magnite Advance 1.0 Turbo M/T: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Magnite Advance 1.0 Turbo M/T: consumo en ciudad y en ruta",
  "v": "15,4 y 17,2 km por litro (6,5 y 5,8 L/100 km)",
  "f": "2026-01-08",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-nissan-magnite-10-turbo.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la Exclusive CVT."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Magnite Advance 1.0 Turbo CVT: precio de lista 0 km",
  "v": "USD 26.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Magnite Advance 1.0 Turbo CVT: consumo en ciudad y en ruta",
  "v": "15,4 y 17,2 km por litro (6,5 y 5,8 L/100 km)",
  "f": "2026-01-08",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-nissan-magnite-10-turbo.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la Exclusive CVT."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Kicks Sense 1.0T EDC: precio de lista 0 km",
  "v": "USD 31.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Kicks Sense 1.0T EDC: consumo en ciudad y en ruta",
  "v": "16,1 y 18,2 km por litro (6,2 y 5,5 L/100 km)",
  "f": "2026-01-23",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-nissan-kicks-10t-advance-edc.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Kicks Exclusive 1.0T EDC: precio de lista 0 km",
  "v": "USD 36.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Nissan Kicks Exclusive 1.0T EDC: consumo en ciudad y en ruta",
  "v": "16,1 y 18,2 km por litro (6,2 y 5,5 L/100 km)",
  "f": "2026-01-23",
  "l": "https://www.autoblog.com.uy/2026/01/prueba-nissan-kicks-10t-advance-edc.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Peugeot 208 Active 1.0 M/T: precio de lista 0 km",
  "v": "USD 17.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Peugeot 208 Active 1.0 M/T: consumo en ciudad y en ruta",
  "v": "16,1 y 18,2 km por litro (6,2 y 5,5 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,6 y 15,3 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Peugeot 208 Style 1.0 M/T: precio de lista 0 km",
  "v": "USD 19.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Peugeot 208 Style 1.0 M/T: consumo en ciudad y en ruta",
  "v": "16,1 y 18,2 km por litro (6,2 y 5,5 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,6 y 15,3 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Peugeot 208 GT T200 MHEV 1.0 CVT: precio de lista 0 km",
  "v": "USD 25.490",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Peugeot 208 GT T200 MHEV 1.0 CVT: consumo en ciudad y en ruta",
  "v": "15,4 y 16,4 km por litro (6,5 y 6,1 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,0 y 13,9 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Peugeot 2008 GT T200 MHEV 1.0 CVT: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-12",
  "l": "https://www.autoblog.com.uy/p/precios-0km.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Peugeot 2008 GT T200 MHEV 1.0 CVT: consumo en ciudad y en ruta",
  "v": "14,5 y 17,5 km por litro (6,9 y 5,7 L/100 km)",
  "f": "2024-10-18",
  "l": "https://www.autoblog.com.uy/2024/10/prueba-peugeot-2008-gt-10-turbo-200-cvt.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kwid Evolution 1.0 SCe M/T: precio de lista 0 km",
  "v": "USD 14.500",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-0km-mas-baratos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kwid Evolution 1.0 SCe M/T: consumo en ciudad y en ruta",
  "v": "13,5 y 21,7 km por litro (7,4 y 4,6 L/100 km)",
  "f": "2017-12",
  "l": "https://www.autoblog.com.uy/2017/12/prueba-renault-kwid-intense-10.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Kwid Intense 1.0 de 2017."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kwid Techno 1.0 SCe M/T: precio de lista 0 km",
  "v": "USD 15.200",
  "f": "2026-09-24",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kwid Techno 1.0 SCe M/T: consumo en ciudad y en ruta",
  "v": "13,5 y 21,7 km por litro (7,4 y 4,6 L/100 km)",
  "f": "2017-12",
  "l": "https://www.autoblog.com.uy/2017/12/prueba-renault-kwid-intense-10.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Kwid Intense 1.0 de 2017."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kwid Bitono 1.0 SCe M/T: precio de lista 0 km",
  "v": "USD 15.600",
  "f": "2026-09-24",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kwid Bitono 1.0 SCe M/T: consumo en ciudad y en ruta",
  "v": "13,5 y 21,7 km por litro (7,4 y 4,6 L/100 km)",
  "f": "2017-12",
  "l": "https://www.autoblog.com.uy/2017/12/prueba-renault-kwid-intense-10.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Kwid Intense 1.0 de 2017."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Clio V Zen 1.0 TCe M/T: precio de lista 0 km",
  "v": "USD 24.490",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Clio V Zen 1.0 TCe M/T: consumo en ciudad y en ruta",
  "v": "14,5 y 18,9 km por litro (6,9 y 5,3 L/100 km)",
  "f": "2023-03",
  "l": "https://www.autoblog.com.uy/2023/03/prueba-renault-clio-intens-10-tce-100-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Intens; son los mejores registros de la prueba, no promedios."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Clio V Intens 1.0 TCe M/T: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Clio V Intens 1.0 TCe M/T: consumo en ciudad y en ruta",
  "v": "14,5 y 18,9 km por litro (6,9 y 5,3 L/100 km)",
  "f": "2023-03",
  "l": "https://www.autoblog.com.uy/2023/03/prueba-renault-clio-intens-10-tce-100-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Intens; son los mejores registros de la prueba, no promedios."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Sandero Life 1.0 M/T: precio de lista 0 km",
  "v": "USD 17.490",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Sandero Life 1.0 M/T: consumo en ciudad y en ruta",
  "v": "14,9 y 20,4 km por litro (6,7 y 4,9 L/100 km)",
  "f": "2020-01-08",
  "l": "https://www.autoblog.com.uy/2020/01/contacto-renault-sandero-zen-10.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Sandero Zen 1.0 (ciudad aproximado)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Sandero Zen 1.0 M/T: precio de lista 0 km",
  "v": "USD 17.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Sandero Zen 1.0 M/T: consumo en ciudad y en ruta",
  "v": "14,9 y 20,4 km por litro (6,7 y 4,9 L/100 km)",
  "f": "2020-01-08",
  "l": "https://www.autoblog.com.uy/2020/01/contacto-renault-sandero-zen-10.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Sandero Zen 1.0 (ciudad aproximado)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Logan Zen 1.0 M/T: precio de lista 0 km",
  "v": "USD 19.290",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Logan Zen 1.0 M/T: consumo en ciudad y en ruta",
  "v": "14,9 y 20,4 km por litro (6,7 y 4,9 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Sandero 1.0, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Stepway Zen 1.0 M/T: precio de lista 0 km",
  "v": "USD 18.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Stepway Zen 1.0 M/T: consumo en ciudad y en ruta",
  "v": "14,9 y 20,4 km por litro (6,7 y 4,9 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Sandero 1.0, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Stepway Zen 1.6 M/T: precio de lista 0 km",
  "v": "USD 21.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Stepway Zen 1.6 M/T: consumo en ciudad y en ruta",
  "v": "13,7 y 17,9 km por litro (7,3 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Duster 1.6 manual, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Stepway Intens 1.6 CVT: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Stepway Intens 1.6 CVT: consumo en ciudad y en ruta",
  "v": "13,3 y 17,5 km por litro (7,5 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Duster 1.6 CVT."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kardian Evolution 1.0 TCe 120 EDC: precio de lista 0 km",
  "v": "USD 25.800",
  "f": "2025-09-01",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
  "t": "mercado",
  "d": true,
  "o": "El precio es de setiembre de 2025. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kardian Evolution 1.0 TCe 120 EDC: consumo en ciudad y en ruta",
  "v": "16,4 y 19,6 km por litro (6,1 y 5,1 L/100 km)",
  "f": "2024-08-30",
  "l": "https://www.autoblog.com.uy/2024/08/prueba-renault-kardian-premiere-edition.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la Première Edition (mismo motor y caja)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kardian Techno 1.0 TCe 120 EDC: precio de lista 0 km",
  "v": "USD 27.500",
  "f": "2025-09-01",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
  "t": "mercado",
  "d": true,
  "o": "El precio es de setiembre de 2025. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kardian Techno 1.0 TCe 120 EDC: consumo en ciudad y en ruta",
  "v": "16,4 y 19,6 km por litro (6,1 y 5,1 L/100 km)",
  "f": "2024-08-30",
  "l": "https://www.autoblog.com.uy/2024/08/prueba-renault-kardian-premiere-edition.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la Première Edition (mismo motor y caja)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kardian Iconic 1.0 TCe 120 EDC: precio de lista 0 km",
  "v": "USD 30.000",
  "f": "2025-09-01",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
  "t": "mercado",
  "d": true,
  "o": "El precio es de setiembre de 2025. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Kardian Iconic 1.0 TCe 120 EDC: consumo en ciudad y en ruta",
  "v": "16,4 y 19,6 km por litro (6,1 y 5,1 L/100 km)",
  "f": "2024-08-30",
  "l": "https://www.autoblog.com.uy/2024/08/prueba-renault-kardian-premiere-edition.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la Première Edition (mismo motor y caja)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Duster Intens Plus 1.6 SCe M/T: precio de lista 0 km",
  "v": "USD 25.800",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Duster Intens Plus 1.6 SCe M/T: consumo en ciudad y en ruta",
  "v": "13,7 y 17,9 km por litro (7,3 y 5,6 L/100 km)",
  "f": "2020-10-08",
  "l": "https://www.autoblog.com.uy/2020/10/prueba-doble-renault-duster-zen-techno.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Duster 2020 1.6 M/T."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Duster Intens Plus 1.6 SCe CVT: precio de lista 0 km",
  "v": "USD 26.800",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Duster Intens Plus 1.6 SCe CVT: consumo en ciudad y en ruta",
  "v": "13,3 y 17,5 km por litro (7,5 y 5,7 L/100 km)",
  "f": "2020-10-08",
  "l": "https://www.autoblog.com.uy/2020/10/prueba-doble-renault-duster-zen-techno.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Duster 2020 1.6 CVT."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Duster Iconic Plus 1.6 SCe CVT: precio de lista 0 km",
  "v": "USD 30.800",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Duster Iconic Plus 1.6 SCe CVT: consumo en ciudad y en ruta",
  "v": "13,3 y 17,5 km por litro (7,5 y 5,7 L/100 km)",
  "f": "2020-10-08",
  "l": "https://www.autoblog.com.uy/2020/10/prueba-doble-renault-duster-zen-techno.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Duster 2020 1.6 CVT."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Duster Iconic Plus 1.3 TCe CVT: precio de lista 0 km",
  "v": "USD 31.200",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Duster Iconic Plus 1.3 TCe CVT: consumo en ciudad y en ruta",
  "v": "13,3 y 17,5 km por litro (7,5 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Duster 1.6 CVT."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Boreal Evolution 1.3 TCe EDC: precio de lista 0 km",
  "v": "USD 36.000",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Boreal Evolution 1.3 TCe EDC: consumo en ciudad y en ruta",
  "v": "16,1 y 18,9 km por litro (6,2 y 5,3 L/100 km)",
  "f": "2026-05-07",
  "l": "https://www.autoblog.com.uy/2026/05/prueba-renault-boreal-iconic-13-tce-156.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la Iconic."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Boreal Iconic 1.3 TCe EDC: precio de lista 0 km",
  "v": "USD 41.000",
  "f": "2026-05-07",
  "l": "https://www.autoblog.com.uy/2026/05/prueba-renault-boreal-iconic-13-tce-156.html",
  "t": "mercado",
  "d": true,
  "o": "El precio es de mayo de 2026. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Boreal Iconic 1.3 TCe EDC: consumo en ciudad y en ruta",
  "v": "16,1 y 18,9 km por litro (6,2 y 5,3 L/100 km)",
  "f": "2026-05-07",
  "l": "https://www.autoblog.com.uy/2026/05/prueba-renault-boreal-iconic-13-tce-156.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la Iconic."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Oroch Cargo 1.6 SCe M/T: precio de lista 0 km",
  "v": "USD 19.800",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Oroch Cargo 1.6 SCe M/T: consumo en ciudad y en ruta",
  "v": "13,7 y 17,9 km por litro (7,3 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Duster 1.6 manual, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Oroch Zen 1.6 SCe M/T: precio de lista 0 km",
  "v": "USD 23.000",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Oroch Zen 1.6 SCe M/T: consumo en ciudad y en ruta",
  "v": "13,7 y 17,9 km por litro (7,3 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Duster 1.6 manual, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Oroch Intens Outsider 1.6 SCe M/T: precio de lista 0 km",
  "v": "USD 24.600",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Oroch Intens Outsider 1.6 SCe M/T: consumo en ciudad y en ruta",
  "v": "13,7 y 17,9 km por litro (7,3 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Duster 1.6 manual, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Oroch Intens 1.3 TCe CVT: precio de lista 0 km",
  "v": "USD 26.000",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/renault",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Renault Oroch Intens 1.3 TCe CVT: consumo en ciudad y en ruta",
  "v": "13,3 y 17,5 km por litro (7,5 y 5,7 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Duster 1.6 CVT."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Alto 1.0 GL M/T: precio de lista 0 km",
  "v": "USD 13.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-0km-mas-baratos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Alto 1.0 GL M/T: consumo en ciudad y en ruta",
  "v": "17,9 y 24,4 km por litro (5,6 y 4,1 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Celerio, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Celerio 1.0 GL M/T: precio de lista 0 km",
  "v": "USD 15.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-0km-mas-baratos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Celerio 1.0 GL M/T: consumo en ciudad y en ruta",
  "v": "17,9 y 24,4 km por litro (5,6 y 4,1 L/100 km)",
  "f": "2022-05-27",
  "l": "https://www.autoblog.com.uy/2022/05/prueba-doble-suzuki-celerio-10-gl-mt-y.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Celerio 1.0 GL AMT: precio de lista 0 km",
  "v": "USD 17.290",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-0km-mas-baratos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Celerio 1.0 GL AMT: consumo en ciudad y en ruta",
  "v": "17,5 y 23,8 km por litro (5,7 y 4,2 L/100 km)",
  "f": "2022-05-27",
  "l": "https://www.autoblog.com.uy/2022/05/prueba-doble-suzuki-celerio-10-gl-mt-y.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Swift Hybrid 1.2 GL CVT: precio de lista 0 km",
  "v": "USD 18.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-0km-mas-baratos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Swift Hybrid 1.2 GL CVT: consumo en ciudad y en ruta",
  "v": "21,7 y 25,0 km por litro (4,6 y 4 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Swift Hybrid manual, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Swift Hybrid 1.2 GLX M/T: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/suzuki",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Swift Hybrid 1.2 GLX M/T: consumo en ciudad y en ruta",
  "v": "21,7 y 25,0 km por litro (4,6 y 4 L/100 km)",
  "f": "2025-06-13",
  "l": "https://www.autoblog.com.uy/2025/06/prueba-suzuki-swift-hybrid-12-glx-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el GLX M/T 2025."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Swift Hybrid 1.2 GLX CVT: precio de lista 0 km",
  "v": "USD 22.990",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/suzuki",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Swift Hybrid 1.2 GLX CVT: consumo en ciudad y en ruta",
  "v": "21,7 y 25,0 km por litro (4,6 y 4 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Swift Hybrid manual, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Dzire Hybrid 1.2 GLX M/T: precio de lista 0 km",
  "v": "USD 18.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-hibridos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Dzire Hybrid 1.2 GLX M/T: consumo en ciudad y en ruta",
  "v": "21,7 y 25,0 km por litro (4,6 y 4 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Swift Hybrid manual, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Dzire Hybrid 1.2 GLX CVT: precio de lista 0 km",
  "v": "USD 20.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-0km-mas-baratos-uruguay",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Dzire Hybrid 1.2 GLX CVT: consumo en ciudad y en ruta",
  "v": "21,7 y 25,0 km por litro (4,6 y 4 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Swift Hybrid manual, con el mismo motor."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Fronx Hybrid 1.5 GL M/T: precio de lista 0 km",
  "v": "USD 22.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-hibridos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Fronx Hybrid 1.5 GL M/T: consumo en ciudad y en ruta",
  "v": "16,7 y 20,4 km por litro (6 y 4,9 L/100 km)",
  "f": "2025-07-10",
  "l": "https://www.autofact.cl/blog/comprar-auto/modelos/suzuki-fronx",
  "t": "estimado",
  "d": true,
  "o": "Es el homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Fronx Hybrid 1.5 GL A/T: precio de lista 0 km",
  "v": "USD 24.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Fronx Hybrid 1.5 GL A/T: consumo en ciudad y en ruta",
  "v": "16,7 y 20,4 km por litro (6 y 4,9 L/100 km)",
  "f": "2025-07-10",
  "l": "https://www.autofact.cl/blog/comprar-auto/modelos/suzuki-fronx",
  "t": "estimado",
  "d": true,
  "o": "Es el homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Fronx Hybrid 1.5 GLX M/T: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Fronx Hybrid 1.5 GLX M/T: consumo en ciudad y en ruta",
  "v": "16,7 y 20,4 km por litro (6 y 4,9 L/100 km)",
  "f": "2025-07-10",
  "l": "https://www.autofact.cl/blog/comprar-auto/modelos/suzuki-fronx",
  "t": "estimado",
  "d": true,
  "o": "Es el homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Fronx Hybrid 1.5 GLX A/T: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Suzuki Fronx Hybrid 1.5 GLX A/T: consumo en ciudad y en ruta",
  "v": "16,7 y 20,4 km por litro (6 y 4,9 L/100 km)",
  "f": "2025-07-10",
  "l": "https://www.autofact.cl/blog/comprar-auto/modelos/suzuki-fronx",
  "t": "estimado",
  "d": true,
  "o": "Es el homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Polo Track 1.0 MPI M/T: precio de lista 0 km",
  "v": "USD 16.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-0km-mas-baratos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Polo Track 1.0 MPI M/T: consumo en ciudad y en ruta",
  "v": "16,4 y 20,4 km por litro (6,1 y 4,9 L/100 km)",
  "f": "2025-10-01",
  "l": "https://www.autoblog.com.uy/2025/10/contacto-volkswagen-polo-track-10-mpi.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Polo Comfortline: precio de lista 0 km",
  "v": "USD 24.490",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Polo Comfortline: consumo en ciudad y en ruta",
  "v": "15,4 y 18,9 km por litro (6,5 y 5,3 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 13,1 y 16,1 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Polo Highline A/T: precio de lista 0 km",
  "v": "USD 26.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Polo Highline A/T: consumo en ciudad y en ruta",
  "v": "14,7 y 17,9 km por litro (6,8 y 5,6 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,5 y 15,2 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Virtus Trendline 170 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 25.690",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Virtus Trendline 170 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "14,5 y 17,5 km por litro (6,9 y 5,7 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,2 y 14,9 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Virtus Comfortline 170 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 27.690",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Virtus Comfortline 170 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "14,5 y 17,5 km por litro (6,9 y 5,7 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,2 y 14,9 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Virtus Highline 170 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 31.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Virtus Highline 170 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "14,5 y 17,5 km por litro (6,9 y 5,7 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 12,2 y 14,9 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Tera Trend 1.0 MPI M/T: precio de lista 0 km",
  "v": "USD 22.890",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Tera Trend 1.0 MPI M/T: consumo en ciudad y en ruta",
  "v": "14,3 y 18,5 km por litro (7 y 5,4 L/100 km)",
  "f": "2025-09",
  "l": "https://www.autoblog.com.uy/2025/09/prueba-volkswagen-tera-trend-10-mpi-mt.html",
  "t": "mercado",
  "d": false,
  "o": "Medido por Autoblog."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Tera Comfort 170 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 26.790",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Tera Comfort 170 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "13,9 y 16,4 km por litro (7,2 y 6,1 L/100 km)",
  "f": "2025-09-11",
  "l": "https://www.autoblog.com.uy/2025/09/prueba-volkswagen-tera-trend-10-mpi-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la High."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Tera Outfit 170 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 29.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Tera Outfit 170 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "13,9 y 16,4 km por litro (7,2 y 6,1 L/100 km)",
  "f": "2025-09-11",
  "l": "https://www.autoblog.com.uy/2025/09/prueba-volkswagen-tera-trend-10-mpi-mt.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la High."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Nivus Comfortline 170 TSI 1.0 M/T: precio de lista 0 km",
  "v": "USD 25.690",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Nivus Comfortline 170 TSI 1.0 M/T: consumo en ciudad y en ruta",
  "v": "14,3 y 18,2 km por litro (7 y 5,5 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Nivus automático."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Nivus Comfortline 200 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 28.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Nivus Comfortline 200 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "14,3 y 18,2 km por litro (7 y 5,5 L/100 km)",
  "f": "2021-06-25",
  "l": "https://www.autoblog.com.uy/2021/06/prueba-comparativa-volkswagen-nivus.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Nivus Highline 200 TSI 2021 (mismo motor)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Nivus Highline 200 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 32.990",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Nivus Highline 200 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "14,3 y 18,2 km por litro (7 y 5,5 L/100 km)",
  "f": "2021-06-25",
  "l": "https://www.autoblog.com.uy/2021/06/prueba-comparativa-volkswagen-nivus.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el Nivus Highline 200 TSI 2021 (mismo motor)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen T-Cross Trendline 170 TSI 1.0 M/T: precio de lista 0 km",
  "v": "USD 28.190",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen T-Cross Trendline 170 TSI 1.0 M/T: consumo en ciudad y en ruta",
  "v": "14,7 y 17,9 km por litro (6,8 y 5,6 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del T-Cross automático."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen T-Cross Trendline 200 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 30.490",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen T-Cross Trendline 200 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "14,7 y 17,9 km por litro (6,8 y 5,6 L/100 km)",
  "f": "2021-06-25",
  "l": "https://www.autoblog.com.uy/2021/06/prueba-comparativa-volkswagen-nivus.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el T-Cross Highline 200 TSI 2021 (mismo motor)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen T-Cross Comfortline 200 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 33.290",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen T-Cross Comfortline 200 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "14,7 y 17,9 km por litro (6,8 y 5,6 L/100 km)",
  "f": "2021-06-25",
  "l": "https://www.autoblog.com.uy/2021/06/prueba-comparativa-volkswagen-nivus.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el T-Cross Highline 200 TSI 2021 (mismo motor)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen T-Cross Highline 200 TSI 1.0 A/T: precio de lista 0 km",
  "v": "USD 36.490",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen T-Cross Highline 200 TSI 1.0 A/T: consumo en ciudad y en ruta",
  "v": "14,7 y 17,9 km por litro (6,8 y 5,6 L/100 km)",
  "f": "2021-06-25",
  "l": "https://www.autoblog.com.uy/2021/06/prueba-comparativa-volkswagen-nivus.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el T-Cross Highline 200 TSI 2021 (mismo motor)."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Taos Comfortline 250 TSI 1.4 A/T: precio de lista 0 km",
  "v": "USD 41.390",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Taos Comfortline 250 TSI 1.4 A/T: consumo en ciudad y en ruta",
  "v": "13,7 y 14,9 km por litro (7,3 y 6,7 L/100 km)",
  "f": "2026-07",
  "l": "https://www.autoblog.com.uy/2026/07/contacto-volkswagen-taos-highline-250.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la Highline."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Taos Highline 250 TSI 1.4 A/T: precio de lista 0 km",
  "v": "USD 43.490",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Taos Highline 250 TSI 1.4 A/T: consumo en ciudad y en ruta",
  "v": "13,7 y 14,9 km por litro (7,3 y 6,7 L/100 km)",
  "f": "2026-07",
  "l": "https://www.autoblog.com.uy/2026/07/contacto-volkswagen-taos-highline-250.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la Highline."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Saveiro Cabina Simple 1.6 M/T: precio de lista 0 km",
  "v": "USD 17.590",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Saveiro Cabina Simple 1.6 M/T: consumo en ciudad y en ruta",
  "v": "13,2 y 15,2 km por litro (7,6 y 6,6 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,2 y 12,9 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Saveiro Cabina Doble 1.6 M/T: precio de lista 0 km",
  "v": "USD 19.290",
  "f": "2026-11",
  "l": "https://revistamotortop.com/precios-0km-en-uruguay/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Volkswagen Saveiro Cabina Doble 1.6 M/T: consumo en ciudad y en ruta",
  "v": "13,3 y 14,7 km por litro (7,5 y 6,8 L/100 km)",
  "f": "2026-02-27",
  "l": "https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf",
  "t": "estimado",
  "d": true,
  "o": "INMETRO, de Brasil, da 11,3 y 12,4 km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Yaris Hatch 1.5 XLS CVT: precio de lista 0 km",
  "v": "USD 25.990",
  "f": "2026-02-04",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-toyota-yaris-hatch-my2026.html",
  "t": "mercado",
  "d": true,
  "o": "El precio es de febrero de 2026. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Yaris Hatch 1.5 XLS CVT: consumo en ciudad y en ruta",
  "v": "14,9 y 16,9 km por litro (6,7 y 5,9 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Yaris Cross 1.5 a nafta en la tabla de INMETRO, ajustado."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Yaris Hatch 1.5 S CVT: precio de lista 0 km",
  "v": "USD 27.990",
  "f": "2026-02-04",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-toyota-yaris-hatch-my2026.html",
  "t": "mercado",
  "d": true,
  "o": "El precio es de febrero de 2026. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Yaris Hatch 1.5 S CVT: consumo en ciudad y en ruta",
  "v": "14,9 y 16,9 km por litro (6,7 y 5,9 L/100 km)",
  "f": "2026-12",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Usamos el del Yaris Cross 1.5 a nafta en la tabla de INMETRO, ajustado."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Yaris Cross Hybrid XEI 1.5 e-CVT: precio de lista 0 km",
  "v": "USD 32.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-hibridos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Yaris Cross Hybrid XEI 1.5 e-CVT: consumo en ciudad y en ruta",
  "v": "31,2 y 23,8 km por litro (3,2 y 4,2 L/100 km)",
  "f": "2026-03-20",
  "l": "https://www.autoblog.com.uy/2026/03/prueba-toyota-yaris-cross-hybrid-seg-15.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en la SEG."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Corolla Hybrid XEI 1.8 e-CVT: precio de lista 0 km",
  "v": "USD 35.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-hibridos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Corolla Hybrid XEI 1.8 e-CVT: consumo en ciudad y en ruta",
  "v": "19,2 y 18,5 km por litro (5,2 y 5,4 L/100 km)",
  "f": "2019-10-24",
  "l": "https://www.autoblog.com.uy/2019/10/prueba-toyota-corolla-hybrid-se-g-18-e.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el SE-G 2019, unidad con solo 36 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Corolla Hybrid SEG 1.8 e-CVT: precio de lista 0 km",
  "v": "USD 39.990",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/toyota",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Corolla Hybrid SEG 1.8 e-CVT: consumo en ciudad y en ruta",
  "v": "19,2 y 18,5 km por litro (5,2 y 5,4 L/100 km)",
  "f": "2019-10-24",
  "l": "https://www.autoblog.com.uy/2019/10/prueba-toyota-corolla-hybrid-se-g-18-e.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el SE-G 2019, unidad con solo 36 km."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Corolla Cross Hybrid XEI 1.8 e-CVT: precio de lista 0 km",
  "v": "USD 38.990",
  "f": "2026-12-22",
  "l": "https://www.drivo.com.uy/blog/autos-hibridos-uruguay",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Corolla Cross Hybrid XEI 1.8 e-CVT: consumo en ciudad y en ruta",
  "v": "22,2 y 20,0 km por litro (4,5 y 5 L/100 km)",
  "f": "2021-05-07",
  "l": "https://www.autoblog.com.uy/2021/05/prueba-toyota-corolla-cross-hybrid-se-g.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el SE-G 2021."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Corolla Cross Hybrid SEG 1.8 e-CVT: precio de lista 0 km",
  "v": "USD 41.990",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/toyota",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota Corolla Cross Hybrid SEG 1.8 e-CVT: consumo en ciudad y en ruta",
  "v": "22,2 y 20,0 km por litro (4,5 y 5 L/100 km)",
  "f": "2021-05-07",
  "l": "https://www.autoblog.com.uy/2021/05/prueba-toyota-corolla-cross-hybrid-se-g.html",
  "t": "estimado",
  "d": true,
  "o": "Medido por Autoblog en el SE-G 2021."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota RAV4 Hybrid S Plus 2.5 e-CVT 2WD: precio de lista 0 km",
  "v": "USD 58.990",
  "f": "2026-12",
  "l": "https://www.todomotor.uy/marcas/toyota",
  "t": "mercado",
  "d": true,
  "o": "Hay listas con otro precio. Confirmalo."
 },
 {
  "g": "Más autos a nafta e híbridos",
  "n": "Toyota RAV4 Hybrid S Plus 2.5 e-CVT 2WD: consumo en ciudad y en ruta",
  "v": "19,2 y 19,6 km por litro (5,2 y 5,1 L/100 km)",
  "f": "2019-06-14",
  "l": "https://www.autoblog.com.uy/2019/06/prueba-toyota-rav4-hybrid-limited-25.html",
  "t": "estimado",
  "d": true,
  "o": "Medido en la generación anterior."
 },
 {
  "g": "Autos usados",
  "n": "Escribano para la compraventa",
  "v": "2% del precio más IVA, mínimo 6, 8 o 12 UR",
  "f": "2026-11-28",
  "l": "https://www.drivo.com.uy/blog/transferencia-auto-uruguay",
  "t": "mercado",
  "d": false,
  "o": "Faltan aportes y timbres, así que puede ser algo más. Suponemos que lo pagás vos."
 },
 {
  "g": "Autos usados",
  "n": "Certificado SUCIVE, registro y libreta",
  "v": "USD 203",
  "f": "2026-11-28",
  "l": "https://www.drivo.com.uy/blog/transferencia-auto-uruguay",
  "t": "estimado",
  "d": false,
  "o": "Suma de los tres trámites, con valores de 2027."
 },
 {
  "g": "Autos usados",
  "n": "Unidad Reajustable (UR)",
  "v": "$ 1.951,01",
  "f": "2026-12",
  "l": "https://sbi.uy/blog/guia-para-comprar-tu-primer-auto-usado-en-uruguay-tramites-y-seguros/",
  "t": "mercado",
  "d": true,
  "o": "No se pudo volver a abrir la fuente."
 },
 {
  "g": "Autos usados",
  "n": "Revisión mecánica e inspección técnica",
  "v": "USD 150",
  "f": "2026",
  "l": "https://reparacion-instalacion.mercadolibre.com.uy/MLU-474230427-revision-mecanica-antes-de-comprar-un-auto-usado-_JM",
  "t": "estimado",
  "d": true,
  "o": "Visto solo en avisos."
 },
 {
  "g": "Autos usados",
  "n": "Informe de estado de la batería",
  "v": "USD 100",
  "f": "2026-12",
  "l": "https://www.evcheckuy.com/",
  "t": "estimado",
  "d": true,
  "o": "Sin precio publicado. Es un supuesto."
 },
 {
  "g": "Autos usados",
  "n": "Patente de un usado a nafta",
  "v": "4,5% del valor de mercado",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": "Usamos el precio que ponés."
 },
 {
  "g": "Autos usados",
  "n": "Patente de un eléctrico empadronado hasta 2025",
  "v": "2,25% del valor de mercado",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": "Usamos el precio que ponés."
 },
 {
  "g": "Autos usados",
  "n": "Patente de un eléctrico empadronado en 2026",
  "v": "3% del valor 0 km",
  "f": "2027",
  "l": "https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027",
  "t": "oficial",
  "d": false,
  "o": "Lo aplicamos a los usados de 1 año."
 },
 {
  "g": "Autos usados",
  "n": "BBVA, préstamo para usados en dólares",
  "v": "8% TEA",
  "f": "2026-12",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/automotor.html",
  "t": "oficial",
  "d": false,
  "o": "Hasta 6 años de antigüedad, 60 meses. Más viejos, 50% del precio y 36 meses."
 },
 {
  "g": "Autos usados",
  "n": "BBVA, préstamo para usados en UI",
  "v": "6,9% TEA",
  "f": "2026-12",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/automotor.html",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos usados",
  "n": "BBVA, préstamo para usados en pesos",
  "v": "9,9% TEA",
  "f": "2026-12",
  "l": "https://www.bbva.com.uy/personas/productos/prestamos/automotor/automotor.html",
  "t": "oficial",
  "d": false,
  "o": "Promoción hasta el 31/12/2026."
 },
 {
  "g": "Autos usados",
  "n": "Tasa especial para eléctricos",
  "v": "No vale para usados",
  "f": "2026-12",
  "l": "https://www.scotiabank.com.uy/Personas/Prestamos/Prestamo-Automotor/prestamo-hibridos-y-electricos",
  "t": "oficial",
  "d": false,
  "o": ""
 },
 {
  "g": "Autos usados",
  "n": "Service a nafta según los km del auto",
  "v": "USD 0,03, 0,05 y 0,066 por km",
  "f": "2026-12",
  "l": "https://www.drivo.com.uy/blog/cuanto-cuesta-mantener-un-auto-uruguay",
  "t": "estimado",
  "d": true,
  "o": "Hasta 80.000 km, hasta 160.000 y más de 160.000."
 },
 {
  "g": "Autos usados",
  "n": "Service del eléctrico según los km del auto",
  "v": "USD 0,012, 0,02 y 0,031 por km",
  "f": "2026-12",
  "l": "https://advocacy.consumerreports.org/wp-content/uploads/2020/10/EV-Ownership-Cost-Final-Report-1.pdf",
  "t": "estimado",
  "d": true,
  "o": "Hasta 80.000 km, hasta 160.000 y más de 160.000."
 },
 {
  "g": "Autos usados",
  "n": "Seguro de un usado",
  "v": "4,5% del precio, mínimo $ 22.000",
  "f": "2026",
  "l": "https://cotizando.com.uy/seguros-de-auto/",
  "t": "estimado",
  "d": true,
  "o": "Con más de 10 años suponemos seguro contra terceros, $ 20.000."
 },
 {
  "g": "Autos usados",
  "n": "Garantía de batería al segundo dueño",
  "v": "No lo publican BYD ni Geely",
  "f": "2026-12",
  "l": "https://www.drivo.com.uy/blog/estado-bateria-auto-electrico-usado",
  "t": "mercado",
  "d": true,
  "o": "Pedilo por escrito antes de comprar."
 },
 {
  "g": "Autos usados",
  "n": "Reventa a nafta después de los 10 años",
  "v": "Baja 5% por año",
  "f": "2026-12",
  "l": "https://usadojusto.uy/estadisticas",
  "t": "estimado",
  "d": true,
  "o": ""
 },
 {
  "g": "Autos usados",
  "n": "Reventa del eléctrico después de los 10 años",
  "v": "Baja 10% por año",
  "f": "2026-12",
  "l": "https://www.bls.gov/opub/mlr/2024/highcharts/data/autos-chart-1.stm",
  "t": "estimado",
  "d": true,
  "o": "Supuesto: todavía no hay eléctricos de esa edad en venta."
 },
 {
  "g": "Uso y reventa",
  "n": "Km por año que ya tiene un usado",
  "v": "15.000 km",
  "f": "2026-12-27",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Supuesto nuestro, editable."
 },
 {
  "g": "Uso y reventa",
  "n": "Km por mes de «uso poco»",
  "v": "500 km por mes",
  "f": "2026-12-27",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Supuesto nuestro."
 },
 {
  "g": "Uso y reventa",
  "n": "Mezcla de ciudad y ruta de cada escenario",
  "v": "80%, 70% y 90% ciudad",
  "f": "2026-12-27",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Supuesto nuestro."
 },
 {
  "g": "Uso y reventa",
  "n": "Reparto de la carga de cada escenario",
  "v": "85% casa, 10% lenta y 5% rápida en uso normal",
  "f": "2026-12-27",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Supuesto nuestro."
 },
 {
  "g": "Uso y reventa",
  "n": "Años que tenés el auto",
  "v": "5 años",
  "f": "2026-12-27",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Supuesto nuestro."
 },
 {
  "g": "Uso y reventa",
  "n": "Entrega del préstamo",
  "v": "20% del precio",
  "f": "2026-12-27",
  "l": "",
  "t": "estimado",
  "d": true,
  "o": "Supuesto nuestro. Varios bancos financian hasta el 100%."
 },
 {
  "g": "Equipamiento",
  "n": "Changan Lumin: equipamiento y baúl",
  "v": "2 airbags, baúl de 104 litros",
  "f": "2026-04-08",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-changan-lumin.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Changan Lumin: autonomía que declara la marca",
  "v": "205 km CLTC, 190 km NEDC",
  "f": "2026-04-08",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-changan-lumin.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Wuling Macaron Youth: equipamiento y baúl",
  "v": "2 airbags, baúl de 123 litros",
  "f": "2026-04-07",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-wuling-macaron.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Wuling Macaron Youth: autonomía que declara la marca",
  "v": "215 km CLTC",
  "f": "2026-04-07",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-wuling-macaron.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "JMC JMEV 2: equipamiento y baúl",
  "v": "2 airbags, baúl de 105 litros",
  "f": "2026-06-09",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-jmc-jmev-2.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "JMC JMEV 2: autonomía que declara la marca",
  "v": "200 km CLTC, 177 km NEDC",
  "f": "2026-06-09",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-jmc-jmev-2.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MCrown Mini EV4: equipamiento y baúl",
  "v": "2 airbags, baúl de 123 litros",
  "f": "2026-11-04",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-mcrown-mini-ev4.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "MCrown Mini EV4: autonomía que declara la marca",
  "v": "205 km CLTC",
  "f": "2026-11-04",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-mcrown-mini-ev4.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Wuling Mini EV: equipamiento y baúl",
  "v": "2 airbags, baúl de 123 litros",
  "f": "2026-05-14",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-wuling-mini-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Wuling Mini EV: autonomía que declara la marca",
  "v": "301 km CLTC",
  "f": "2026-05-14",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-wuling-mini-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BAW E7 Pro: equipamiento y baúl",
  "v": "2 airbags",
  "f": "2026-07-06",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-baw-e7-pro.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "BAW E7 Pro: autonomía que declara la marca",
  "v": "260 km CLTC",
  "f": "2026-07-06",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-baw-e7-pro.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kaiyi e-Qute 04 28 kWh: equipamiento y baúl",
  "v": "2 airbags, baúl de 237 litros",
  "f": "2026-06-12",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-kaiyi-e-qute-04.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Kaiyi e-Qute 04 28 kWh: autonomía que declara la marca",
  "v": "301 km CLTC",
  "f": "2026-06-12",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-kaiyi-e-qute-04.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kaiyi e-Qute 04 40 kWh: equipamiento y baúl",
  "v": "2 airbags, baúl de 237 litros",
  "f": "2026-06-12",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-kaiyi-e-qute-04.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Kaiyi e-Qute 04 40 kWh: autonomía que declara la marca",
  "v": "401 km CLTC",
  "f": "2026-06-12",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-kaiyi-e-qute-04.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "JMC JMEV 3 Easy: equipamiento y baúl",
  "v": "2 airbags, baúl de 250 litros",
  "f": "2026-12-21",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-jmev-3-easy-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "JMC JMEV 3 Easy: autonomía que declara la marca",
  "v": "320 km CLTC",
  "f": "2026-12-21",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-jmev-3-easy-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BYD Seagull GLi: equipamiento y baúl",
  "v": "4 airbags, baúl de 230 litros",
  "f": "2025-06-30",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-byd-seagull-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD Seagull GLi: autonomía que declara la marca",
  "v": "300 km",
  "f": "2025-06-30",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-byd-seagull-my2025.html",
  "t": "mercado",
  "d": false,
  "o": "Una fuente dice ciclo CLTC y otra NEDC."
 },
 {
  "g": "Equipamiento",
  "n": "JMC JMEV 3 Easy Plus: equipamiento y baúl",
  "v": "6 airbags, baúl de 250 litros",
  "f": "2026-12-21",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-jmev-3-easy-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "JMC JMEV 3 Easy Plus: autonomía que declara la marca",
  "v": "320 km CLTC",
  "f": "2026-12-21",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-jmev-3-easy-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BYD Seagull GSi: equipamiento y baúl",
  "v": "6 airbags, baúl de 230 litros",
  "f": "2025-06-30",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-byd-seagull-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD Seagull GSi: autonomía que declara la marca",
  "v": "380 km",
  "f": "2025-06-30",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-byd-seagull-my2025.html",
  "t": "mercado",
  "d": false,
  "o": "Una fuente dice ciclo CLTC y otra NEDC."
 },
 {
  "g": "Equipamiento",
  "n": "BYD Seagull Surf: equipamiento y baúl",
  "v": "6 airbags, baúl de 308 litros",
  "f": "2025-09-25",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-byd-seagull-surf.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "BYD Seagull Surf: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/byd-dolphin-surf---euro-ncap-2025-results---5-stars/s/a8b9bc0b-32e1-4c4e-8bf2-37ea5e70eb34",
  "t": "mercado",
  "d": false,
  "o": "Allá se llama Dolphin Surf."
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD Seagull Surf: autonomía que declara la marca",
  "v": "380 km NEDC",
  "f": "2025-09-25",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-byd-seagull-surf.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Dongfeng Nammi 330: equipamiento y baúl",
  "v": "2 airbags, baúl de 309 litros",
  "f": "2026-05-18",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-dongfeng-nammi-330-314-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Dongfeng Nammi 330: autonomía que declara la marca",
  "v": "330 km CLTC",
  "f": "2026-05-18",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-dongfeng-nammi-330-314-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Wuling Binguo: equipamiento y baúl",
  "v": "4 airbags, baúl de 395 litros",
  "f": "2026-05-29",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-wuling-binguo-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Wuling Binguo: autonomía que declara la marca",
  "v": "410 km CLTC",
  "f": "2026-05-29",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-wuling-binguo-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely EX2 Pro: equipamiento y baúl",
  "v": "6 airbags, baúl de 375 litros",
  "f": "2026-01-12",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-geely-ex2.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Geely EX2 Pro: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/geely/e2/1246/",
  "t": "mercado",
  "d": false,
  "o": "Allá se llama E2."
 },
 {
  "g": "Autonomía declarada",
  "n": "Geely EX2 Pro: autonomía que declara la marca",
  "v": "395 km NEDC, 325 km WLTP",
  "f": "2026-01-12",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-geely-ex2.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Dongfeng Nammi 330 EU: equipamiento y baúl",
  "v": "6 airbags, baúl de 309 litros",
  "f": "2026-02-05",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-dongfeng-nammi-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Dongfeng Nammi 330 EU: autonomía que declara la marca",
  "v": "330 km CLTC",
  "f": "2026-02-05",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-dongfeng-nammi-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chery QQ EV Comfort: equipamiento y baúl",
  "v": "6 airbags, baúl de 375 litros",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chery-qq-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Chery QQ EV Comfort: autonomía que declara la marca",
  "v": "400 km NEDC, 310 km WLTP",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chery-qq-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MG4 EV Urban Comfort: equipamiento y baúl",
  "v": "7 airbags, baúl de 382 litros",
  "f": "2026-08-27",
  "l": "https://www.autoblog.com.uy/5027/04/lanzamiento-mg4-ev-urban.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "MG4 EV Urban Comfort: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/mg/mg4+ev+urban/1156/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "MG4 EV Urban Comfort: autonomía que declara la marca",
  "v": "325 km WLTP",
  "f": "2026-08-27",
  "l": "https://www.autoblog.com.uy/5027/04/lanzamiento-mg4-ev-urban.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GAC Aion UT: equipamiento y baúl",
  "v": "6 airbags, baúl de 340 litros",
  "f": "2025-12-08",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-gac-aion-ut.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "GAC Aion UT: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/aion/ut/1236/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GAC Aion UT: autonomía que declara la marca",
  "v": "400 km NEDC",
  "f": "2025-12-08",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-gac-aion-ut.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "JAC Ytterby: equipamiento y baúl",
  "v": "6 airbags, baúl de 250 litros",
  "f": "2026-03-26",
  "l": "https://www.autoblog.com.uy/2026/03/lanzamiento-jac-ytterby-european.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "JAC Ytterby: autonomía que declara la marca",
  "v": "320 km NEDC",
  "f": "2026-03-26",
  "l": "https://www.autoblog.com.uy/2026/03/lanzamiento-jac-ytterby-european.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely EX2 Max: equipamiento y baúl",
  "v": "6 airbags, baúl de 375 litros",
  "f": "2026-01-12",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-geely-ex2.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Geely EX2 Max: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/geely/e2/1246/",
  "t": "mercado",
  "d": false,
  "o": "Allá se llama E2."
 },
 {
  "g": "Autonomía declarada",
  "n": "Geely EX2 Max: autonomía que declara la marca",
  "v": "395 km NEDC, 325 km WLTP",
  "f": "2026-01-12",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-geely-ex2.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Dongfeng Nammi 430 EU: equipamiento y baúl",
  "v": "6 airbags, baúl de 309 litros",
  "f": "2026-02-05",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-dongfeng-nammi-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Dongfeng Nammi 430 EU: autonomía que declara la marca",
  "v": "430 km CLTC",
  "f": "2026-02-05",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-dongfeng-nammi-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chery QQ EV Luxury: equipamiento y baúl",
  "v": "6 airbags, baúl de 375 litros",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chery-qq-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Chery QQ EV Luxury: autonomía que declara la marca",
  "v": "400 km NEDC, 310 km WLTP",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chery-qq-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MG4 EV Urban Deluxe: equipamiento y baúl",
  "v": "7 airbags, baúl de 382 litros",
  "f": "2026-08-27",
  "l": "https://www.autoblog.com.uy/5027/04/lanzamiento-mg4-ev-urban.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "MG4 EV Urban Deluxe: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/mg/mg4+ev+urban/1156/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "MG4 EV Urban Deluxe: autonomía que declara la marca",
  "v": "325 km WLTP",
  "f": "2026-08-27",
  "l": "https://www.autoblog.com.uy/5027/04/lanzamiento-mg4-ev-urban.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Arcfox T1 Full: equipamiento y baúl",
  "v": "4 airbags, baúl de 459 litros",
  "f": "2026-05-26",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-arcfox-t1.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Arcfox T1 Full: autonomía que declara la marca",
  "v": "375 km NEDC, 315 km WLTP",
  "f": "2026-05-26",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-arcfox-t1.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MG4 Standard: equipamiento y baúl",
  "v": "6 airbags, baúl de 363 litros",
  "f": "2024-10-31",
  "l": "https://www.autoblog.com.uy/2024/10/lanzamiento-mg4-standard-2wd-51-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "MG4 Standard: Euro NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.euroncap.com/press-media/final-year-release-with-14-cars-reflects-2022-as-new-protocol-upgrades-are-just-around-the-corner/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "MG4 Standard: autonomía que declara la marca",
  "v": "350 km WLTP",
  "f": "2024-10-31",
  "l": "https://www.autoblog.com.uy/2024/10/lanzamiento-mg4-standard-2wd-51-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GAC Aion UT Max: equipamiento y baúl",
  "v": "6 airbags, baúl de 340 litros",
  "f": "2025-12-08",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-gac-aion-ut.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "GAC Aion UT Max: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/aion/ut/1236/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GAC Aion UT Max: autonomía que declara la marca",
  "v": "512 km NEDC",
  "f": "2025-12-08",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-gac-aion-ut.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BYD New E2 X GS: equipamiento y baúl",
  "v": "6 airbags, baúl de 250 a 345 litros",
  "f": "2026-05-19",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-byd-new-e2-x-gs-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD New E2 X GS: autonomía que declara la marca",
  "v": "397 km NEDC",
  "f": "2026-05-19",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-byd-new-e2-x-gs-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MG4 Deluxe AWD: equipamiento y baúl",
  "v": "6 airbags, baúl de 363 litros",
  "f": "2023-10-31",
  "l": "https://www.autoblog.com.uy/2023/10/lanzamiento-mg4.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "MG4 Deluxe AWD: Euro NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.euroncap.com/press-media/final-year-release-with-14-cars-reflects-2022-as-new-protocol-upgrades-are-just-around-the-corner/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GAC Aion ES: equipamiento y baúl",
  "v": "2 airbags, baúl de 450 litros",
  "f": "2024-11-13",
  "l": "https://www.autoblog.com.uy/2024/11/lanzamiento-gac-aion-es.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GAC Aion ES: autonomía que declara la marca",
  "v": "442 km NEDC",
  "f": "2024-11-13",
  "l": "https://www.autoblog.com.uy/2024/11/lanzamiento-gac-aion-es.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Tesla Model 3 Premium Long Range RWD: equipamiento y baúl",
  "v": "9 airbags, baúl de 594 litros",
  "f": "2026-10-19",
  "l": "https://www.autoblog.com.uy/2026/10/lanzamiento-tesla-model-3-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Tesla Model 3 Premium Long Range RWD: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/tesla/model+3/1110/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Tesla Model 3 Premium Long Range RWD: autonomía que declara la marca",
  "v": "750 km WLTP",
  "f": "2026-10-19",
  "l": "https://www.autoblog.com.uy/2026/10/lanzamiento-tesla-model-3-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Spark EUV Activ: equipamiento y baúl",
  "v": "6 airbags, baúl de 355 litros",
  "f": "2025-05-17",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-chevrolet-spark-euv.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Chevrolet Spark EUV Activ: autonomía que declara la marca",
  "v": "360 km NEDC, 298 km WLTP",
  "f": "2025-05-17",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-chevrolet-spark-euv.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nevo Q05 Comfort: equipamiento y baúl",
  "v": "6 airbags, baúl de 540 litros",
  "f": "2026-09-18",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-changan-nevo-q05.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Nevo Q05 Comfort: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/changan+nevo/q05/1261/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Nevo Q05 Comfort: autonomía que declara la marca",
  "v": "360 km NEDC",
  "f": "2026-09-18",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-changan-nevo-q05.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BYD Yuan Pro GS: equipamiento y baúl",
  "v": "6 airbags, baúl de 265 litros",
  "f": "2024-08-07",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-byd-yuan-pro.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD Yuan Pro GS: autonomía que declara la marca",
  "v": "380 km NEDC",
  "f": "2024-08-07",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-byd-yuan-pro.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Dongfeng Vigo E2: equipamiento y baúl",
  "v": "6 airbags, baúl de 500 litros",
  "f": "2026-08-03",
  "l": "https://www.autoblog.com.uy/2026/08/lanzamiento-dongfeng-vigo-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Dongfeng Vigo E2: autonomía que declara la marca",
  "v": "401 km CLTC",
  "f": "2026-08-03",
  "l": "https://www.autoblog.com.uy/2026/08/lanzamiento-dongfeng-vigo-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Omoda 4 EV Comfort: equipamiento y baúl",
  "v": "6 airbags, baúl de 480 litros",
  "f": "2026-12-02",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-omoda-4-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Omoda 4 EV Comfort: autonomía que declara la marca",
  "v": "550 km NEDC, 465 km WLTP",
  "f": "2026-12-02",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-omoda-4-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nevo Q05 Luxury: equipamiento y baúl",
  "v": "6 airbags, baúl de 540 litros",
  "f": "2026-09-18",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-changan-nevo-q05.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Nevo Q05 Luxury: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/changan+nevo/q05/1261/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Nevo Q05 Luxury: autonomía que declara la marca",
  "v": "460 km NEDC",
  "f": "2026-09-18",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-changan-nevo-q05.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Dongfeng Vigo E2+: equipamiento y baúl",
  "v": "6 airbags, baúl de 500 litros",
  "f": "2026-08-03",
  "l": "https://www.autoblog.com.uy/2026/08/lanzamiento-dongfeng-vigo-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Dongfeng Vigo E2+: autonomía que declara la marca",
  "v": "471 km CLTC",
  "f": "2026-08-03",
  "l": "https://www.autoblog.com.uy/2026/08/lanzamiento-dongfeng-vigo-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat 600e: equipamiento y baúl",
  "v": "6 airbags, baúl de 360 litros",
  "f": "2026-01-26",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-fiat-600e.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Fiat 600e: autonomía que declara la marca",
  "v": "462 km NEDC, 420 km WLTP",
  "f": "2026-01-26",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-fiat-600e.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Jeep Avenger Summit eléctrico: equipamiento y baúl",
  "v": "6 airbags, baúl de 355 litros",
  "f": "2025-05-19",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-jeep-avenger.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Jeep Avenger Summit eléctrico: Euro NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.euroncap.com/press-media/stellar-safety-ratings-but-not-for-stellantis/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Jeep Avenger Summit eléctrico: autonomía que declara la marca",
  "v": "400 km WLTP",
  "f": "2025-05-19",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-jeep-avenger.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GWM ORA 5 Middle: equipamiento y baúl",
  "v": "6 airbags, baúl de 362 litros",
  "f": "2026-07-07",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-gwm-ora-5.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "GWM ORA 5 Middle: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/gwm/ora+5/1245/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GWM ORA 5 Middle: autonomía que declara la marca",
  "v": "520 km NEDC, 435 km WLTP",
  "f": "2026-07-07",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-gwm-ora-5.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Bestune Joy 03 Premium: equipamiento y baúl",
  "v": "6 airbags, baúl de 415 litros",
  "f": "2025-12-26",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-bestune-joy-03.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Bestune Joy 03 Premium: autonomía que declara la marca",
  "v": "445 km CLTC",
  "f": "2025-12-26",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-bestune-joy-03.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Omoda E5 Comfort: equipamiento y baúl",
  "v": "7 airbags, baúl de 370 litros",
  "f": "2026-06-03",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-omoda-e5-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Omoda E5 Comfort: Euro NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.euroncap.com/press-media/final-year-release-with-14-cars-reflects-2022-as-new-protocol-upgrades-are-just-around-the-corner/",
  "t": "mercado",
  "d": false,
  "o": "Es el resultado del Omoda 5."
 },
 {
  "g": "Autonomía declarada",
  "n": "Omoda E5 Comfort: autonomía que declara la marca",
  "v": "422 km NEDC, 350 km WLTP",
  "f": "2026-06-03",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-omoda-e5-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Bestune NAT Luxury: equipamiento y baúl",
  "v": "2 airbags, baúl de 336 litros",
  "f": "2022-11-30",
  "l": "https://www.autoblog.com.uy/2022/11/lanzamiento-bestune-nat.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Bestune NAT Luxury: autonomía que declara la marca",
  "v": "419 km NEDC",
  "f": "2022-11-30",
  "l": "https://www.autoblog.com.uy/2022/11/lanzamiento-bestune-nat.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GWM ORA 5 High: equipamiento y baúl",
  "v": "6 airbags, baúl de 362 litros",
  "f": "2026-07-07",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-gwm-ora-5.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "GWM ORA 5 High: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/gwm/ora+5/1245/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GWM ORA 5 High: autonomía que declara la marca",
  "v": "520 km NEDC, 435 km WLTP",
  "f": "2026-07-07",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-gwm-ora-5.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MG S5 EV Comfort: equipamiento y baúl",
  "v": "6 airbags, baúl de 453 litros",
  "f": "2026-05-25",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "MG S5 EV Comfort: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/the-safety-of-all-road-users-remains-euro-ncap-s-driving-force/s/d2d64aaf-282a-4a88-91e1-0c95ce6574c0",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "MG S5 EV Comfort: autonomía que declara la marca",
  "v": "340 km WLTP",
  "f": "2026-05-25",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Bestune Joy 03 Exclusive: equipamiento y baúl",
  "v": "6 airbags, baúl de 415 litros",
  "f": "2025-12-26",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-bestune-joy-03.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Bestune Joy 03 Exclusive: autonomía que declara la marca",
  "v": "565 km CLTC",
  "f": "2025-12-26",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-bestune-joy-03.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "JMC JMEV Ewind Comfort: equipamiento y baúl",
  "v": "4 airbags, baúl de 450 litros",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-jmev-e-wind.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "JMC JMEV Ewind Comfort: autonomía que declara la marca",
  "v": "610 km CLTC, 520 km NEDC, 460 km WLTP",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-jmev-e-wind.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely EX5 Urban: equipamiento y baúl",
  "v": "6 airbags, baúl de 461 litros",
  "f": "2026-09-14",
  "l": "https://www.autoblog.com.uy/2026/09/lanzamiento-geely-ex5-urban.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Geely EX5 Urban: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/geely-ex5---euro-ncap-2025-results---5-stars/s/ead1ab42-703a-4121-b161-540753eaee96",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Geely EX5 Urban: autonomía que declara la marca",
  "v": "410 km NEDC, 345 km WLTP",
  "f": "2026-09-14",
  "l": "https://www.autoblog.com.uy/2026/09/lanzamiento-geely-ex5-urban.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GWM Haval Jolion Max EV Middle: equipamiento y baúl",
  "v": "6 airbags, baúl de 490 litros",
  "f": "2026-12-11",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-gwm-haval-jolion-max-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GWM Haval Jolion Max EV Middle: autonomía que declara la marca",
  "v": "485 km NEDC, 410 km WLTP",
  "f": "2026-12-11",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-gwm-haval-jolion-max-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Jaecoo 5 EV Comfort: equipamiento y baúl",
  "v": "7 airbags, baúl de 480 litros",
  "f": "2026-08-05",
  "l": "https://www.autoblog.com.uy/5027/07/lanzamiento-jaecoo-5-ev-comfort.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Jaecoo 5 EV Comfort: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/jaecoo/5/1279/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Jaecoo 5 EV Comfort: autonomía que declara la marca",
  "v": "461 km NEDC",
  "f": "2026-08-05",
  "l": "https://www.autoblog.com.uy/5027/07/lanzamiento-jaecoo-5-ev-comfort.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Forthing Friday EV: equipamiento y baúl",
  "v": "2 airbags, baúl de 300 litros",
  "f": "2025-06-26",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-forthing-t5-friday.html",
  "t": "mercado",
  "d": false,
  "o": "La nota es de la versión de 2025."
 },
 {
  "g": "Equipamiento",
  "n": "GAC Aion V Plus: equipamiento y baúl",
  "v": "7 airbags, baúl de 427 litros",
  "f": "2026-06-16",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-gac-aion-v-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "GAC Aion V Plus: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/aion/v/1169/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GAC Aion V Plus: autonomía que declara la marca",
  "v": "505 km NEDC",
  "f": "2026-06-16",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-gac-aion-v-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "iCAUR V23 2WD: equipamiento y baúl",
  "v": "4 airbags, baúl de 234 litros",
  "f": "2026-11-25",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-icaur-v23.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "iCAUR V23 2WD: autonomía que declara la marca",
  "v": "401 km CLTC, 360 km NEDC, 295 km WLTP",
  "f": "2026-11-25",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-icaur-v23.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MG S5 EV Luxury Standard Range: equipamiento y baúl",
  "v": "7 airbags, baúl de 453 litros",
  "f": "2026-05-25",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "MG S5 EV Luxury Standard Range: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/the-safety-of-all-road-users-remains-euro-ncap-s-driving-force/s/d2d64aaf-282a-4a88-91e1-0c95ce6574c0",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "MG S5 EV Luxury Standard Range: autonomía que declara la marca",
  "v": "340 km WLTP",
  "f": "2026-05-25",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GWM Haval Jolion Max EV High: equipamiento y baúl",
  "v": "6 airbags, baúl de 490 litros",
  "f": "2026-12-11",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-gwm-haval-jolion-max-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GWM Haval Jolion Max EV High: autonomía que declara la marca",
  "v": "485 km NEDC, 410 km WLTP",
  "f": "2026-12-11",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-gwm-haval-jolion-max-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Leapmotor B10 Life: equipamiento y baúl",
  "v": "7 airbags, baúl de 430 litros",
  "f": "2026-04-14",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-leapmotor-b10-life-562-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Leapmotor B10 Life: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/leapmotor/b10/1217/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Leapmotor B10 Life: autonomía que declara la marca",
  "v": "442 km NEDC",
  "f": "2026-04-14",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-leapmotor-b10-life-562-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "JMC JMEV Ewind Luxury: equipamiento y baúl",
  "v": "6 airbags, baúl de 450 litros",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-jmev-e-wind.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "JMC JMEV Ewind Luxury: autonomía que declara la marca",
  "v": "610 km CLTC, 520 km NEDC, 460 km WLTP",
  "f": "2026-11-23",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-jmev-e-wind.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Omoda E5 Luxury: equipamiento y baúl",
  "v": "7 airbags, baúl de 370 litros",
  "f": "2026-06-03",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-omoda-e5-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Omoda E5 Luxury: Euro NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.euroncap.com/press-media/final-year-release-with-14-cars-reflects-2022-as-new-protocol-upgrades-are-just-around-the-corner/",
  "t": "mercado",
  "d": false,
  "o": "Es el resultado del Omoda 5."
 },
 {
  "g": "Autonomía declarada",
  "n": "Omoda E5 Luxury: autonomía que declara la marca",
  "v": "505 km NEDC, 450 km WLTP",
  "f": "2026-06-03",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-omoda-e5-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely EX5 Pro: equipamiento y baúl",
  "v": "6 airbags, baúl de 461 litros",
  "f": "2025-06-02",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-geely-ex5.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Geely EX5 Pro: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/geely-ex5---euro-ncap-2025-results---5-stars/s/ead1ab42-703a-4121-b161-540753eaee96",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Geely EX5 Pro: autonomía que declara la marca",
  "v": "495 km NEDC, 430 km WLTP",
  "f": "2025-06-02",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-geely-ex5.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BYD Yuan Plus EV480 Luxury: equipamiento y baúl",
  "v": "6 airbags, baúl de 440 litros",
  "f": "2025-03-26",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-byd-yuan-plus-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "BYD Yuan Plus EV480 Luxury: Euro NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.euroncap.com/assessments/byd/atto+3/0992/",
  "t": "mercado",
  "d": false,
  "o": "Allá se llama Atto 3."
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD Yuan Plus EV480 Luxury: autonomía que declara la marca",
  "v": "480 km NEDC",
  "f": "2025-03-26",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-byd-yuan-plus-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GAC Aion V Max: equipamiento y baúl",
  "v": "7 airbags, baúl de 427 litros",
  "f": "2025-08-13",
  "l": "https://www.autoblog.com.uy/2025/08/lanzamiento-gac-aion-v.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "GAC Aion V Max: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/aion/v/1169/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "GAC Aion V Max: autonomía que declara la marca",
  "v": "602 km NEDC",
  "f": "2025-08-13",
  "l": "https://www.autoblog.com.uy/2025/08/lanzamiento-gac-aion-v.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Captiva EV Premier: equipamiento y baúl",
  "v": "6 airbags, baúl de 532 litros",
  "f": "2025-10-10",
  "l": "https://www.autoblog.com.uy/2025/10/lanzamiento-chevrolet-captiva-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Chevrolet Captiva EV Premier: autonomía que declara la marca",
  "v": "415 km NEDC",
  "f": "2025-10-10",
  "l": "https://www.autoblog.com.uy/2025/10/lanzamiento-chevrolet-captiva-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MG S5 EV Luxury Long Range: equipamiento y baúl",
  "v": "7 airbags, baúl de 453 litros",
  "f": "2026-05-25",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "MG S5 EV Luxury Long Range: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/the-safety-of-all-road-users-remains-euro-ncap-s-driving-force/s/d2d64aaf-282a-4a88-91e1-0c95ce6574c0",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "MG S5 EV Luxury Long Range: autonomía que declara la marca",
  "v": "430 km WLTP",
  "f": "2026-05-25",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-mgs5-ev_02089717727.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Leapmotor B10 Design: equipamiento y baúl",
  "v": "7 airbags, baúl de 430 litros",
  "f": "2026-01-02",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-leapmotor-b10.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Leapmotor B10 Design: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/leapmotor/b10/1217/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Leapmotor B10 Design: autonomía que declara la marca",
  "v": "516 km NEDC",
  "f": "2026-01-02",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-leapmotor-b10.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Lynk & Co 02 Pro: equipamiento y baúl",
  "v": "7 airbags, baúl de 410 litros",
  "f": "2026-02-03",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-lynk-co-02-pro-ev-66-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Lynk & Co 02 Pro: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/lynk-&-co/02/1166/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Lynk & Co 02 Pro: autonomía que declara la marca",
  "v": "515 km NEDC, 435 km WLTP",
  "f": "2026-02-03",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-lynk-co-02-pro-ev-66-kwh.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely EX5 Max: equipamiento y baúl",
  "v": "6 airbags, baúl de 461 litros",
  "f": "2025-06-02",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-geely-ex5.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Geely EX5 Max: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/geely-ex5---euro-ncap-2025-results---5-stars/s/ead1ab42-703a-4121-b161-540753eaee96",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Geely EX5 Max: autonomía que declara la marca",
  "v": "490 km NEDC, 425 km WLTP",
  "f": "2025-06-02",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-geely-ex5.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Leapmotor C10: equipamiento y baúl",
  "v": "7 airbags, baúl de 435 litros",
  "f": "2025-04-15",
  "l": "https://www.autoblog.com.uy/2025/04/lanzamiento-leapmotor-c10.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Leapmotor C10: Euro NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.euroncap.com/en/results/leapmotor/c10/53757",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Leapmotor C10: autonomía que declara la marca",
  "v": "530 km CLTC",
  "f": "2025-04-15",
  "l": "https://www.autoblog.com.uy/2025/04/lanzamiento-leapmotor-c10.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki e Vitara: equipamiento y baúl",
  "v": "7 airbags, baúl de 310 litros",
  "f": "2026-12-03",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-e-vitara.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Suzuki e Vitara: Euro NCAP",
  "v": "4 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/suzuki/e+vitara/1160/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Suzuki e Vitara: autonomía que declara la marca",
  "v": "475 km NEDC, 426 km WLTP",
  "f": "2026-12-03",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-e-vitara.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BYD Sealion Blue EV: equipamiento y baúl",
  "v": "9 airbags, baúl de 520 litros",
  "f": "2026-09-22",
  "l": "https://www.autoblog.com.uy/2026/09/lanzamiento-byd-sealion-blue.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD Sealion Blue EV: autonomía que declara la marca",
  "v": "440 km WLTP",
  "f": "2026-09-22",
  "l": "https://www.autoblog.com.uy/2026/09/lanzamiento-byd-sealion-blue.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai Elexio Limited: equipamiento y baúl",
  "v": "9 airbags, baúl de 506 litros",
  "f": "2026-10-16",
  "l": "https://www.autoblog.com.uy/5027/06/lanzamiento-hyundai-elexio.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Hyundai Elexio Limited: autonomía que declara la marca",
  "v": "450 km WLTP",
  "f": "2026-10-16",
  "l": "https://www.autoblog.com.uy/5027/06/lanzamiento-hyundai-elexio.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kia EV3 Light: equipamiento y baúl",
  "v": "6 airbags, baúl de 460 litros",
  "f": "2025-10-13",
  "l": "https://www.autoblog.com.uy/2025/10/lanzamiento-kia-ev3.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Kia EV3 Light: Euro NCAP",
  "v": "4 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/kia-ev3---euro-ncap-2025-results---standard-equipment-4-stars-and-with-safety-pack-5-stars/s/92ae3909-87a5-4ca2-a394-0f4c90188f50",
  "t": "mercado",
  "d": false,
  "o": "Con un paquete opcional de seguridad saca 5."
 },
 {
  "g": "Autonomía declarada",
  "n": "Kia EV3 Light: autonomía que declara la marca",
  "v": "436 km WLTP",
  "f": "2025-10-13",
  "l": "https://www.autoblog.com.uy/2025/10/lanzamiento-kia-ev3.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BYD Song Plus EV GS: equipamiento y baúl",
  "v": "7 airbags, baúl de 552 litros",
  "f": "2025-07-02",
  "l": "https://www.autoblog.com.uy/2025/07/lanzamiento-byd-song-plus-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "BYD Song Plus EV GS: Euro NCAP",
  "v": "5 de 5",
  "f": "2023",
  "l": "https://www.euroncap.com/en/results/byd/seal-u/50187",
  "t": "mercado",
  "d": false,
  "o": "Allá se llama Seal U."
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD Song Plus EV GS: autonomía que declara la marca",
  "v": "505 km NEDC",
  "f": "2025-07-02",
  "l": "https://www.autoblog.com.uy/2025/07/lanzamiento-byd-song-plus-ev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kia EV3 Light+ Long Range: equipamiento y baúl",
  "v": "6 airbags, baúl de 460 litros",
  "f": "2025-10-13",
  "l": "https://www.autoblog.com.uy/2025/10/lanzamiento-kia-ev3.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Kia EV3 Light+ Long Range: Euro NCAP",
  "v": "4 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/kia-ev3---euro-ncap-2025-results---standard-equipment-4-stars-and-with-safety-pack-5-stars/s/92ae3909-87a5-4ca2-a394-0f4c90188f50",
  "t": "mercado",
  "d": false,
  "o": "Con un paquete opcional de seguridad saca 5."
 },
 {
  "g": "Autonomía declarada",
  "n": "Kia EV3 Light+ Long Range: autonomía que declara la marca",
  "v": "605 km WLTP",
  "f": "2025-10-13",
  "l": "https://www.autoblog.com.uy/2025/10/lanzamiento-kia-ev3.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "BYD Sealion 7 AWD: equipamiento y baúl",
  "v": "9 airbags, baúl de 500 litros",
  "f": "2025-02-24",
  "l": "https://www.autoblog.com.uy/2025/02/lanzamiento-byd-sealion-7.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "BYD Sealion 7 AWD: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/assessments/byd/sealion+7/1117/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "BYD Sealion 7 AWD: autonomía que declara la marca",
  "v": "456 km WLTP",
  "f": "2025-02-24",
  "l": "https://www.autoblog.com.uy/2025/02/lanzamiento-byd-sealion-7.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota bZ4X: equipamiento y baúl",
  "v": "8 airbags, baúl de 452 litros",
  "f": "2026-04-24",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-toyota-bz4x.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Toyota bZ4X: Euro NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/find-a-car/toyota-bz4x---euro-ncap-2025-results---5-stars/s/20c03f60-1d43-4836-972d-62e1ceb2f187",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Toyota bZ4X: autonomía que declara la marca",
  "v": "525 km WLTP",
  "f": "2026-04-24",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-toyota-bz4x.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Riddara RD6 Eco 55 (pickup): equipamiento y baúl",
  "v": "4 airbags",
  "f": "2026-12-02",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-riddara-rd6-eco-55.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Autonomía declarada",
  "n": "Riddara RD6 Eco 55 (pickup): autonomía que declara la marca",
  "v": "298 km NEDC",
  "f": "2026-12-02",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-riddara-rd6-eco-55.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Alto 1.0 GL M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 214 litros",
  "f": "2025-09-03",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-suzuki-alto-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Mobi Like 1.0 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 247 litros",
  "f": "2024-06-10",
  "l": "https://www.autoblog.com.uy/2024/06/lanzamiento-fiat-mobi-like-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Mobi Like 1.0 M/T: Latin NCAP",
  "v": "1 de 5 adultos y 2 de 5 niños",
  "f": "2017",
  "l": "https://www.latinncap.com/es/resultado/fiat-mobi-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Kwid Evolution 1.0 SCe M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 290 litros",
  "f": "2026-09-24",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Kwid Evolution 1.0 SCe M/T: Latin NCAP",
  "v": "3 de 5 adultos y 3 de 5 niños",
  "f": "2017",
  "l": "https://www.latinncap.com/es/resultado/renault-kwid-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Kwid Techno 1.0 SCe M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 290 litros",
  "f": "2026-09-24",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Kwid Techno 1.0 SCe M/T: Latin NCAP",
  "v": "3 de 5 adultos y 3 de 5 niños",
  "f": "2017",
  "l": "https://www.latinncap.com/es/resultado/renault-kwid-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Kwid Bitono 1.0 SCe M/T: Latin NCAP",
  "v": "3 de 5 adultos y 3 de 5 niños",
  "f": "2017",
  "l": "https://www.latinncap.com/es/resultado/renault-kwid-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Kwid Outsider: equipamiento y baúl",
  "v": "4 airbags, baúl de 290 litros",
  "f": "2026-09-24",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-renault-kwid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Kwid Outsider: Latin NCAP",
  "v": "3 de 5 adultos y 3 de 5 niños",
  "f": "2017",
  "l": "https://www.latinncap.com/es/resultado/renault-kwid-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Celerio 1.0 GL M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 313 litros",
  "f": "2025-08-18",
  "l": "https://www.autoblog.com.uy/2025/08/lanzamiento-suzuki-celerio-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Mobi Trekking 1.0 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 247 litros",
  "f": "2023-02-28",
  "l": "https://www.autoblog.com.uy/2023/02/lanzamiento-fiat-mobi-trekking-my2023.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Mobi Trekking 1.0 M/T: Latin NCAP",
  "v": "1 de 5 adultos y 2 de 5 niños",
  "f": "2017",
  "l": "https://www.latinncap.com/es/resultado/fiat-mobi-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Celerio 1.0 GL AMT: equipamiento y baúl",
  "v": "6 airbags, baúl de 313 litros",
  "f": "2025-08-18",
  "l": "https://www.autoblog.com.uy/2025/08/lanzamiento-suzuki-celerio-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Citroën C3 Live 1.0 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 315 litros",
  "f": "2024-03-20",
  "l": "https://www.autoblog.com.uy/2024/03/lanzamiento-citroen-c3-10-mt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Citroën C3 Live 1.0 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/citroen-c3-2-airbags-2023",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Swift Hybrid 1.2 GL M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 265 litros",
  "f": "2026-12-04",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-swift-hybrid-gl-india.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Suzuki Swift Hybrid 1.2 GL M/T: Euro NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.euroncap.com/assessments/suzuki/swift/1036/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai HB20 1.0 Comfort M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 300 litros",
  "f": "2023-05-17",
  "l": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Hyundai HB20 1.0 Comfort M/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Polo Track 1.0 MPI M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 300 litros",
  "f": "2025-04-23",
  "l": "https://www.autoblog.com.uy/2025/04/lanzamiento-volkswagen-polo-track-10-mpi.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Polo Track 1.0 MPI M/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-polo-polo-track-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Sandero Life 1.0 M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 320 litros",
  "f": "2021-12-14",
  "l": "https://www.autoblog.com.uy/2021/12/lanzamiento-renault-sandero-my2022.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Sandero Life 1.0 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Citroën C3 Feel 1.0 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 315 litros",
  "f": "2024-03-20",
  "l": "https://www.autoblog.com.uy/2024/03/lanzamiento-citroen-c3-10-mt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Citroën C3 Feel 1.0 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/citroen-c3-2-airbags-2023",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Argo Endurance 1.3 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 300 litros",
  "f": "2025-06-16",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-fiat-argo-endurance.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Argo Endurance 1.3 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/fiat-argo-cronos-2-airbags-2021",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Peugeot 208 Active 1.0 M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 311 litros",
  "f": "2024-08-05",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-peugeot-208-my2025-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Peugeot 208 Active 1.0 M/T: Latin NCAP",
  "v": "2 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/peugeot-208-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Sandero Zen 1.0 M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 320 litros",
  "f": "2021-12-14",
  "l": "https://www.autoblog.com.uy/2021/12/lanzamiento-renault-sandero-my2022.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Sandero Zen 1.0 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Onix LT 1.0 M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 303 litros",
  "f": "2025-09-29",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Onix LT 1.0 M/T: Latin NCAP",
  "v": "5 de 5 adultos y 5 de 5 niños",
  "f": "2019",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-hatchback-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Stepway Zen 1.0 M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 320 litros",
  "f": "2023-06-22",
  "l": "https://www.autoblog.com.uy/2023/06/lanzamiento-renault-stepway-zen-10.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Stepway Zen 1.0 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Swift Hybrid 1.2 GL CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 265 litros",
  "f": "2026-12-04",
  "l": "https://www.autoblog.com.uy/2026/12/lanzamiento-suzuki-swift-hybrid-gl-india.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Suzuki Swift Hybrid 1.2 GL CVT: Euro NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.euroncap.com/assessments/suzuki/swift/1036/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai HB20 1.0 Premium M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 300 litros",
  "f": "2023-05-17",
  "l": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Hyundai HB20 1.0 Premium M/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Peugeot 208 Style 1.0 M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 311 litros",
  "f": "2024-08-05",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-peugeot-208-my2025-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Peugeot 208 Style 1.0 M/T: Latin NCAP",
  "v": "2 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/peugeot-208-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Citroën C3 1.6 automático: Latin NCAP",
  "v": "0 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/citroen-c3-2-airbags-2023",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Argo Trekking 1.3 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 300 litros",
  "f": "2023-02-27",
  "l": "https://www.autoblog.com.uy/2023/02/lanzamiento-fiat-argo-my2023-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Argo Trekking 1.3 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/fiat-argo-cronos-2-airbags-2021",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Swift Hybrid 1.2 GLX M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 265 litros",
  "f": "2026-11-18",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-suzuki-swift-hybrid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Suzuki Swift Hybrid 1.2 GLX M/T: Euro NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.euroncap.com/assessments/suzuki/swift/1036/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Stepway Zen 1.6 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Argo Trekking 1.3 CVT: equipamiento y baúl",
  "v": "4 airbags, baúl de 300 litros",
  "f": "2024-08-22",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-fiat-argo-trekking-13-cvt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Argo Trekking 1.3 CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/fiat-argo-cronos-2-airbags-2021",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Onix LTZ 1.0 Turbo M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 303 litros",
  "f": "2025-09-29",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Onix LTZ 1.0 Turbo M/T: Latin NCAP",
  "v": "5 de 5 adultos y 5 de 5 niños",
  "f": "2019",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-hatchback-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai HB20 1.6 Premium M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 300 litros",
  "f": "2023-05-17",
  "l": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Hyundai HB20 1.6 Premium M/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Citroën C3 You! 1.0 Turbo CVT: equipamiento y baúl",
  "v": "2 airbags, baúl de 315 litros",
  "f": "2025-02-03",
  "l": "https://www.autoblog.com.uy/2025/02/lanzamiento-citroen-c3-you-10-turbo-200.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Citroën C3 You! 1.0 Turbo CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/citroen-c3-2-airbags-2023",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Swift Hybrid 1.2 GLX CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 265 litros",
  "f": "2026-11-18",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-suzuki-swift-hybrid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Suzuki Swift Hybrid 1.2 GLX CVT: Euro NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.euroncap.com/assessments/suzuki/swift/1036/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Peugeot 208 T200 MHEV Allure 1.0 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 311 litros",
  "f": "2026-11-05",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-peugeot-208-t200-mhev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Peugeot 208 T200 MHEV Allure 1.0 CVT: Latin NCAP",
  "v": "2 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/peugeot-208-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "MG3 Hybrid+ 1.5 E-AT: equipamiento y baúl",
  "v": "7 airbags, baúl de 293 litros",
  "f": "2026-02-02",
  "l": "https://www.autoblog.com.uy/2026/01/lanzamiento-mg3-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "MG3 Hybrid+ 1.5 E-AT: Euro NCAP",
  "v": "4 de 5",
  "f": "2025",
  "l": "https://www.euroncap.com/press-media/mg-3-receives-four-stars-but-suffers-rare-and-serious-seat-failure-in-euro-ncap-crash-test/",
  "t": "mercado",
  "d": false,
  "o": "En la prueba falló la traba del asiento del conductor. MG se comprometió a rediseñarla."
 },
 {
  "g": "Equipamiento",
  "n": "Renault Clio V Zen 1.0 TCe M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 391 litros",
  "f": "2023-02-03",
  "l": "https://www.autoblog.com.uy/2023/02/lanzamiento-renault-clio-v.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Polo Comfortline: equipamiento y baúl",
  "v": "4 airbags, baúl de 300 litros",
  "f": "2023-08-17",
  "l": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-polo-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Polo Comfortline: Latin NCAP",
  "v": "3 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-polo-polo-track-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Onix Premier AT: equipamiento y baúl",
  "v": "6 airbags, baúl de 303 litros",
  "f": "2025-09-29",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Onix Premier AT: Latin NCAP",
  "v": "5 de 5 adultos y 5 de 5 niños",
  "f": "2019",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-hatchback-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Onix RS 1.0 Turbo A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 303 litros",
  "f": "2025-09-29",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Onix RS 1.0 Turbo A/T: Latin NCAP",
  "v": "5 de 5 adultos y 5 de 5 niños",
  "f": "2019",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-hatchback-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai HB20 1.6 Premium A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 300 litros",
  "f": "2023-05-17",
  "l": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Hyundai HB20 1.6 Premium A/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kia K3 Cross LX 1.4 M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 14 litros",
  "f": "2025-11-12",
  "l": "https://www.autoblog.com.uy/2025/11/lanzamiento-kia-k3-sedan-y-cross-lx-14.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Kia K3 Cross LX 1.4 M/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Stepway Intens 1.6 CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Peugeot 208 GT T200 MHEV 1.0 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 311 litros",
  "f": "2026-11-05",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-peugeot-208-t200-mhev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Peugeot 208 GT T200 MHEV 1.0 CVT: Latin NCAP",
  "v": "2 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/peugeot-208-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota Yaris Hatch 1.5 XLS CVT: equipamiento y baúl",
  "v": "7 airbags, baúl de 310 litros",
  "f": "2026-02-04",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-toyota-yaris-hatch-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Toyota Yaris Hatch 1.5 XLS CVT: Latin NCAP",
  "v": "2 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/toyota-yaris-sedan-hatchback-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Clio V Intens 1.0 TCe M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 391 litros",
  "f": "2023-02-03",
  "l": "https://www.autoblog.com.uy/2023/02/lanzamiento-renault-clio-v.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Polo Highline A/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 300 litros",
  "f": "2023-08-17",
  "l": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-polo-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Polo Highline A/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-polo-polo-track-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kia K3 Cross EX 1.4 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 14 litros",
  "f": "2024-03-21",
  "l": "https://www.autoblog.com.uy/2024/03/lanzamiento-kia-k3-sedan-y-k3-cross.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Kia K3 Cross EX 1.4 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota Yaris Hatch 1.5 S CVT: equipamiento y baúl",
  "v": "7 airbags, baúl de 310 litros",
  "f": "2026-02-04",
  "l": "https://www.autoblog.com.uy/2026/02/lanzamiento-toyota-yaris-hatch-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Toyota Yaris Hatch 1.5 S CVT: Latin NCAP",
  "v": "2 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/toyota-yaris-sedan-hatchback-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kia Soluto LX Plus 1.4 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 475 litros",
  "f": "2026-06-10",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-kia-soluto-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai HB20S 1.0 Comfort M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 475 litros",
  "f": "2023-05-17",
  "l": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Hyundai HB20S 1.0 Comfort M/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Dzire Hybrid 1.2 GLX M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 378 litros",
  "f": "2025-05-07",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-suzuki-dzire-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Logan Zen 1.0 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/renault-sandero-logan-stepway-4-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Onix Plus LT 1.0 M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 500 litros",
  "f": "2025-09-29",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Onix Plus LT 1.0 M/T: Latin NCAP",
  "v": "5 de 5 adultos y 5 de 5 niños",
  "f": "2019",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-plus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kia Soluto LX Plus 1.4 A/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 475 litros",
  "f": "2026-06-10",
  "l": "https://www.autoblog.com.uy/2026/06/lanzamiento-kia-soluto-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai HB20S 1.0 Premium M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 475 litros",
  "f": "2023-05-17",
  "l": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Hyundai HB20S 1.0 Premium M/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Dzire Hybrid 1.2 GLX CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 378 litros",
  "f": "2025-05-07",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-suzuki-dzire-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Onix Plus LTZ 1.0 Turbo M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 500 litros",
  "f": "2025-09-29",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Onix Plus LTZ 1.0 Turbo M/T: Latin NCAP",
  "v": "5 de 5 adultos y 5 de 5 niños",
  "f": "2019",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-plus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai HB20S 1.6 Premium M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 475 litros",
  "f": "2023-05-17",
  "l": "https://www.autoblog.com.uy/2023/05/lanzamiento-hyundai-hb20-y-hb20s-my2023.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Hyundai HB20S 1.6 Premium M/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/hyundai-nuevo-hb20-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kia K3 Sedán LX 1.4 M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 544 litros",
  "f": "2025-11-12",
  "l": "https://www.autoblog.com.uy/2025/11/lanzamiento-kia-k3-sedan-y-cross-lx-14.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Kia K3 Sedán LX 1.4 M/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Versa Drive Sense 1.6 M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 424 litros",
  "f": "2026-07-27",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-nissan-versa-drive.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Virtus Trendline 170 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 521 litros",
  "f": "2023-08-17",
  "l": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-virtus-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Virtus Trendline 170 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-virtus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Onix Plus Premier 1.0 Turbo A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 500 litros",
  "f": "2025-09-29",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-onix-y-onix-plus.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Onix Plus Premier 1.0 Turbo A/T: Latin NCAP",
  "v": "5 de 5 adultos y 5 de 5 niños",
  "f": "2019",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-new-onix-plus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Versa Sense 1.6 M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 466 litros",
  "f": "2026-07-27",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-nissan-versa-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Versa 1.6 Sense CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 466 litros",
  "f": "2026-07-27",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-nissan-versa-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Kia K3 Sedán EX 1.4 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 544 litros",
  "f": "2024-03-21",
  "l": "https://www.autoblog.com.uy/2024/03/lanzamiento-kia-k3-sedan-y-k3-cross.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Kia K3 Sedán EX 1.4 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Virtus Comfortline 170 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 521 litros",
  "f": "2023-08-17",
  "l": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-virtus-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Virtus Comfortline 170 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-virtus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Versa Advance 1.6 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 482 litros",
  "f": "2026-07-27",
  "l": "https://www.autoblog.com.uy/2026/07/lanzamiento-nissan-versa-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Virtus Highline 170 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 521 litros",
  "f": "2023-08-17",
  "l": "https://www.autoblog.com.uy/2023/08/lanzamiento-volkswagen-virtus-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Virtus Highline 170 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nuevo-virtus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota Corolla Hybrid XEI 1.8 e-CVT: equipamiento y baúl",
  "v": "7 airbags, baúl de 471 litros",
  "f": "2025-06-10",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-toyota-corolla-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Toyota Corolla Hybrid XEI 1.8 e-CVT: Latin NCAP",
  "v": "4 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/toyota-corolla-7-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota Corolla Hybrid SEG 1.8 e-CVT: equipamiento y baúl",
  "v": "7 airbags, baúl de 471 litros",
  "f": "2025-06-10",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-toyota-corolla-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Toyota Corolla Hybrid SEG 1.8 e-CVT: Latin NCAP",
  "v": "4 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/toyota-corolla-7-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Citroën Basalt Live Pack 1.0 M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 490 litros",
  "f": "2025-05-21",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-citroen-basalt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Citroën Basalt Live Pack 1.0 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/citroen-basalt-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Citroën Basalt Feel 1.0 M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 490 litros",
  "f": "2025-05-21",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-citroen-basalt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Citroën Basalt Feel 1.0 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/citroen-basalt-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely GX3 Pro GB 1.5 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 260 litros",
  "f": "2023-09-26",
  "l": "https://www.autoblog.com.uy/2023/09/lanzamiento-geely-gx3-pro-gb-y-gc-15-mt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chery Tiggo 2 Pro 1.5 M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2026",
  "l": "https://www.latinncap.com/es/resultado/chery-chirey-tiggo-2-tiggo-2-pro-tiggo-2-pro-max-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely GX3 Pro GC 1.5 M/T: equipamiento y baúl",
  "v": "2 airbags, baúl de 260 litros",
  "f": "2023-09-26",
  "l": "https://www.autoblog.com.uy/2023/09/lanzamiento-geely-gx3-pro-gb-y-gc-15-mt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Citroën Basalt 1.0 Turbo 200 CVT Shine: equipamiento y baúl",
  "v": "4 airbags, baúl de 490 litros",
  "f": "2025-05-21",
  "l": "https://www.autoblog.com.uy/2025/05/lanzamiento-citroen-basalt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Citroën Basalt 1.0 Turbo 200 CVT Shine: Latin NCAP",
  "v": "0 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/citroen-basalt-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely GX3 Pro GF 1.5 CVT: equipamiento y baúl",
  "v": "2 airbags, baúl de 260 litros",
  "f": "2023-02-01",
  "l": "https://www.autoblog.com.uy/2023/02/lanzamiento-geely-gx3-pro.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chery Tiggo 2 Pro 1.5 CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2026",
  "l": "https://www.latinncap.com/es/resultado/chery-chirey-tiggo-2-tiggo-2-pro-tiggo-2-pro-max-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Tera Trend 1.0 MPI M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 350 litros",
  "f": "2025-07-21",
  "l": "https://www.autoblog.com.uy/2025/07/lanzamiento-volkswagen-tera.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Tera Trend 1.0 MPI M/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-tera-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Fronx Hybrid 1.5 GL M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 304 litros",
  "f": "2024-11-26",
  "l": "https://www.autoblog.com.uy/2024/11/lanzamiento-suzuki-fronx-hybrid-gl.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Pulse Drive 1.3 M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 370 litros",
  "f": "2026-03-03",
  "l": "https://www.autoblog.com.uy/2026/03/lanzamiento-fiat-pulse-my2026-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Pulse Drive 1.3 M/T: Latin NCAP",
  "v": "2 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/fiat-pulse-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Jeep Avenger Altitude T200 MHEV 1.0 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 321 litros",
  "f": "2026-08-25",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-jeep-avenger-hybrid-mhev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Jeep Avenger Altitude T200 MHEV 1.0 CVT: Euro NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.euroncap.com/press-media/stellar-safety-ratings-but-not-for-stellantis/",
  "t": "mercado",
  "d": false,
  "o": "Probaron el Avenger eléctrico."
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Magnite Advance 1.0 Turbo M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 336 litros",
  "f": "2025-07-16",
  "l": "https://www.autoblog.com.uy/2025/07/lanzamiento-nissan-magnite.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Fronx Hybrid 1.5 GL A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 304 litros",
  "f": "2024-11-26",
  "l": "https://www.autoblog.com.uy/2024/11/lanzamiento-suzuki-fronx-hybrid-gl.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Nivus Comfortline 170 TSI 1.0 M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 415 litros",
  "f": "2025-03-13",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-volkswagen-nivus-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Nivus Comfortline 170 TSI 1.0 M/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nivus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Kardian Evolution 1.0 TCe 120 EDC: equipamiento y baúl",
  "v": "6 airbags, baúl de 358 litros",
  "f": "2025-09-01",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Kardian Evolution 1.0 TCe 120 EDC: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/renault-kardian-6-airbags-2025",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Pulse Drive 1.3 CVT: equipamiento y baúl",
  "v": "4 airbags, baúl de 370 litros",
  "f": "2026-03-03",
  "l": "https://www.autoblog.com.uy/2026/03/lanzamiento-fiat-pulse-my2026-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Pulse Drive 1.3 CVT: Latin NCAP",
  "v": "2 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/fiat-pulse-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Fronx Hybrid 1.5 GLX M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 304 litros",
  "f": "2023-10-13",
  "l": "https://www.autoblog.com.uy/2023/10/lanzamiento-suzuki-fronx-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Magnite Advance 1.0 Turbo CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 336 litros",
  "f": "2025-07-16",
  "l": "https://www.autoblog.com.uy/2025/07/lanzamiento-nissan-magnite.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Tera Comfort 170 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 350 litros",
  "f": "2025-07-21",
  "l": "https://www.autoblog.com.uy/2025/07/lanzamiento-volkswagen-tera.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Tera Comfort 170 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-tera-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Sonic Premier 1.0 Turbo A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 392 litros",
  "f": "2026-05-08",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-chevrolet-sonic.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Kardian Techno 1.0 TCe 120 EDC: equipamiento y baúl",
  "v": "6 airbags, baúl de 358 litros",
  "f": "2025-09-01",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Kardian Techno 1.0 TCe 120 EDC: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/renault-kardian-6-airbags-2025",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Tracker LT AT: equipamiento y baúl",
  "v": "6 airbags, baúl de 393 litros",
  "f": "2025-09-08",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-tracker-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Jeep Avenger Longitude T200 MHEV 1.0 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 321 litros",
  "f": "2026-08-25",
  "l": "https://www.autoblog.com.uy/5027/08/lanzamiento-jeep-avenger-hybrid-mhev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Jeep Avenger Longitude T200 MHEV 1.0 CVT: Euro NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.euroncap.com/press-media/stellar-safety-ratings-but-not-for-stellantis/",
  "t": "mercado",
  "d": false,
  "o": "Probaron el Avenger eléctrico."
 },
 {
  "g": "Equipamiento",
  "n": "Suzuki Fronx Hybrid 1.5 GLX A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 304 litros",
  "f": "2023-10-13",
  "l": "https://www.autoblog.com.uy/2023/10/lanzamiento-suzuki-fronx-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen T-Cross Trendline 170 TSI 1.0 M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 373 litros",
  "f": "2024-08-15",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-volkswagen-t-cross-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen T-Cross Trendline 170 TSI 1.0 M/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-t-cross-6-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Tera High 170 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 350 litros",
  "f": "2025-07-21",
  "l": "https://www.autoblog.com.uy/2025/07/lanzamiento-volkswagen-tera.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Tera High 170 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-tera-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Pulse Impetus T200 1.0 CVT: equipamiento y baúl",
  "v": "4 airbags, baúl de 370 litros",
  "f": "2026-03-03",
  "l": "https://www.autoblog.com.uy/2026/03/lanzamiento-fiat-pulse-my2026-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Pulse Impetus T200 1.0 CVT: Latin NCAP",
  "v": "2 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/fiat-pulse-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Nivus Comfortline 200 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 415 litros",
  "f": "2025-03-13",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-volkswagen-nivus-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Nivus Comfortline 200 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nivus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Tera Outfit 170 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 350 litros",
  "f": "2025-07-21",
  "l": "https://www.autoblog.com.uy/2025/07/lanzamiento-volkswagen-tera.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Tera Outfit 170 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-tera-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Kardian Iconic 1.0 TCe 120 EDC: equipamiento y baúl",
  "v": "6 airbags, baúl de 358 litros",
  "f": "2025-09-01",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-renault-kardian-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Kardian Iconic 1.0 TCe 120 EDC: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/renault-kardian-6-airbags-2025",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen T-Cross Trendline 200 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 373 litros",
  "f": "2024-08-15",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-volkswagen-t-cross-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen T-Cross Trendline 200 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-t-cross-6-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Tracker LTZ 1.2 Turbo A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 393 litros",
  "f": "2025-09-08",
  "l": "https://www.autoblog.com.uy/2025/09/lanzamiento-chevrolet-tracker-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Nivus Highline 200 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 415 litros",
  "f": "2025-03-13",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-volkswagen-nivus-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Nivus Highline 200 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-nivus-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota Yaris Cross Hybrid XEI 1.5 e-CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 391 litros",
  "f": "2025-12-05",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-toyota-yaris-cross-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Toyota Yaris Cross Hybrid XEI 1.5 e-CVT: Latin NCAP",
  "v": "2 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/toyota-yaris-cross-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen T-Cross Comfortline 200 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 373 litros",
  "f": "2024-08-15",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-volkswagen-t-cross-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen T-Cross Comfortline 200 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-t-cross-6-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Tracker Premier 1.2 Turbo A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 393 litros",
  "f": "2025-11-04",
  "l": "https://www.autoblog.com.uy/2025/11/lanzamiento-chevrolet-tracker-premier.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota Yaris Cross Hybrid SEG 1.5 e-CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 391 litros",
  "f": "2025-12-05",
  "l": "https://www.autoblog.com.uy/2025/12/lanzamiento-toyota-yaris-cross-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Toyota Yaris Cross Hybrid SEG 1.5 e-CVT: Latin NCAP",
  "v": "2 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/toyota-yaris-cross-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen T-Cross Highline 200 TSI 1.0 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 373 litros",
  "f": "2024-08-15",
  "l": "https://www.autoblog.com.uy/2024/08/lanzamiento-volkswagen-t-cross-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen T-Cross Highline 200 TSI 1.0 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-t-cross-6-airbags-2024",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GWM Haval Jolion Elite 1.5T M/T: equipamiento y baúl",
  "v": "4 airbags, baúl de 430 litros",
  "f": "2024-10-21",
  "l": "https://www.autoblog.com.uy/2024/10/lanzamiento-haval-jolion-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "GWM Haval Jolion Deluxe 1.5T DCT: equipamiento y baúl",
  "v": "6 airbags, baúl de 430 litros",
  "f": "2024-10-21",
  "l": "https://www.autoblog.com.uy/2024/10/lanzamiento-haval-jolion-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Duster Intens Plus 1.6 SCe M/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 475 litros",
  "f": "2024-03-20",
  "l": "https://www.autoblog.com.uy/2024/03/lanzamiento-renault-duster-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Duster Intens Plus 1.6 SCe M/T: Latin NCAP",
  "v": "0 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/renault-duster-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Duster Intens Plus 1.6 SCe CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 475 litros",
  "f": "2024-03-20",
  "l": "https://www.autoblog.com.uy/2024/03/lanzamiento-renault-duster-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Duster Intens Plus 1.6 SCe CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/renault-duster-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Fastback Audace T200 1.0 CVT: equipamiento y baúl",
  "v": "4 airbags, baúl de 600 litros",
  "f": "2024-02-02",
  "l": "https://www.autoblog.com.uy/2024/02/lanzamiento-fiat-fastback-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Fastback Audace T200 1.0 CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2026",
  "l": "https://www.latinncap.com/es/resultado/fiat-fastback-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Honda WR-V Sport 1.5 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 458 litros",
  "f": "2026-09-21",
  "l": "https://www.autoblog.com.uy/2026/09/lanzamiento-honda-wr-v-sport-15-cvt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Peugeot 2008 T200 MHEV Allure 1.0 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 403 litros",
  "f": "2026-11-05",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-peugeot-2008-t200-mhev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Peugeot 2008 T200 MHEV Allure 1.0 CVT: Latin NCAP",
  "v": "1 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/peugeot-2008-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chery Tiggo 4 CSH Luxury 1.5 híbrido: equipamiento y baúl",
  "v": "6 airbags, baúl de 342 litros",
  "f": "2025-06-17",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-chery-tiggo-4-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chery Tiggo 4 CSH Luxury 1.5 híbrido: Euro NCAP",
  "v": "4 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/mercedes-star-shines-bright-as-euro-ncap-s-final-results-deliver-safer-options-for-every-buyer/s/145a210d-bb9e-4ade-bf34-e205256b285b",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Fastback Impetus T200 1.0 CVT: equipamiento y baúl",
  "v": "4 airbags, baúl de 600 litros",
  "f": "2024-02-02",
  "l": "https://www.autoblog.com.uy/2024/02/lanzamiento-fiat-fastback-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Fastback Impetus T200 1.0 CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2026",
  "l": "https://www.latinncap.com/es/resultado/fiat-fastback-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai Creta Safe 1.0 T-GDi A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 422 litros",
  "f": "2025-04-02",
  "l": "https://www.autoblog.com.uy/2025/04/lanzamiento-hyundai-creta-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Honda WR-V EX 1.5 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 458 litros",
  "f": "2026-05-11",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-honda-wr-v-ex-15-cvt.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely Cityray GC 1.5T DCT: equipamiento y baúl",
  "v": "6 airbags, baúl de 571 litros",
  "f": "2025-03-28",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-geely-cityray.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Jeep Renegade Altitude 1.3 T270 A/T: equipamiento y baúl",
  "v": "7 airbags, baúl de 385 litros",
  "f": "2025-08-14",
  "l": "https://www.autoblog.com.uy/2025/08/lanzamiento-jeep-renegade-altitude-13.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Jeep Renegade Altitude 1.3 T270 A/T: Latin NCAP",
  "v": "1 de 5",
  "f": "2023",
  "l": "https://www.latinncap.com/es/resultado/jeep-renegade-2-airbags-2023",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Peugeot 2008 GT T200 MHEV 1.0 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 403 litros",
  "f": "2026-11-05",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-peugeot-2008-t200-mhev.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Peugeot 2008 GT T200 MHEV 1.0 CVT: Latin NCAP",
  "v": "1 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/peugeot-2008-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Duster Iconic Plus 1.6 SCe CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 475 litros",
  "f": "2024-03-20",
  "l": "https://www.autoblog.com.uy/2024/03/lanzamiento-renault-duster-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Duster Iconic Plus 1.6 SCe CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/renault-duster-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chery Tiggo 4 CSH Premium 1.5 híbrido: equipamiento y baúl",
  "v": "7 airbags, baúl de 342 litros",
  "f": "2025-06-17",
  "l": "https://www.autoblog.com.uy/2025/06/lanzamiento-chery-tiggo-4-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chery Tiggo 4 CSH Premium 1.5 híbrido: Euro NCAP",
  "v": "4 de 5",
  "f": "2025",
  "l": "https://news.euroncap.com/safercars/mercedes-star-shines-bright-as-euro-ncap-s-final-results-deliver-safer-options-for-every-buyer/s/145a210d-bb9e-4ade-bf34-e205256b285b",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Duster Iconic Plus 1.3 TCe CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 475 litros",
  "f": "2024-03-20",
  "l": "https://www.autoblog.com.uy/2024/03/lanzamiento-renault-duster-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Duster Iconic Plus 1.3 TCe CVT: Latin NCAP",
  "v": "0 de 5",
  "f": "2021",
  "l": "https://www.latinncap.com/es/resultado/renault-duster-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Honda WR-V EX-L 1.5 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 458 litros",
  "f": "2025-11-27",
  "l": "https://www.autoblog.com.uy/2025/11/lanzamiento-honda-wr-v_01134291704.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely Cityray GK: equipamiento y baúl",
  "v": "6 airbags, baúl de 571 litros",
  "f": "2025-03-28",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-geely-cityray.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Kicks Sense 1.0T EDC: equipamiento y baúl",
  "v": "6 airbags, baúl de 454 a 479 litros",
  "f": "2025-11-13",
  "l": "https://www.autoblog.com.uy/2025/11/lanzamiento-nissan-kicks.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Nissan Kicks Sense 1.0T EDC: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/nissan-nuevo-kicks-6-airbags-2025",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai Creta Limited 1.0 T-GDi A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 422 litros",
  "f": "2025-04-02",
  "l": "https://www.autoblog.com.uy/2025/04/lanzamiento-hyundai-creta-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Kicks 1.0T Advance EDC: equipamiento y baúl",
  "v": "6 airbags, baúl de 454 a 479 litros",
  "f": "2025-11-13",
  "l": "https://www.autoblog.com.uy/2025/11/lanzamiento-nissan-kicks.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Nissan Kicks 1.0T Advance EDC: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/nissan-nuevo-kicks-6-airbags-2025",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Geely Cityray GF 1.5T DCT: equipamiento y baúl",
  "v": "6 airbags, baúl de 571 litros",
  "f": "2025-03-28",
  "l": "https://www.autoblog.com.uy/2025/03/lanzamiento-geely-cityray.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Honda HR-V EX-L 1.5 CVT: equipamiento y baúl",
  "v": "6 airbags, baúl de 354 litros",
  "f": "2025-10-08",
  "l": "https://www.autoblog.com.uy/2025/10/lanzamiento-honda-hr-v-my2026-facelift.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Jeep Compass Sport 1.3 T270 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 390 litros",
  "f": "2025-02-26",
  "l": "https://www.autoblog.com.uy/2025/02/lanzamiento-jeep-compass-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Boreal Evolution 1.3 TCe EDC: equipamiento y baúl",
  "v": "6 airbags, baúl de 586 litros",
  "f": "2026-04-23",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-renault-boreal.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Boreal Evolution 1.3 TCe EDC: Latin NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.latinncap.com/es/resultado/renault-boreal-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Nissan Kicks Exclusive 1.0T EDC: equipamiento y baúl",
  "v": "6 airbags, baúl de 454 a 479 litros",
  "f": "2025-11-13",
  "l": "https://www.autoblog.com.uy/2025/11/lanzamiento-nissan-kicks.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Nissan Kicks Exclusive 1.0T EDC: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/nissan-nuevo-kicks-6-airbags-2025",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota Corolla Cross Hybrid XEI 1.8 e-CVT: equipamiento y baúl",
  "v": "7 airbags, baúl de 440 litros",
  "f": "2025-08-19",
  "l": "https://www.autoblog.com.uy/2025/08/lanzamiento-toyota-corolla-cross-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Hyundai Kona Hybrid Safe 1.6 DCT: equipamiento y baúl",
  "v": "7 airbags, baúl de 466 litros",
  "f": "2026-11-30",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-hyundai-kona-hybrid-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Hyundai Kona Hybrid Safe 1.6 DCT: Euro NCAP",
  "v": "4 de 5",
  "f": "2023",
  "l": "https://news.euroncap.com/images-and-videos/all/hyundai-kona---euro-ncap-2023-results---4-stars/s/8f489793-0cc1-4801-a788-d97aa89a5c1c",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Boreal Iconic 1.3 TCe EDC: equipamiento y baúl",
  "v": "6 airbags, baúl de 586 litros",
  "f": "2026-04-23",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-renault-boreal.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Renault Boreal Iconic 1.3 TCe EDC: Latin NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.latinncap.com/es/resultado/renault-boreal-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Taos Comfortline 250 TSI 1.4 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 498 litros",
  "f": "2026-05-01",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-volkswagen-taos-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Taos Comfortline 250 TSI 1.4 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-taos-6-airbags-2025",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota Corolla Cross Hybrid SEG 1.8 e-CVT: equipamiento y baúl",
  "v": "7 airbags, baúl de 440 litros",
  "f": "2025-08-19",
  "l": "https://www.autoblog.com.uy/2025/08/lanzamiento-toyota-corolla-cross-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Taos Highline 250 TSI 1.4 A/T: equipamiento y baúl",
  "v": "6 airbags, baúl de 498 litros",
  "f": "2026-05-01",
  "l": "https://www.autoblog.com.uy/2026/04/lanzamiento-volkswagen-taos-my2026.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Volkswagen Taos Highline 250 TSI 1.4 A/T: Latin NCAP",
  "v": "5 de 5",
  "f": "2025",
  "l": "https://www.latinncap.com/es/resultado/volkswagen-taos-6-airbags-2025",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Toyota RAV4 Hybrid S Plus 2.5 e-CVT 2WD: equipamiento y baúl",
  "v": "7 airbags, baúl de 514 litros",
  "f": "2026-05-20",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-toyota-rav4-hybrid.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Toyota RAV4 Hybrid S Plus 2.5 e-CVT 2WD: Euro NCAP",
  "v": "5 de 5",
  "f": "2026",
  "l": "https://www.euroncap.com/assessments/toyota/rav4/1260/",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Strada Endurance Cabina Plus 1.3 M/T: equipamiento y baúl",
  "v": "2 airbags",
  "f": "2023-10-20",
  "l": "https://www.autoblog.com.uy/2023/10/lanzamiento-fiat-strada-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Strada Endurance Cabina Plus 1.3 M/T: Latin NCAP",
  "v": "1 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/fiat-strada-cabina-simple-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Saveiro Cabina Simple 1.6 M/T: equipamiento y baúl",
  "v": "2 airbags",
  "f": "2024-09-09",
  "l": "https://www.autoblog.com.uy/2024/09/lanzamiento-volkswagen-saveiro-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Strada Freedom Cabina Doble 1.3 M/T: equipamiento y baúl",
  "v": "4 airbags",
  "f": "2023-10-20",
  "l": "https://www.autoblog.com.uy/2023/10/lanzamiento-fiat-strada-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Strada Freedom Cabina Doble 1.3 M/T: Latin NCAP",
  "v": "1 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/fiat-strada-cabina-doble-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Volkswagen Saveiro Cabina Doble 1.6 M/T: equipamiento y baúl",
  "v": "2 airbags",
  "f": "2024-09-09",
  "l": "https://www.autoblog.com.uy/2024/09/lanzamiento-volkswagen-saveiro-my2025.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Oroch Cargo 1.6 SCe M/T: equipamiento y baúl",
  "v": "2 airbags",
  "f": "2022-06-06",
  "l": "https://www.autoblog.com.uy/2022/06/lanzamiento-renault-oroch-my2022.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Montana LT 1.2 Turbo A/T: equipamiento y baúl",
  "v": "6 airbags",
  "f": "2026-11-10",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chevrolet-montana-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Montana LT 1.2 Turbo A/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-montana-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Strada Volcano Cabina Doble 1.3 CVT: equipamiento y baúl",
  "v": "4 airbags",
  "f": "2023-10-20",
  "l": "https://www.autoblog.com.uy/2023/10/lanzamiento-fiat-strada-my2024.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Strada Volcano Cabina Doble 1.3 CVT: Latin NCAP",
  "v": "1 de 5",
  "f": "2022",
  "l": "https://www.latinncap.com/es/resultado/fiat-strada-cabina-doble-4-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Oroch Zen 1.6 SCe M/T: equipamiento y baúl",
  "v": "2 airbags",
  "f": "2022-06-06",
  "l": "https://www.autoblog.com.uy/2022/06/lanzamiento-renault-oroch-my2022.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Oroch Intens Outsider 1.6 SCe M/T: equipamiento y baúl",
  "v": "2 airbags",
  "f": "2023-09-13",
  "l": "https://www.autoblog.com.uy/2023/09/lanzamiento-renault-oroch-intens.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Montana LTZ 1.2 Turbo A/T: equipamiento y baúl",
  "v": "6 airbags",
  "f": "2026-11-10",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chevrolet-montana-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Montana LTZ 1.2 Turbo A/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-montana-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Renault Oroch Intens 1.3 TCe CVT: equipamiento y baúl",
  "v": "2 airbags",
  "f": "2022-06-06",
  "l": "https://www.autoblog.com.uy/2022/06/lanzamiento-renault-oroch-my2022.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Chevrolet Montana Premier 1.2 Turbo A/T: equipamiento y baúl",
  "v": "6 airbags",
  "f": "2026-11-10",
  "l": "https://www.autoblog.com.uy/2026/11/lanzamiento-chevrolet-montana-my2027.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Chevrolet Montana Premier 1.2 Turbo A/T: Latin NCAP",
  "v": "3 de 5",
  "f": "2024",
  "l": "https://www.latinncap.com/es/resultado/chevrolet-montana-6-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Toro Freedom 1.3 T270 A/T: equipamiento y baúl",
  "v": "6 airbags",
  "f": "2024-04-08",
  "l": "https://www.autoblog.com.uy/2024/04/lanzamiento-fiat-toro-freedom-13-t270.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Toro Freedom 1.3 T270 A/T: Latin NCAP",
  "v": "4 de 5 adultos y 4 de 5 niños",
  "f": "2018",
  "l": "https://www.latinncap.com/es/resultado/fiat-toro-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Equipamiento",
  "n": "Fiat Toro Volcano 1.3 T270 A/T: equipamiento y baúl",
  "v": "6 airbags",
  "f": "2026-05-18",
  "l": "https://www.autoblog.com.uy/2026/05/lanzamiento-fiat-toro-my2026-restyling.html",
  "t": "mercado",
  "d": false,
  "o": ""
 },
 {
  "g": "Estrellas de seguridad",
  "n": "Fiat Toro Volcano 1.3 T270 A/T: Latin NCAP",
  "v": "4 de 5 adultos y 4 de 5 niños",
  "f": "2018",
  "l": "https://www.latinncap.com/es/resultado/fiat-toro-2-airbags",
  "t": "mercado",
  "d": false,
  "o": ""
 }
];
