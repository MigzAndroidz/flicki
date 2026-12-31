import type { PartMotionSpec } from "./spring";
import type { SoundSpec } from "./sound";

export type SvgElSpec = [string, Record<string, string | number>];
export interface PartSpec {
  part: string;
  stroke: SvgElSpec[];
  fill: SvgElSpec[];
}
export interface IconDefinition {
  category: "filipino" | "dev-ai" | "ui";
  name: string;
  pascal: string;
  label: string;
  motionDesc: string;
  sound: SoundSpec;
  motions: PartMotionSpec[];
  parts: PartSpec[];
}

export const ICON_DEFINITIONS: IconDefinition[] = [
  {
    "category": "filipino",
    "name": "jeepney",
    "pascal": "Jeepney",
    "label": "Jeepney",
    "motionDesc": "Cab bounces on suspension while driving forward and headlights flash",
    "sound": {
      "family": "filipino",
      "pitch": 330,
      "panStart": -0.35,
      "panEnd": 0.35,
      "duration": 0.22,
      "interval": 1.25
    },
    "motions": [
      {
        "part": "cab",
        "kind": "launch",
        "amount": 2.2,
        "amountY": -1.4,
        "duration": 480,
        "spring": {
          "stiffness": 320,
          "damping": 13
        }
      },
      {
        "part": "lights",
        "kind": "blink",
        "duration": 360,
        "delay": 40
      },
      {
        "part": "wheels",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 480,
        "spring": {
          "stiffness": 320,
          "damping": 13
        }
      }
    ],
    "parts": [
      {
        "part": "cab",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.25V5"
            }
          ],
          [
            "rect",
            {
              "x": 5,
              "y": 5,
              "width": 14,
              "height": 13,
              "rx": 2.5
            }
          ],
          [
            "path",
            {
              "d": "M5 11h14"
            }
          ],
          [
            "path",
            {
              "d": "M12 5v6"
            }
          ],
          [
            "path",
            {
              "d": "M3 8.5v2.5h2"
            }
          ],
          [
            "path",
            {
              "d": "M21 8.5v2.5h-2"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 13.75h5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 15.75h5"
            }
          ],
          [
            "path",
            {
              "d": "M4 18h16"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 3.25V5"
            }
          ],
          [
            "rect",
            {
              "x": 5,
              "y": 5,
              "width": 14,
              "height": 13,
              "rx": 2.5,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M5 11h14"
            }
          ],
          [
            "path",
            {
              "d": "M12 5v6"
            }
          ],
          [
            "path",
            {
              "d": "M3 8.5v2.5h2"
            }
          ],
          [
            "path",
            {
              "d": "M21 8.5v2.5h-2"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 13.75h5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 15.75h5"
            }
          ],
          [
            "path",
            {
              "d": "M4 18h16"
            }
          ]
        ]
      },
      {
        "part": "lights",
        "stroke": [
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 14.75,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 14.75,
              "r": 0.9
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 14.75,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 14.75,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      },
      {
        "part": "wheels",
        "stroke": [
          [
            "path",
            {
              "d": "M7 18v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M17 18v2.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M7 18v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M17 18v2.5"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "tricycle",
    "pascal": "Tricycle",
    "label": "Tricycle",
    "motionDesc": "Both wheels spin while the sidecar canopy tilts and bounces forward",
    "sound": {
      "family": "filipino",
      "pitch": 370,
      "panStart": -0.3,
      "panEnd": 0.35,
      "duration": 0.2,
      "interval": 1.2
    },
    "motions": [
      {
        "part": "body",
        "kind": "launch",
        "amount": 1.8,
        "amountY": -1.1,
        "duration": 460
      },
      {
        "part": "wheel-l",
        "kind": "spin",
        "amount": 360,
        "origin": "center",
        "duration": 520
      },
      {
        "part": "wheel-r",
        "kind": "spin",
        "amount": 360,
        "origin": "center",
        "duration": 520
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "path",
            {
              "d": "M4 7h10a2 2 0 0 1 2 2v1H4V7z"
            }
          ],
          [
            "path",
            {
              "d": "M5 10v6h9v-6"
            }
          ],
          [
            "path",
            {
              "d": "M16 10l2.5 1 1.5 5"
            }
          ],
          [
            "path",
            {
              "d": "M17 8.5l2.5-.5"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 17.5h6.25"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M4 7h10a2 2 0 0 1 2 2v1H4V7z",
              "fill": "currentColor"
            }
          ],
          [
            "path",
            {
              "d": "M5 10v6h9v-6",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M16 10l2.5 1 1.5 5"
            }
          ],
          [
            "path",
            {
              "d": "M17 8.5l2.5-.5"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 17.5h6.25"
            }
          ]
        ]
      },
      {
        "part": "wheel-l",
        "stroke": [
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 17.5,
              "r": 2.25
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 17.5,
              "r": 2.25,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      },
      {
        "part": "wheel-r",
        "stroke": [
          [
            "circle",
            {
              "cx": 18.25,
              "cy": 17.5,
              "r": 2.25
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 18.25,
              "cy": 17.5,
              "r": 2.25,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "peso-sign",
    "pascal": "PesoSign",
    "label": "Peso Sign",
    "motionDesc": "Double horizontal peso bars sweep across with spring overshoot while the P pops",
    "sound": {
      "family": "filipino",
      "pitch": 587,
      "panStart": -0.25,
      "panEnd": 0.25,
      "duration": 0.2,
      "interval": 1.33
    },
    "motions": [
      {
        "part": "stem",
        "kind": "scalePulse",
        "amount": 0.14,
        "duration": 420
      },
      {
        "part": "bars",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 440,
        "delay": 40
      }
    ],
    "parts": [
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 20V4h5a4.5 4.5 0 0 1 0 9h-5"
            }
          ]
        ],
        "fill": [
          [
            "rect",
            {
              "x": 3,
              "y": 3,
              "width": 18,
              "height": 18,
              "rx": 4,
              "fill": "currentColor",
              "fillOpacity": "0.18",
              "stroke": "none"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 18.5V5.5h4a3.75 3.75 0 0 1 0 7.5h-4"
            }
          ]
        ]
      },
      {
        "part": "bars",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 7.25h13.5"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 10.25h13.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6 8.25h11"
            }
          ],
          [
            "path",
            {
              "d": "M6 10.75h11"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sari-sari-store",
    "pascal": "SariSariStore",
    "label": "Sari-Sari Store",
    "motionDesc": "Striped awning bounces open while the counter window pops warmly",
    "sound": {
      "family": "filipino",
      "pitch": 440,
      "panStart": -0.15,
      "panEnd": 0.15,
      "duration": 0.22,
      "interval": 1.25
    },
    "motions": [
      {
        "part": "awning",
        "kind": "translateY",
        "amount": -1.6,
        "duration": 440,
        "spring": {
          "stiffness": 360,
          "damping": 14
        }
      },
      {
        "part": "counter",
        "kind": "scalePulse",
        "amount": 0.14,
        "duration": 420,
        "delay": 70
      }
    ],
    "parts": [
      {
        "part": "awning",
        "stroke": [
          [
            "path",
            {
              "d": "M3 9.5L4.75 4.5h14.5L21 9.5H3z"
            }
          ],
          [
            "path",
            {
              "d": "M8.25 4.5L7.5 9.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 4.5v5"
            }
          ],
          [
            "path",
            {
              "d": "M15.75 4.5l.75 5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M3 9.5L4.75 4.5h14.5L21 9.5H3z",
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "store",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 9.5V20h15V9.5"
            }
          ],
          [
            "path",
            {
              "d": "M6 16.5h12"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M4.5 9.5V20h15V9.5",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M6 16.5h12"
            }
          ]
        ]
      },
      {
        "part": "counter",
        "stroke": [
          [
            "rect",
            {
              "x": 7.5,
              "y": 12.5,
              "width": 9,
              "height": 4,
              "rx": 1
            }
          ]
        ],
        "fill": [
          [
            "rect",
            {
              "x": 7.5,
              "y": 12.5,
              "width": 9,
              "height": 4,
              "rx": 1,
              "fill": "currentColor",
              "fillOpacity": "0.24"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "bahay-kubo",
    "pascal": "BahayKubo",
    "label": "Bahay Kubo",
    "motionDesc": "Thatched roof lifts and settles gently over the stilted hut",
    "sound": {
      "family": "filipino",
      "pitch": 392,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.24,
      "interval": 1.5
    },
    "motions": [
      {
        "part": "roof",
        "kind": "translateY",
        "amount": -1.8,
        "duration": 480,
        "spring": {
          "stiffness": 300,
          "damping": 14
        }
      },
      {
        "part": "hut",
        "kind": "scalePulse",
        "amount": 0.08,
        "duration": 420,
        "delay": 60
      }
    ],
    "parts": [
      {
        "part": "roof",
        "stroke": [
          [
            "path",
            {
              "d": "M3 11.5L12 4l9 7.5H3z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M3 11.5L12 4l9 7.5H3z",
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "hut",
        "stroke": [
          [
            "path",
            {
              "d": "M6 11.5V17h12v-5.5"
            }
          ],
          [
            "rect",
            {
              "x": 10,
              "y": 13.5,
              "width": 4,
              "height": 3.5,
              "rx": 0.5
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6 11.5V17h12v-5.5",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "rect",
            {
              "x": 10,
              "y": 13.5,
              "width": 4,
              "height": 3.5,
              "rx": 0.5,
              "fill": "currentColor",
              "fillOpacity": "0.24"
            }
          ]
        ]
      },
      {
        "part": "stilts",
        "stroke": [
          [
            "path",
            {
              "d": "M6.75 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.5 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M17.25 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M4 20.5h16"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6.75 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.5 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M17.25 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M4 20.5h16"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "bagyo",
    "pascal": "Bagyo",
    "label": "Bagyo",
    "motionDesc": "Typhoon spiral swirls 360° with an energetic wind-gust pulse",
    "sound": {
      "family": "filipino",
      "pitch": 294,
      "panStart": -0.45,
      "panEnd": 0.45,
      "duration": 0.28,
      "interval": 1.18
    },
    "motions": [
      {
        "part": "swirl",
        "kind": "spin",
        "amount": 360,
        "origin": "center",
        "duration": 600,
        "spring": {
          "stiffness": 190,
          "damping": 16
        }
      },
      {
        "part": "eye",
        "kind": "scalePulse",
        "amount": 0.22,
        "duration": 460
      }
    ],
    "parts": [
      {
        "part": "swirl",
        "stroke": [
          [
            "path",
            {
              "d": "M12 9.25C12 5.5 15.5 3.75 19.5 4.75c-2.25 1.5-3 3.75-4.75 7.25"
            }
          ],
          [
            "path",
            {
              "d": "M12 14.75C12 18.5 8.5 20.25 4.5 19.25c2.25-1.5 3-3.75 4.75-7.25"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 9.5A7.25 7.25 0 0 1 11 4.75"
            }
          ],
          [
            "path",
            {
              "d": "M18.5 14.5A7.25 7.25 0 0 1 13 19.25"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 9.25C12 5.5 15.5 3.75 19.5 4.75c-2.25 1.5-3 3.75-4.75 7.25",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M12 14.75C12 18.5 8.5 20.25 4.5 19.25c2.25-1.5 3-3.75 4.75-7.25",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 9.5A7.25 7.25 0 0 1 11 4.75"
            }
          ],
          [
            "path",
            {
              "d": "M18.5 14.5A7.25 7.25 0 0 1 13 19.25"
            }
          ]
        ]
      },
      {
        "part": "eye",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2.75
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 3,
              "fill": "currentColor"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "brownout",
    "pascal": "Brownout",
    "label": "Brownout",
    "motionDesc": "Lightbulb flickers rapidly like a power dip, then the X pops with spring snap",
    "sound": {
      "family": "filipino",
      "pitch": 415,
      "panStart": 0.1,
      "panEnd": -0.25,
      "duration": 0.2,
      "interval": 0.78
    },
    "motions": [
      {
        "part": "bulb",
        "kind": "flicker",
        "duration": 380
      },
      {
        "part": "cross",
        "kind": "scalePulse",
        "amount": 0.32,
        "delay": 160,
        "duration": 340,
        "spring": {
          "stiffness": 460,
          "damping": 14
        }
      }
    ],
    "parts": [
      {
        "part": "bulb",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 14.75a5.5 5.5 0 1 1 7 0c-.65.6-1 1.4-1 2.25v.5h-5V17c0-.85-.35-1.65-1-2.25z"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 20.25h4.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M8.5 14.75a5.5 5.5 0 1 1 7 0c-.65.6-1 1.4-1 2.25v.5h-5V17c0-.85-.35-1.65-1-2.25z",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 20.25h4.5"
            }
          ]
        ]
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M10 8.5l4 4"
            }
          ],
          [
            "path",
            {
              "d": "M14 8.5l-4 4"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M10 8.5l4 4"
            }
          ],
          [
            "path",
            {
              "d": "M14 8.5l-4 4"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "barangay-hall",
    "pascal": "BarangayHall",
    "label": "Barangay Hall",
    "motionDesc": "Flag on the rooftop flutters with spring oscillation while the hall stands proud",
    "sound": {
      "family": "filipino",
      "pitch": 494,
      "panStart": -0.1,
      "panEnd": 0.25,
      "duration": 0.22,
      "interval": 1.25
    },
    "motions": [
      {
        "part": "flag",
        "kind": "pendulum",
        "amount": 18,
        "origin": "left center",
        "duration": 520,
        "spring": {
          "stiffness": 300,
          "damping": 10
        }
      },
      {
        "part": "hall",
        "kind": "translateY",
        "amount": -0.8,
        "duration": 380
      }
    ],
    "parts": [
      {
        "part": "flag",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3v3"
            }
          ],
          [
            "path",
            {
              "d": "M12 3h3.25l-.75 1.25.75 1.25H12"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 3v3"
            }
          ],
          [
            "path",
            {
              "d": "M12 3h3.25l-.75 1.25.75 1.25H12",
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "hall",
        "stroke": [
          [
            "path",
            {
              "d": "M4 10l8-4 8 4H4z"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 10v8"
            }
          ],
          [
            "path",
            {
              "d": "M12 10v8"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 10v8"
            }
          ],
          [
            "path",
            {
              "d": "M4 18h16"
            }
          ],
          [
            "path",
            {
              "d": "M3 20.5h18"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M4 10l8-4 8 4H4z",
              "fill": "currentColor"
            }
          ],
          [
            "rect",
            {
              "x": 5.5,
              "y": 10,
              "width": 13,
              "height": 8,
              "fill": "currentColor",
              "fillOpacity": "0.18",
              "stroke": "none"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 10v8"
            }
          ],
          [
            "path",
            {
              "d": "M12 10v8"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 10v8"
            }
          ],
          [
            "path",
            {
              "d": "M4 18h16"
            }
          ],
          [
            "path",
            {
              "d": "M3 20.5h18"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "salakot",
    "pascal": "Salakot",
    "label": "Salakot",
    "motionDesc": "Woven conical hat tips jauntily side to side as the chin cord sways",
    "sound": {
      "family": "filipino",
      "pitch": 466,
      "panStart": -0.25,
      "panEnd": 0.25,
      "duration": 0.22,
      "interval": 1.12
    },
    "motions": [
      {
        "part": "hat",
        "kind": "pendulum",
        "amount": -14,
        "origin": "center bottom",
        "duration": 520,
        "spring": {
          "stiffness": 260,
          "damping": 11
        }
      },
      {
        "part": "cord",
        "kind": "pendulum",
        "amount": 18,
        "origin": "center top",
        "delay": 50,
        "duration": 520
      }
    ],
    "parts": [
      {
        "part": "hat",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4.25V6"
            }
          ],
          [
            "path",
            {
              "d": "M3 15.25L12 6l9 9.25"
            }
          ],
          [
            "path",
            {
              "d": "M3 15.25c2.75 2 6 3 9 3s6.25-1 9-3"
            }
          ],
          [
            "path",
            {
              "d": "M12 6l-3.5 11.25"
            }
          ],
          [
            "path",
            {
              "d": "M12 6l3.5 11.25"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 4.25V6"
            }
          ],
          [
            "path",
            {
              "d": "M3 15.25L12 6l9 9.25c-2.75 2-6 3-9 3s-6.25-1-9-3z",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M12 6l-3.5 11.25"
            }
          ],
          [
            "path",
            {
              "d": "M12 6l3.5 11.25"
            }
          ]
        ]
      },
      {
        "part": "cord",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 18.25c.75 1.4 1.6 2 2.5 2s1.75-.6 2.5-2"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M9.5 18.25c.75 1.4 1.6 2 2.5 2s1.75-.6 2.5-2"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "niyog",
    "pascal": "Niyog",
    "label": "Niyog",
    "motionDesc": "Palm fronds sway in a warm tropical breeze while coconuts bob lightly",
    "sound": {
      "family": "filipino",
      "pitch": 350,
      "panStart": -0.3,
      "panEnd": 0.3,
      "duration": 0.25,
      "interval": 1.25
    },
    "motions": [
      {
        "part": "fronds",
        "kind": "pendulum",
        "amount": 14,
        "origin": "center bottom",
        "duration": 580,
        "spring": {
          "stiffness": 200,
          "damping": 9
        }
      },
      {
        "part": "coconuts",
        "kind": "translateY",
        "amount": 1.1,
        "delay": 70,
        "duration": 420
      }
    ],
    "parts": [
      {
        "part": "trunk",
        "stroke": [
          [
            "path",
            {
              "d": "M11.5 20.5c-.5-4 0-8 1.5-11.5"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 20.5h8.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M11.5 20.5c-.5-4 0-8 1.5-11.5"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 20.5h8.5"
            }
          ]
        ]
      },
      {
        "part": "fronds",
        "stroke": [
          [
            "path",
            {
              "d": "M13 9c-2-3-5.75-3.5-8.75-1.5"
            }
          ],
          [
            "path",
            {
              "d": "M13 9c-3-.5-5.75 1-7.25 4"
            }
          ],
          [
            "path",
            {
              "d": "M13 9c2-3 5.25-3.5 7.25-1"
            }
          ],
          [
            "path",
            {
              "d": "M13 9c2.75 0 5.25 1.5 6.25 4.25"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M13 9c-2-3-5.75-3.5-8.75-1.5"
            }
          ],
          [
            "path",
            {
              "d": "M13 9c-3-.5-5.75 1-7.25 4"
            }
          ],
          [
            "path",
            {
              "d": "M13 9c2-3 5.25-3.5 7.25-1"
            }
          ],
          [
            "path",
            {
              "d": "M13 9c2.75 0 5.25 1.5 6.25 4.25"
            }
          ]
        ]
      },
      {
        "part": "coconuts",
        "stroke": [
          [
            "circle",
            {
              "cx": 11,
              "cy": 11,
              "r": 1.15
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 11.25,
              "r": 1.15
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 11,
              "cy": 11,
              "r": 1.3,
              "fill": "currentColor"
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 11.25,
              "r": 1.3,
              "fill": "currentColor"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "ph-sun",
    "pascal": "PhSun",
    "label": "PH Sun",
    "motionDesc": "Eight Philippine sun rays rotate 45° and pulse outward while the core breathes",
    "sound": {
      "family": "filipino",
      "pitch": 523,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.26,
      "interval": 1.5
    },
    "motions": [
      {
        "part": "rays",
        "kind": "rotate",
        "amount": 45,
        "origin": "center",
        "duration": 540,
        "spring": {
          "stiffness": 260,
          "damping": 14
        }
      },
      {
        "part": "core",
        "kind": "scalePulse",
        "amount": 0.2,
        "duration": 480
      }
    ],
    "parts": [
      {
        "part": "core",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 4
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 4.25,
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "rays",
        "stroke": [
          [
            "path",
            {
              "d": "M12 2.5V5"
            }
          ],
          [
            "path",
            {
              "d": "M12 19v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M2.5 12H5"
            }
          ],
          [
            "path",
            {
              "d": "M19 12h2.5"
            }
          ],
          [
            "path",
            {
              "d": "M5.3 5.3l1.75 1.75"
            }
          ],
          [
            "path",
            {
              "d": "M16.95 16.95l1.75 1.75"
            }
          ],
          [
            "path",
            {
              "d": "M18.7 5.3l-1.75 1.75"
            }
          ],
          [
            "path",
            {
              "d": "M7.05 16.95L5.3 18.7"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 2.5V5"
            }
          ],
          [
            "path",
            {
              "d": "M12 19v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M2.5 12H5"
            }
          ],
          [
            "path",
            {
              "d": "M19 12h2.5"
            }
          ],
          [
            "path",
            {
              "d": "M5.3 5.3l1.75 1.75"
            }
          ],
          [
            "path",
            {
              "d": "M16.95 16.95l1.75 1.75"
            }
          ],
          [
            "path",
            {
              "d": "M18.7 5.3l-1.75 1.75"
            }
          ],
          [
            "path",
            {
              "d": "M7.05 16.95L5.3 18.7"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "filipino",
    "name": "e-wallet",
    "pascal": "EWallet",
    "label": "E-Wallet",
    "motionDesc": "Wallet clasp slides open and snaps shut while the peso emblem pops",
    "sound": {
      "family": "filipino",
      "pitch": 554,
      "panStart": 0.3,
      "panEnd": -0.15,
      "duration": 0.19,
      "interval": 1.25
    },
    "motions": [
      {
        "part": "clasp",
        "kind": "translateX",
        "amount": 2,
        "duration": 420,
        "spring": {
          "stiffness": 400,
          "damping": 16
        }
      },
      {
        "part": "peso",
        "kind": "scalePulse",
        "amount": 0.18,
        "delay": 60,
        "duration": 380
      }
    ],
    "parts": [
      {
        "part": "wallet",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 5,
              "width": 18,
              "height": 14,
              "rx": 2.5
            }
          ]
        ],
        "fill": [
          [
            "rect",
            {
              "x": 3,
              "y": 5,
              "width": 18,
              "height": 14,
              "rx": 2.5,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      },
      {
        "part": "clasp",
        "stroke": [
          [
            "path",
            {
              "d": "M15.5 10H21v4h-5.5a2 2 0 0 1 0-4z"
            }
          ],
          [
            "circle",
            {
              "cx": 17.75,
              "cy": 12,
              "r": 0.65,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M15.5 10H21v4h-5.5a2 2 0 0 1 0-4z",
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "peso",
        "stroke": [
          [
            "path",
            {
              "d": "M7 15.25V9.25h2.5a1.6 1.6 0 0 1 0 3.2H7"
            }
          ],
          [
            "path",
            {
              "d": "M6 10.85h4.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M7 15.25V9.25h2.5a1.6 1.6 0 0 1 0 3.2H7"
            }
          ],
          [
            "path",
            {
              "d": "M6 10.85h4.5"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "api",
    "pascal": "Api",
    "label": "API",
    "motionDesc": "Angle brackets expand outward while the connected endpoint nodes pulse",
    "sound": {
      "family": "dev-ai",
      "pitch": 520,
      "panStart": -0.3,
      "panEnd": 0.3,
      "duration": 0.16,
      "interval": 1.25
    },
    "motions": [
      {
        "part": "left",
        "kind": "translateX",
        "amount": -1.8,
        "duration": 420
      },
      {
        "part": "right",
        "kind": "translateX",
        "amount": 1.8,
        "duration": 420
      },
      {
        "part": "nodes",
        "kind": "scalePulse",
        "amount": 0.22,
        "delay": 40,
        "duration": 400
      }
    ],
    "parts": [
      {
        "part": "left",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 8L3 12l3.5 4"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6.5 8L3 12l3.5 4"
            }
          ]
        ]
      },
      {
        "part": "right",
        "stroke": [
          [
            "path",
            {
              "d": "M17.5 8L21 12l-3.5 4"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M17.5 8L21 12l-3.5 4"
            }
          ]
        ]
      },
      {
        "part": "nodes",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.25,
              "cy": 12,
              "r": 1.5
            }
          ],
          [
            "circle",
            {
              "cx": 14.75,
              "cy": 12,
              "r": 1.5
            }
          ],
          [
            "path",
            {
              "d": "M10.75 12h2.5"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 9.25,
              "cy": 12,
              "r": 1.75,
              "fill": "currentColor"
            }
          ],
          [
            "circle",
            {
              "cx": 14.75,
              "cy": 12,
              "r": 1.75,
              "fill": "currentColor"
            }
          ],
          [
            "path",
            {
              "d": "M11 12h2"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "webhook",
    "pascal": "Webhook",
    "label": "Webhook",
    "motionDesc": "Hooked loop rotates with spring overshoot as nodes pulse in sync",
    "sound": {
      "family": "dev-ai",
      "pitch": 600,
      "panStart": -0.25,
      "panEnd": 0.35,
      "duration": 0.18,
      "interval": 1.35
    },
    "motions": [
      {
        "part": "loop",
        "kind": "rotate",
        "amount": 120,
        "origin": "center",
        "duration": 520,
        "spring": {
          "stiffness": 260,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "loop",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 6,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 16.5,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 16.5,
              "r": 2
            }
          ],
          [
            "path",
            {
              "d": "M10.5 7.5L6.5 14.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.5 7.5l2.75 4.75a3.25 3.25 0 0 1-1.25 4.5"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 16.5h7"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 6,
              "r": 2.25,
              "fill": "currentColor"
            }
          ],
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 16.5,
              "r": 2.25,
              "fill": "currentColor"
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 16.5,
              "r": 2.25,
              "fill": "currentColor"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 7.5L6.5 14.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.5 7.5l2.75 4.75a3.25 3.25 0 0 1-1.25 4.5"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 16.5h7"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "agent",
    "pascal": "Agent",
    "label": "Agent",
    "motionDesc": "Antenna wiggles with spring bounce, head tilts warmly, and visor eyes blink",
    "sound": {
      "family": "dev-ai",
      "pitch": 640,
      "panStart": -0.15,
      "panEnd": 0.2,
      "duration": 0.17,
      "interval": 1.2
    },
    "motions": [
      {
        "part": "antenna",
        "kind": "pendulum",
        "amount": 22,
        "origin": "center bottom",
        "duration": 500,
        "spring": {
          "stiffness": 320,
          "damping": 10
        }
      },
      {
        "part": "head",
        "kind": "tilt",
        "amount": -6,
        "duration": 460
      },
      {
        "part": "eyes",
        "kind": "blink",
        "duration": 360,
        "delay": 60
      }
    ],
    "parts": [
      {
        "part": "antenna",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4.5V6.5"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 3.5,
              "r": 1
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 4.5V6.5"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 3.5,
              "r": 1.15,
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "head",
        "stroke": [
          [
            "rect",
            {
              "x": 4.5,
              "y": 6.5,
              "width": 15,
              "height": 12.5,
              "rx": 3.5
            }
          ],
          [
            "path",
            {
              "d": "M2.5 11.25v3"
            }
          ],
          [
            "path",
            {
              "d": "M21.5 11.25v3"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 15.5h5"
            }
          ]
        ],
        "fill": [
          [
            "rect",
            {
              "x": 4.5,
              "y": 6.5,
              "width": 15,
              "height": 12.5,
              "rx": 3.5,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M2.5 11.25v3"
            }
          ],
          [
            "path",
            {
              "d": "M21.5 11.25v3"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 15.5h5"
            }
          ]
        ]
      },
      {
        "part": "eyes",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.25,
              "cy": 12.25,
              "r": 1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 14.75,
              "cy": 12.25,
              "r": 1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 9.25,
              "cy": 12.25,
              "r": 1.2,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 14.75,
              "cy": 12.25,
              "r": 1.2,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "prompt",
    "pascal": "Prompt",
    "label": "Prompt",
    "motionDesc": "Chat bubble pops lightly while the chevron nudges and cursor blinks",
    "sound": {
      "family": "dev-ai",
      "pitch": 580,
      "panStart": -0.2,
      "panEnd": 0.25,
      "duration": 0.14,
      "interval": 1.15
    },
    "motions": [
      {
        "part": "bubble",
        "kind": "scalePulse",
        "amount": 0.08,
        "duration": 400
      },
      {
        "part": "chevron",
        "kind": "translateX",
        "amount": 1.4,
        "duration": 380,
        "delay": 40
      },
      {
        "part": "cursor",
        "kind": "blink",
        "duration": 420,
        "delay": 60
      }
    ],
    "parts": [
      {
        "part": "bubble",
        "stroke": [
          [
            "path",
            {
              "d": "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9.25L5 20v-3.1A2.5 2.5 0 0 1 4 14.5v-8z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9.25L5 20v-3.1A2.5 2.5 0 0 1 4 14.5v-8z",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      },
      {
        "part": "chevron",
        "stroke": [
          [
            "path",
            {
              "d": "M8 8.5l2.5 2.25L8 13"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M8 8.5l2.5 2.25L8 13"
            }
          ]
        ]
      },
      {
        "part": "cursor",
        "stroke": [
          [
            "path",
            {
              "d": "M12.5 13H16"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12.5 13H16"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "deploy",
    "pascal": "Deploy",
    "label": "Deploy",
    "motionDesc": "Rocket launches diagonally up-right, exhaust flame flares, and springs back",
    "sound": {
      "family": "dev-ai",
      "pitch": 380,
      "panStart": -0.35,
      "panEnd": 0.4,
      "duration": 0.24,
      "interval": 1.85
    },
    "motions": [
      {
        "part": "rocket",
        "kind": "launch",
        "amount": 2.8,
        "amountY": -2.8,
        "duration": 540,
        "spring": {
          "stiffness": 260,
          "damping": 13
        }
      },
      {
        "part": "flame",
        "kind": "scalePulse",
        "amount": 0.45,
        "origin": "top right",
        "duration": 420
      }
    ],
    "parts": [
      {
        "part": "rocket",
        "stroke": [
          [
            "path",
            {
              "d": "M13.75 14.25L9.75 10.25c1.5-3.5 5-6 9.5-6.5-.5 4.5-3 8-5.5 10.5z"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 10.25L6.25 10.75 4.75 13.25l3.25.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.75 14.25l-.5 3.5-2.5 1.5-.5-3.25"
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 9.5,
              "r": 1.15
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M13.75 14.25L9.75 10.25c1.5-3.5 5-6 9.5-6.5-.5 4.5-3 8-5.5 10.5z",
              "fill": "currentColor",
              "fillOpacity": "0.24"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 10.25L6.25 10.75 4.75 13.25l3.25.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.75 14.25l-.5 3.5-2.5 1.5-.5-3.25"
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 9.5,
              "r": 1.25,
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "flame",
        "stroke": [
          [
            "path",
            {
              "d": "M5 19c0-1.8 1.2-3 3-3-.2 1.8-1.2 3-3 3z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M5 19c0-1.8 1.2-3 3-3-.2 1.8-1.2 3-3 3z",
              "fill": "currentColor"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "database",
    "pascal": "Database",
    "label": "Database",
    "motionDesc": "Cylinder tiers compress and rebound sequentially like a live write/read pulse",
    "sound": {
      "family": "dev-ai",
      "pitch": 440,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.16,
      "interval": 1.18
    },
    "motions": [
      {
        "part": "top",
        "kind": "translateY",
        "amount": -1.6,
        "duration": 420
      },
      {
        "part": "mid",
        "kind": "translateY",
        "amount": -0.9,
        "delay": 55,
        "duration": 400
      },
      {
        "part": "walls",
        "kind": "scalePulse",
        "amount": 0.06,
        "delay": 90,
        "duration": 380
      }
    ],
    "parts": [
      {
        "part": "top",
        "stroke": [
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 6,
              "rx": 7.5,
              "ry": 2.75
            }
          ]
        ],
        "fill": [
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 6,
              "rx": 7.5,
              "ry": 2.75,
              "fill": "currentColor",
              "fillOpacity": "0.24"
            }
          ]
        ]
      },
      {
        "part": "walls",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 6v12c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75V6"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M4.5 6v12c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75V6",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      },
      {
        "part": "mid",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 12c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M4.5 12c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "git-branch",
    "pascal": "GitBranch",
    "label": "Git Branch",
    "motionDesc": "Branch path draws itself dynamically while the branch commit node pops",
    "sound": {
      "family": "dev-ai",
      "pitch": 490,
      "panStart": -0.25,
      "panEnd": 0.3,
      "duration": 0.19,
      "interval": 1.33
    },
    "motions": [
      {
        "part": "curve",
        "kind": "draw",
        "duration": 420
      },
      {
        "part": "branch-node",
        "kind": "scalePulse",
        "amount": 0.32,
        "delay": 140,
        "duration": 360
      }
    ],
    "parts": [
      {
        "part": "main",
        "stroke": [
          [
            "circle",
            {
              "cx": 7,
              "cy": 6,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 7,
              "cy": 18,
              "r": 2
            }
          ],
          [
            "path",
            {
              "d": "M7 8v8"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 7,
              "cy": 6,
              "r": 2.25,
              "fill": "currentColor"
            }
          ],
          [
            "circle",
            {
              "cx": 7,
              "cy": 18,
              "r": 2.25,
              "fill": "currentColor"
            }
          ],
          [
            "path",
            {
              "d": "M7 8v8"
            }
          ]
        ]
      },
      {
        "part": "curve",
        "stroke": [
          [
            "path",
            {
              "d": "M17 10a6 6 0 0 1-6 6H9"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M17 10a6 6 0 0 1-6 6H9"
            }
          ]
        ]
      },
      {
        "part": "branch-node",
        "stroke": [
          [
            "circle",
            {
              "cx": 17,
              "cy": 8,
              "r": 2
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 17,
              "cy": 8,
              "r": 2.25,
              "fill": "currentColor"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "pull-request",
    "pascal": "PullRequest",
    "label": "Pull Request",
    "motionDesc": "PR merge arrow glides left toward main with crisp spring overshoot",
    "sound": {
      "family": "dev-ai",
      "pitch": 540,
      "panStart": 0.35,
      "panEnd": -0.25,
      "duration": 0.18,
      "interval": 1.25
    },
    "motions": [
      {
        "part": "arrow",
        "kind": "translateX",
        "amount": -2.2,
        "duration": 440,
        "spring": {
          "stiffness": 360,
          "damping": 14
        }
      },
      {
        "part": "left",
        "kind": "scalePulse",
        "amount": 0.1,
        "delay": 90,
        "duration": 360
      }
    ],
    "parts": [
      {
        "part": "left",
        "stroke": [
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 6,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 18,
              "r": 2
            }
          ],
          [
            "path",
            {
              "d": "M6.5 8v8"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 6,
              "r": 2.25,
              "fill": "currentColor"
            }
          ],
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 18,
              "r": 2.25,
              "fill": "currentColor"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 8v8"
            }
          ]
        ]
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 18,
              "r": 2
            }
          ],
          [
            "path",
            {
              "d": "M17.5 16v-5a3 3 0 0 0-3-3h-2.75"
            }
          ],
          [
            "path",
            {
              "d": "M14 5.75L11.5 8l2.5 2.25"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 18,
              "r": 2.25,
              "fill": "currentColor"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 16v-5a3 3 0 0 0-3-3h-2.75"
            }
          ],
          [
            "path",
            {
              "d": "M14 5.75L11.5 8l2.5 2.25"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "terminal",
    "pascal": "Terminal",
    "label": "Terminal",
    "motionDesc": "Prompt chevron nudges right as the underscore cursor blinks twice",
    "sound": {
      "family": "dev-ai",
      "pitch": 720,
      "panStart": -0.15,
      "panEnd": 0.2,
      "duration": 0.11,
      "interval": 1.08
    },
    "motions": [
      {
        "part": "chevron",
        "kind": "translateX",
        "amount": 1.6,
        "duration": 360
      },
      {
        "part": "cursor",
        "kind": "blink",
        "duration": 440,
        "delay": 40
      }
    ],
    "parts": [
      {
        "part": "frame",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 4.5,
              "width": 18,
              "height": 15,
              "rx": 2.5
            }
          ]
        ],
        "fill": [
          [
            "rect",
            {
              "x": 3,
              "y": 4.5,
              "width": 18,
              "height": 15,
              "rx": 2.5,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      },
      {
        "part": "chevron",
        "stroke": [
          [
            "path",
            {
              "d": "M7 9.5l3 2.5-3 2.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M7 9.5l3 2.5-3 2.5"
            }
          ]
        ]
      },
      {
        "part": "cursor",
        "stroke": [
          [
            "path",
            {
              "d": "M12.5 14.5H17"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12.5 14.5H17"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "bug",
    "pascal": "Bug",
    "label": "Bug",
    "motionDesc": "Left and right legs scuttle in alternating spring rhythm while antennae wiggle",
    "sound": {
      "family": "dev-ai",
      "pitch": 480,
      "panStart": -0.3,
      "panEnd": 0.3,
      "duration": 0.16,
      "interval": 1.15
    },
    "motions": [
      {
        "part": "legs-l",
        "kind": "pendulum",
        "amount": -16,
        "origin": "right center",
        "duration": 460,
        "spring": {
          "stiffness": 420,
          "damping": 12
        }
      },
      {
        "part": "legs-r",
        "kind": "pendulum",
        "amount": 16,
        "origin": "left center",
        "delay": 45,
        "duration": 460,
        "spring": {
          "stiffness": 420,
          "damping": 12
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.1,
        "duration": 400
      }
    ],
    "parts": [
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M9 7.5a3 3 0 0 1 6 0"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 5L8 3.5"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 5L16 3.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M9 7.5a3 3 0 0 1 6 0",
              "fill": "currentColor"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 5L8 3.5"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 5L16 3.5"
            }
          ]
        ]
      },
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 7.5,
              "y": 7.5,
              "width": 9,
              "height": 11.5,
              "rx": 4.5
            }
          ],
          [
            "path",
            {
              "d": "M12 10.5v8.5"
            }
          ]
        ],
        "fill": [
          [
            "rect",
            {
              "x": 7.5,
              "y": 7.5,
              "width": 9,
              "height": 11.5,
              "rx": 4.5,
              "fill": "currentColor",
              "fillOpacity": "0.24"
            }
          ],
          [
            "path",
            {
              "d": "M12 10.5v8.5"
            }
          ]
        ]
      },
      {
        "part": "legs-l",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 10.5H4"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 13.5H3.5"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 16.5L4.5 18"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M7.5 10.5H4"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 13.5H3.5"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 16.5L4.5 18"
            }
          ]
        ]
      },
      {
        "part": "legs-r",
        "stroke": [
          [
            "path",
            {
              "d": "M16.5 10.5H20"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 13.5H20.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 16.5L19.5 18"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M16.5 10.5H20"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 13.5H20.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 16.5L19.5 18"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "llm-sparkles",
    "pascal": "LlmSparkles",
    "label": "LLM Sparkles",
    "motionDesc": "Main star rotates and scales while the two companion sparkles twinkle in sequence",
    "sound": {
      "family": "dev-ai",
      "pitch": 760,
      "panStart": -0.2,
      "panEnd": 0.35,
      "duration": 0.22,
      "interval": 1.4
    },
    "motions": [
      {
        "part": "main",
        "kind": "scalePulse",
        "amount": 0.22,
        "duration": 440
      },
      {
        "part": "s1",
        "kind": "scalePulse",
        "amount": 0.42,
        "delay": 90,
        "duration": 360
      },
      {
        "part": "s2",
        "kind": "scalePulse",
        "amount": 0.42,
        "delay": 170,
        "duration": 360
      }
    ],
    "parts": [
      {
        "part": "main",
        "stroke": [
          [
            "path",
            {
              "d": "M10.5 3.5L12.25 8.75 17.5 10.5 12.25 12.25 10.5 17.5 8.75 12.25 3.5 10.5 8.75 8.75z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M10.5 3.5L12.25 8.75 17.5 10.5 12.25 12.25 10.5 17.5 8.75 12.25 3.5 10.5 8.75 8.75z",
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "s1",
        "stroke": [
          [
            "path",
            {
              "d": "M18.25 3.75l.65 1.6 1.6.65-1.6.65-.65 1.6-.65-1.6-1.6-.65 1.6-.65z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M18.25 3.75l.65 1.6 1.6.65-1.6.65-.65 1.6-.65-1.6-1.6-.65 1.6-.65z",
              "fill": "currentColor"
            }
          ]
        ]
      },
      {
        "part": "s2",
        "stroke": [
          [
            "path",
            {
              "d": "M17.5 15.75l.55 1.2 1.2.55-1.2.55-.55 1.2-.55-1.2-1.2-.55 1.2-.55z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M17.5 15.75l.55 1.2 1.2.55-1.2.55-.55 1.2-.55-1.2-1.2-.55 1.2-.55z",
              "fill": "currentColor"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "token",
    "pascal": "Token",
    "label": "Token",
    "motionDesc": "Hexagonal shell turns 60° with spring overshoot while the inner T core pops",
    "sound": {
      "family": "dev-ai",
      "pitch": 660,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.16,
      "interval": 1.25
    },
    "motions": [
      {
        "part": "hex",
        "kind": "rotate",
        "amount": 60,
        "origin": "center",
        "duration": 480,
        "spring": {
          "stiffness": 300,
          "damping": 15
        }
      },
      {
        "part": "core",
        "kind": "scalePulse",
        "amount": 0.2,
        "delay": 50,
        "duration": 380
      }
    ],
    "parts": [
      {
        "part": "hex",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3l7.5 4.33v9.34L12 21l-7.5-4.33V7.33L12 3z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 3l7.5 4.33v9.34L12 21l-7.5-4.33V7.33L12 3z",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      },
      {
        "part": "core",
        "stroke": [
          [
            "path",
            {
              "d": "M9 9.5h6"
            }
          ],
          [
            "path",
            {
              "d": "M12 9.5v6"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M9 9.5h6"
            }
          ],
          [
            "path",
            {
              "d": "M12 9.5v6"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "edge-function",
    "pascal": "EdgeFunction",
    "label": "Edge Function",
    "motionDesc": "Edge lightning bolt strikes downward with snappy flash while the globe pulses",
    "sound": {
      "family": "dev-ai",
      "pitch": 820,
      "panStart": 0.25,
      "panEnd": -0.1,
      "duration": 0.14,
      "interval": 0.68
    },
    "motions": [
      {
        "part": "bolt",
        "kind": "launch",
        "amount": -0.9,
        "amountY": 1.8,
        "duration": 380,
        "spring": {
          "stiffness": 460,
          "damping": 15
        }
      },
      {
        "part": "globe",
        "kind": "scalePulse",
        "amount": 0.08,
        "delay": 50,
        "duration": 400
      }
    ],
    "parts": [
      {
        "part": "globe",
        "stroke": [
          [
            "path",
            {
              "d": "M12 20.5a8.5 8.5 0 1 1 6.5-14"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12h6.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 3.5c-2.5 2.5-3.5 5.5-3.5 8.5s1 6 3.5 8.5"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.5,
              "fill": "currentColor",
              "fillOpacity": "0.18",
              "stroke": "none"
            }
          ],
          [
            "path",
            {
              "d": "M12 20.5a8.5 8.5 0 1 1 6.5-14"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12h6.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 3.5c-2.5 2.5-3.5 5.5-3.5 8.5s1 6 3.5 8.5"
            }
          ]
        ]
      },
      {
        "part": "bolt",
        "stroke": [
          [
            "path",
            {
              "d": "M16.5 9.5L13 14.5h3.5L15 20l4.5-6.5H16l.5-4z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M16.5 9.5L13 14.5h3.5L15 20l4.5-6.5H16l.5-4z",
              "fill": "currentColor"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "vector-db",
    "pascal": "VectorDb",
    "label": "Vector DB",
    "motionDesc": "Isometric cube tilts slightly while the center vector node pings outward",
    "sound": {
      "family": "dev-ai",
      "pitch": 510,
      "panStart": -0.2,
      "panEnd": 0.2,
      "duration": 0.19,
      "interval": 1.33
    },
    "motions": [
      {
        "part": "cube",
        "kind": "tilt",
        "amount": 10,
        "duration": 480
      },
      {
        "part": "node",
        "kind": "scalePulse",
        "amount": 0.5,
        "delay": 60,
        "duration": 400
      }
    ],
    "parts": [
      {
        "part": "cube",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5l7.5 4.25v8.5L12 20.5 4.5 16.25v-8.5L12 3.5z"
            }
          ],
          [
            "path",
            {
              "d": "M12 12V3.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 12l7.5 4.25"
            }
          ],
          [
            "path",
            {
              "d": "M12 12l-7.5 4.25"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 3.5l7.5 4.25v8.5L12 20.5 4.5 16.25v-8.5L12 3.5z",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M12 12V3.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 12l7.5 4.25"
            }
          ],
          [
            "path",
            {
              "d": "M12 12l-7.5 4.25"
            }
          ]
        ]
      },
      {
        "part": "node",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 1.5,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "home",
    "pascal": "Home",
    "label": "Home",
    "motionDesc": "House lifts gently with spring settle while the signature dot pings warmly",
    "sound": {
      "family": "ui",
      "pitch": 560,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.11,
      "interval": 0.72
    },
    "motions": [
      {
        "part": "house",
        "kind": "translateY",
        "amount": -1.6,
        "duration": 420
      },
      {
        "part": "dot",
        "kind": "scalePulse",
        "amount": 0.5,
        "delay": 60,
        "duration": 360
      }
    ],
    "parts": [
      {
        "part": "house",
        "stroke": [
          [
            "path",
            {
              "d": "M4 10.5L10.75 4.8a2 2 0 0 1 2.5 0L20 10.5v7A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-7z"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 20v-4.5a2.5 2.5 0 0 1 5 0V20"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M4 10.5L10.75 4.8a2 2 0 0 1 2.5 0L20 10.5v7A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-7z",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 20v-4.5a2.5 2.5 0 0 1 5 0V20"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 9.5,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 9.5,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "search",
    "pascal": "Search",
    "label": "Search",
    "motionDesc": "Magnifying glass scans with a playful spring sweep and settles back",
    "sound": {
      "family": "ui",
      "pitch": 640,
      "panStart": -0.3,
      "panEnd": 0.3,
      "duration": 0.12,
      "interval": 0.78
    },
    "motions": [
      {
        "part": "lens",
        "kind": "tilt",
        "amount": -16,
        "origin": "bottom right",
        "duration": 480,
        "spring": {
          "stiffness": 280,
          "damping": 12
        }
      },
      {
        "part": "dot",
        "kind": "scalePulse",
        "amount": 0.45,
        "delay": 80,
        "duration": 340
      }
    ],
    "parts": [
      {
        "part": "lens",
        "stroke": [
          [
            "circle",
            {
              "cx": 10.75,
              "cy": 10.75,
              "r": 6.75
            }
          ],
          [
            "path",
            {
              "d": "M16 16l4.25 4.25"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 10.75,
              "cy": 10.75,
              "r": 6.75,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M16 16l4.25 4.25"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 8.5,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 8.5,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "settings",
    "pascal": "Settings",
    "label": "Settings",
    "motionDesc": "Gear rotates 90° with crisp mechanical spring overshoot",
    "sound": {
      "family": "ui",
      "pitch": 500,
      "panStart": -0.15,
      "panEnd": 0.15,
      "duration": 0.13,
      "interval": 0.85
    },
    "motions": [
      {
        "part": "gear",
        "kind": "rotate",
        "amount": 90,
        "origin": "center",
        "duration": 500,
        "spring": {
          "stiffness": 280,
          "damping": 14
        }
      }
    ],
    "parts": [
      {
        "part": "gear",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 5.25
            }
          ],
          [
            "path",
            {
              "d": "M12 3.5V5.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 18.5v2"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12H5.5"
            }
          ],
          [
            "path",
            {
              "d": "M18.5 12h2"
            }
          ],
          [
            "path",
            {
              "d": "M6 6l1.5 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 16.5L18 18"
            }
          ],
          [
            "path",
            {
              "d": "M18 6l-1.5 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 16.5L6 18"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 1.25,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 5.25,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M12 3.5V5.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 18.5v2"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12H5.5"
            }
          ],
          [
            "path",
            {
              "d": "M18.5 12h2"
            }
          ],
          [
            "path",
            {
              "d": "M6 6l1.5 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 16.5L18 18"
            }
          ],
          [
            "path",
            {
              "d": "M18 6l-1.5 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 16.5L6 18"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 1.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "user",
    "pascal": "User",
    "label": "User",
    "motionDesc": "Head nods gently while shoulders lift and the signature dot pings",
    "sound": {
      "family": "ui",
      "pitch": 580,
      "panStart": 0,
      "panEnd": 0.15,
      "duration": 0.11,
      "interval": 0.7
    },
    "motions": [
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 400
      },
      {
        "part": "shoulders",
        "kind": "translateY",
        "amount": -0.7,
        "delay": 45,
        "duration": 380
      },
      {
        "part": "dot",
        "kind": "scalePulse",
        "amount": 0.5,
        "delay": 80,
        "duration": 340
      }
    ],
    "parts": [
      {
        "part": "head",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 8,
              "r": 3.75
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 8,
              "r": 3.75,
              "fill": "currentColor",
              "fillOpacity": "0.24"
            }
          ]
        ]
      },
      {
        "part": "shoulders",
        "stroke": [
          [
            "path",
            {
              "d": "M5 19.5c.8-3.25 3.6-5 7-5s6.2 1.75 7 5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M5 19.5c.8-3.25 3.6-5 7-5s6.2 1.75 7 5",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 18.25,
              "cy": 6.25,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 18.25,
              "cy": 6.25,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "bell",
    "pascal": "Bell",
    "label": "Bell",
    "motionDesc": "Bell rings with a damped pendulum swing while the clapper lags naturally",
    "sound": {
      "family": "ui",
      "pitch": 880,
      "panStart": -0.35,
      "panEnd": 0.35,
      "duration": 0.18,
      "interval": 1.02
    },
    "motions": [
      {
        "part": "body",
        "kind": "pendulum",
        "amount": 20,
        "origin": "center top",
        "duration": 580,
        "spring": {
          "stiffness": 300,
          "damping": 9
        }
      },
      {
        "part": "clapper",
        "kind": "translateX",
        "amount": 2.2,
        "delay": 35,
        "duration": 520,
        "spring": {
          "stiffness": 280,
          "damping": 10
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 10a5.5 5.5 0 0 1 11 0c0 3.5 1.5 5 2 5.75H4.5c.5-.75 2-2.25 2-5.75z"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 12.5,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6.5 10a5.5 5.5 0 0 1 11 0c0 3.5 1.5 5 2 5.75H4.5c.5-.75 2-2.25 2-5.75z",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 12.5,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      },
      {
        "part": "clapper",
        "stroke": [
          [
            "path",
            {
              "d": "M9.75 18.75a2.5 2.5 0 0 0 4.5 0"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M9.75 18.75a2.5 2.5 0 0 0 4.5 0"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "heart",
    "pascal": "Heart",
    "label": "Heart",
    "motionDesc": "Double lub-dub heartbeat pulse with a gentle highlight ping",
    "sound": {
      "family": "ui",
      "pitch": 480,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.14,
      "interval": 0.65
    },
    "motions": [
      {
        "part": "heart",
        "kind": "heartbeat",
        "origin": "center",
        "duration": 560
      }
    ],
    "parts": [
      {
        "part": "heart",
        "stroke": [
          [
            "path",
            {
              "d": "M12 19.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 6.4 4.5 4.5 0 0 1 19.5 9.5c0 5.4-7.5 10-7.5 10z"
            }
          ],
          [
            "circle",
            {
              "cx": 8.75,
              "cy": 9.25,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 19.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 6.4 4.5 4.5 0 0 1 19.5 9.5c0 5.4-7.5 10-7.5 10z",
              "fill": "currentColor",
              "fillOpacity": "0.24"
            }
          ],
          [
            "circle",
            {
              "cx": 8.75,
              "cy": 9.25,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "bookmark",
    "pascal": "Bookmark",
    "label": "Bookmark",
    "motionDesc": "Ribbon drops down briefly and snaps back up like clipping a page",
    "sound": {
      "family": "ui",
      "pitch": 600,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.1,
      "interval": 0.65
    },
    "motions": [
      {
        "part": "ribbon",
        "kind": "translateY",
        "amount": 2,
        "duration": 420,
        "spring": {
          "stiffness": 380,
          "damping": 14
        }
      },
      {
        "part": "dot",
        "kind": "scalePulse",
        "amount": 0.45,
        "delay": 70,
        "duration": 340
      }
    ],
    "parts": [
      {
        "part": "ribbon",
        "stroke": [
          [
            "path",
            {
              "d": "M6 5.5A2.5 2.5 0 0 1 8.5 3h7A2.5 2.5 0 0 1 18 5.5V20l-6-3.75L6 20V5.5z"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6 5.5A2.5 2.5 0 0 1 8.5 3h7A2.5 2.5 0 0 1 18 5.5V20l-6-3.75L6 20V5.5z",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 8.5,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 8.5,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "share",
    "pascal": "Share",
    "label": "Share",
    "motionDesc": "Upward share arrow launches cleanly out of the tray and springs back",
    "sound": {
      "family": "ui",
      "pitch": 520,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.13,
      "interval": 1.45
    },
    "motions": [
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -2.6,
        "duration": 460,
        "spring": {
          "stiffness": 340,
          "damping": 13
        }
      },
      {
        "part": "tray",
        "kind": "translateY",
        "amount": 0.6,
        "delay": 40,
        "duration": 360
      }
    ],
    "parts": [
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M12 14.5V4"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 7.5L12 4l3.5 3.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 14.5V4"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 7.5L12 4l3.5 3.5"
            }
          ]
        ]
      },
      {
        "part": "tray",
        "stroke": [
          [
            "path",
            {
              "d": "M5 13v4.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V13"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 17.25,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M5 13v4.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V13",
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 17.25,
              "r": 1.1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "plus",
    "pascal": "Plus",
    "label": "Plus",
    "motionDesc": "Cross rotates 90° with snappy spring overshoot while the corner dot pops",
    "sound": {
      "family": "ui",
      "pitch": 680,
      "panStart": 0,
      "panEnd": 0.15,
      "duration": 0.09,
      "interval": 1.2
    },
    "motions": [
      {
        "part": "cross",
        "kind": "rotate",
        "amount": 90,
        "origin": "center",
        "duration": 420,
        "spring": {
          "stiffness": 380,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "scalePulse",
        "amount": 0.5,
        "delay": 60,
        "duration": 320
      }
    ],
    "parts": [
      {
        "part": "bg",
        "stroke": [],
        "fill": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 3.5,
              "width": 17,
              "height": 17,
              "rx": 4.5,
              "fill": "currentColor",
              "fillOpacity": "0.18",
              "stroke": "none"
            }
          ]
        ]
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M12 5v14"
            }
          ],
          [
            "path",
            {
              "d": "M5 12h14"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M12 7.5v9"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 12h9"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 6.5,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 7.5,
              "r": 1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "close",
    "pascal": "Close",
    "label": "Close",
    "motionDesc": "Diagonal X snaps with a quick 90° pinch twist and spring settle",
    "sound": {
      "family": "ui",
      "pitch": 540,
      "panStart": 0.15,
      "panEnd": -0.15,
      "duration": 0.09,
      "interval": 0.65
    },
    "motions": [
      {
        "part": "x",
        "kind": "rotate",
        "amount": 90,
        "origin": "center",
        "duration": 380,
        "spring": {
          "stiffness": 420,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "scalePulse",
        "amount": 0.45,
        "delay": 50,
        "duration": 300
      }
    ],
    "parts": [
      {
        "part": "bg",
        "stroke": [],
        "fill": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 3.5,
              "width": 17,
              "height": 17,
              "rx": 4.5,
              "fill": "currentColor",
              "fillOpacity": "0.18",
              "stroke": "none"
            }
          ]
        ]
      },
      {
        "part": "x",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 6.5l11 11"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 6.5l-11 11"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M8.5 8.5l7 7"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 8.5l-7 7"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 5.5,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 6.25,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "check",
    "pascal": "Check",
    "label": "Check",
    "motionDesc": "Checkmark stroke draws itself smoothly with a celebratory dot pop",
    "sound": {
      "family": "ui",
      "pitch": 620,
      "panStart": -0.2,
      "panEnd": 0.25,
      "duration": 0.13,
      "interval": 1.35
    },
    "motions": [
      {
        "part": "tick",
        "kind": "draw",
        "duration": 380
      },
      {
        "part": "dot",
        "kind": "scalePulse",
        "amount": 0.55,
        "delay": 160,
        "duration": 320
      }
    ],
    "parts": [
      {
        "part": "bg",
        "stroke": [],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.5,
              "fill": "currentColor",
              "fillOpacity": "0.18",
              "stroke": "none"
            }
          ]
        ]
      },
      {
        "part": "tick",
        "stroke": [
          [
            "path",
            {
              "d": "M5 12.5l4.75 4.75L19 7.25"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M7.5 12.25l3 3 6-6.5"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 18.25,
              "cy": 16.5,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 16,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "arrow-right",
    "pascal": "ArrowRight",
    "label": "Arrow Right",
    "motionDesc": "Arrow shaft and tip nudge right with spring overshoot while the trailing dot follows",
    "sound": {
      "family": "ui",
      "pitch": 600,
      "panStart": -0.35,
      "panEnd": 0.35,
      "duration": 0.11,
      "interval": 1.2
    },
    "motions": [
      {
        "part": "arrow",
        "kind": "translateX",
        "amount": 2.6,
        "duration": 420,
        "spring": {
          "stiffness": 360,
          "damping": 14
        }
      },
      {
        "part": "dot",
        "kind": "translateX",
        "amount": 1.8,
        "delay": 50,
        "duration": 400
      }
    ],
    "parts": [
      {
        "part": "bg",
        "stroke": [],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.5,
              "fill": "currentColor",
              "fillOpacity": "0.18",
              "stroke": "none"
            }
          ]
        ]
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M7 12h12"
            }
          ],
          [
            "path",
            {
              "d": "M14 7l5 5-5 5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M8.5 12h8"
            }
          ],
          [
            "path",
            {
              "d": "M13 8.5L16.5 12 13 15.5"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 4.25,
              "cy": 12,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 6.25,
              "cy": 12,
              "r": 0.95,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "menu",
    "pascal": "Menu",
    "label": "Menu",
    "motionDesc": "Three menu lines slide in a staggered spring wave while the middle dot pops",
    "sound": {
      "family": "ui",
      "pitch": 580,
      "panStart": -0.25,
      "panEnd": 0.25,
      "duration": 0.12,
      "interval": 1.12
    },
    "motions": [
      {
        "part": "top",
        "kind": "translateX",
        "amount": 1.6,
        "duration": 380
      },
      {
        "part": "mid",
        "kind": "translateX",
        "amount": 2.2,
        "delay": 50,
        "duration": 380
      },
      {
        "part": "bot",
        "kind": "translateX",
        "amount": 1.6,
        "delay": 100,
        "duration": 380
      }
    ],
    "parts": [
      {
        "part": "bg",
        "stroke": [],
        "fill": [
          [
            "rect",
            {
              "x": 3,
              "y": 4,
              "width": 18,
              "height": 16,
              "rx": 4,
              "fill": "currentColor",
              "fillOpacity": "0.18",
              "stroke": "none"
            }
          ]
        ]
      },
      {
        "part": "top",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 7h15"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6.5 8.5h11"
            }
          ]
        ]
      },
      {
        "part": "mid",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 12h11.5"
            }
          ],
          [
            "circle",
            {
              "cx": 19,
              "cy": 12,
              "r": 1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6.5 12h8"
            }
          ],
          [
            "circle",
            {
              "cx": 17.25,
              "cy": 12,
              "r": 1,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      },
      {
        "part": "bot",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 17h15"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M6.5 15.5h11"
            }
          ]
        ]
      }
    ]
  },
  {
    "category": "ui",
    "name": "calendar",
    "pascal": "Calendar",
    "label": "Calendar",
    "motionDesc": "Top binding pins bounce and today's signature date dot pings",
    "sound": {
      "family": "ui",
      "pitch": 640,
      "panStart": 0,
      "panEnd": 0,
      "duration": 0.11,
      "interval": 0.75
    },
    "motions": [
      {
        "part": "pins",
        "kind": "translateY",
        "amount": -1.6,
        "duration": 400
      },
      {
        "part": "dot",
        "kind": "scalePulse",
        "amount": 0.55,
        "delay": 70,
        "duration": 360
      }
    ],
    "parts": [
      {
        "part": "frame",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 5,
              "width": 17,
              "height": 15.5,
              "rx": 2.75
            }
          ],
          [
            "path",
            {
              "d": "M3.5 10h17"
            }
          ]
        ],
        "fill": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 5,
              "width": 17,
              "height": 15.5,
              "rx": 2.75,
              "fill": "currentColor",
              "fillOpacity": "0.18"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 7.75A2.75 2.75 0 0 1 6.25 5h11.5a2.75 2.75 0 0 1 2.75 2.75V10h-17V7.75z",
              "fill": "currentColor",
              "fillOpacity": "0.24",
              "stroke": "none"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 10h17"
            }
          ]
        ]
      },
      {
        "part": "pins",
        "stroke": [
          [
            "path",
            {
              "d": "M8 3v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M16 3v3.5"
            }
          ]
        ],
        "fill": [
          [
            "path",
            {
              "d": "M8 3v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M16 3v3.5"
            }
          ]
        ]
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 15,
              "r": 1.2,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 15,
              "r": 1.35,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ]
      }
    ]
  }
] as unknown as IconDefinition[];

export const ICON_BY_NAME: Record<string, IconDefinition> = Object.fromEntries(
  ICON_DEFINITIONS.map((d) => [d.name, d])
);
