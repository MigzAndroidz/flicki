import type { PartMotionSpec } from "./spring";
import type { SoundSpec } from "./sound";
import type { CategoryName } from "./generatedStyleEngine";

export type SvgElSpec = [string, Record<string, string | number>];
export interface PartSpec {
  part: string;
  stroke: SvgElSpec[];
  fill: SvgElSpec[];
}
export interface IconDefinition {
  category: CategoryName;
  name: string;
  pascal: string;
  label: string;
  tags?: string[];
  motionDesc: string;
  sound: SoundSpec;
  motions: PartMotionSpec[];
  parts: PartSpec[];
}

export const ICON_DEFINITIONS: IconDefinition[] = [
  {
    "category": "filipino",
    "name": "adobo-pot",
    "pascal": "AdoboPot",
    "label": "Adobo Pot",
    "tags": [
      "philippines",
      "food",
      "adobo",
      "palayok",
      "cooking",
      "ulam"
    ],
    "motionDesc": "Clay palayok lid rocks as the adobo simmers",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "pot",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lid",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pot",
        "stroke": [
          [
            "path",
            {
              "d": "M5 11h14v3.5a6.5 6.5 0 0 1-6.5 6.5h-1A6.5 6.5 0 0 1 5 14.5V11Z"
            }
          ],
          [
            "path",
            {
              "d": "M3 12h2"
            }
          ],
          [
            "path",
            {
              "d": "M19 12h2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lid",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 9.5C6.5 7 9 6 12 6s5.5 1 6.5 3.5H5.5Z"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 4.3,
              "r": 1.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "agung",
    "pascal": "Agung",
    "label": "Agung",
    "tags": [
      "philippines",
      "agung",
      "music",
      "Philippine hanging gong"
    ],
    "motionDesc": "Agung gently rocks on interaction",
    "sound": {
      "preset": "bell",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "gong",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "boss",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      },
      {
        "part": "cord",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "gong",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 14,
              "r": 7
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "boss",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 14,
              "r": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cord",
        "stroke": [
          [
            "path",
            {
              "d": "M7 9 L10 3 H14 L17 9"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "anahaw",
    "pascal": "Anahaw",
    "label": "Anahaw Leaf",
    "tags": [
      "philippines",
      "leaf",
      "fan",
      "palm",
      "national",
      "nature"
    ],
    "motionDesc": "Anahaw palm fan waves gently in the breeze",
    "sound": {
      "preset": "whoosh",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "fan",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stem",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "fan",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5c4.8 0 8.5 3.6 8.5 8 0 2.8-1.5 5-4 6L12 16l-4.5 1.5c-2.5-1-4-3.2-4-6 0-4.4 3.7-8 8.5-8Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 16V5.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 16L6.8 8.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 16l5.2-7.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M12 16v5.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "bagyo",
    "pascal": "Bagyo",
    "label": "Bagyo",
    "tags": [
      "philippines",
      "weather",
      "typhoon",
      "storm",
      "wind"
    ],
    "motionDesc": "Typhoon spiral swirls 360\u00b0 with an energetic wind-gust pulse",
    "sound": {
      "preset": "rain",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "swirl",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "eye",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "bahay-kubo",
    "pascal": "BahayKubo",
    "label": "Bahay Kubo",
    "tags": [
      "philippines",
      "house",
      "hut",
      "heritage",
      "home"
    ],
    "motionDesc": "Thatched roof lifts and settles gently over the stilted hut",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "roof",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "hut",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
              "width": "4",
              "height": 3.5,
              "rx": 0.5
            }
          ]
        ],
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "balikbayan-box",
    "pascal": "BalikbayanBox",
    "label": "Balikbayan Box",
    "tags": [
      "philippines",
      "ofw",
      "parcel",
      "shipping",
      "gift",
      "family"
    ],
    "motionDesc": "Balikbayan box lands with a warm homecoming bounce",
    "sound": {
      "preset": "thump",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "box",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "ribbon",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "box",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 6,
              "width": "17",
              "height": 14.5,
              "rx": 1.8
            }
          ],
          [
            "path",
            {
              "d": "M3.5 11h17"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "ribbon",
        "stroke": [
          [
            "path",
            {
              "d": "M12 6v14.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 6C10.5 3.5 8 3.5 8 5s2 1 4 1Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 6c1.5-2.5 4-2.5 4-1s-2 1-4 1Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "balut",
    "pascal": "Balut",
    "label": "Balut",
    "tags": [
      "philippines",
      "street food",
      "egg",
      "merienda"
    ],
    "motionDesc": "Egg wobbles gently on its small salt saucer",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "steam",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "egg",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "steam",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 5.5c0-1 .8-1.5.8-2.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.8 5.5c0-1 .8-1.5.8-2.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "egg",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 11.5L9 13l3-2 3 2 2.5-1.5c.3 1 .5 2 .5 3a6 6 0 0 1-12 0c0-1 .2-2 .5-3Z"
            }
          ],
          [
            "path",
            {
              "d": "M7 10.2C8 7.8 9.8 6.5 12 6.5s4 1.3 5 3.7"
            }
          ],
          [
            "path",
            {
              "d": "M9 20.5h6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "bangka",
    "pascal": "Bangka",
    "label": "Bangka",
    "tags": [
      "philippines",
      "boat",
      "outrigger",
      "sea",
      "island"
    ],
    "motionDesc": "Outrigger hull rocks gently over waves",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "hull",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "sail",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "hull",
        "stroke": [
          [
            "path",
            {
              "d": "M4 14h16l-2 4H6l-2-4Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 6v8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "sail",
        "stroke": [
          [
            "path",
            {
              "d": "M12 6l5 6h-5V6Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "waves",
        "stroke": [
          [
            "path",
            {
              "d": "M3 20c2-1 4 1 6 0s4 1 6 0 4 1 6 0"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "bangus",
    "pascal": "Bangus",
    "label": "Bangus",
    "tags": [
      "philippines",
      "milkfish",
      "fish",
      "dagupan",
      "seafood",
      "ulam"
    ],
    "motionDesc": "Silver bangus milkfish glides with a tail flick",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "body",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "fins",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M3 12c2.5-3.8 6.5-5.5 11-4.5 1.8.4 3.2 1.2 4.2 2.2L21 7v10l-2.8-2.7c-1 1-2.4 1.8-4.2 2.2-4.5 1-8.5-.7-11-4.5Z"
            }
          ],
          [
            "circle",
            {
              "cx": 7.2,
              "cy": 11.2,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "fins",
        "stroke": [
          [
            "path",
            {
              "d": "M10.5 7.3L12.5 5l1 2.2"
            }
          ],
          [
            "path",
            {
              "d": "M11 16.7L12.5 19l1-2.2"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 10.2c.6 1 .6 2.6 0 3.6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "banig",
    "pascal": "Banig",
    "label": "Banig",
    "tags": [
      "philippines",
      "woven",
      "mat",
      "craft",
      "pattern"
    ],
    "motionDesc": "Woven mat frame shifts with crisp diagonal lattice",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "mat",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "weave",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "mat",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "16",
              "height": 16,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M4 10h16"
            }
          ],
          [
            "path",
            {
              "d": "M4 14h16"
            }
          ],
          [
            "path",
            {
              "d": "M10 4v16"
            }
          ],
          [
            "path",
            {
              "d": "M14 4v16"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "weave",
        "stroke": [
          [
            "path",
            {
              "d": "M7 7l3 3"
            }
          ],
          [
            "path",
            {
              "d": "M14 14l3 3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "barangay-hall",
    "pascal": "BarangayHall",
    "label": "Barangay Hall",
    "tags": [
      "philippines",
      "civic",
      "government",
      "community",
      "hall"
    ],
    "motionDesc": "Flag on the rooftop flutters with spring oscillation while the hall stands proud",
    "sound": {
      "preset": "bell",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "flag",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "hall",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "barong",
    "pascal": "Barong",
    "label": "Barong",
    "tags": [
      "philippines",
      "formal",
      "shirt",
      "heritage",
      "fashion"
    ],
    "motionDesc": "Embroidered barong collar and placket shimmer",
    "sound": {
      "preset": "swoosh",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "shirt",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "embroidery",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shirt",
        "stroke": [
          [
            "path",
            {
              "d": "M8 4l4 2 4-2 4 3-2 4-1.5-.8V20h-9v-9.8L6 11 4 7l4-3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "embroidery",
        "stroke": [
          [
            "path",
            {
              "d": "M12 6v8"
            }
          ],
          [
            "path",
            {
              "d": "M10 9.5h4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "bibingka",
    "pascal": "Bibingka",
    "label": "Bibingka",
    "tags": [
      "philippines",
      "pasko",
      "christmas",
      "food",
      "ricecake",
      "kakanin"
    ],
    "motionDesc": "Holiday bibingka warms up on its banana leaf",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cake",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "toppings",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cake",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 13.5c0-3.5 3.2-6 7.5-6s7.5 2.5 7.5 6v2.5c0 1.8-3.4 3.2-7.5 3.2S4.5 17.8 4.5 16v-2.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M2.5 17.5c2 2 5.5 3 9.5 3s7.5-1 9.5-3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "toppings",
        "stroke": [
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 11.5,
              "rx": 2.6,
              "ry": 1.4
            }
          ],
          [
            "path",
            {
              "d": "M8.5 10.5l1 .8"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 10.5l-1 .8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "bilao",
    "pascal": "Bilao",
    "label": "Bilao",
    "tags": [
      "philippines",
      "tray",
      "bamboo",
      "pancit",
      "food"
    ],
    "motionDesc": "Woven bamboo bilao spins gently",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "tray",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "weave",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tray",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 9
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "weave",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 7.5l9 9"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 7.5l-9 9"
            }
          ],
          [
            "path",
            {
              "d": "M12 5.5v13"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 12h13"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "brownout",
    "pascal": "Brownout",
    "label": "Brownout",
    "tags": [
      "philippines",
      "power",
      "outage",
      "bulb",
      "electricity"
    ],
    "motionDesc": "Lightbulb flickers rapidly like a power dip, then the X pops with spring snap",
    "sound": {
      "preset": "buzz",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "bulb",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cross",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "calamansi",
    "pascal": "Calamansi",
    "label": "Calamansi",
    "tags": [
      "philippines",
      "citrus",
      "lime",
      "fruit",
      "juice",
      "food"
    ],
    "motionDesc": "Fresh calamansi half twists with a citrus splash",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "fruit",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "leaf",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "fruit",
        "stroke": [
          [
            "circle",
            {
              "cx": 11.5,
              "cy": 13.5,
              "r": 7
            }
          ],
          [
            "path",
            {
              "d": "M11.5 6.5v14"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 13.5h14"
            }
          ],
          [
            "path",
            {
              "d": "M6.6 8.6l9.8 9.8"
            }
          ],
          [
            "path",
            {
              "d": "M16.4 8.6l-9.8 9.8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "leaf",
        "stroke": [
          [
            "path",
            {
              "d": "M13 6.5c1.5-2.5 4.2-3.5 6.5-3-.2 2.4-1.5 4.2-4 4.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "candy-jar",
    "pascal": "CandyJar",
    "label": "Sari Sari Jar",
    "tags": [
      "philippines",
      "garapon",
      "sari-sari",
      "candy",
      "store",
      "jar"
    ],
    "motionDesc": "Glass garapon candy jar shakes with rattling sweets",
    "sound": {
      "preset": "pop",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "jar",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "candies",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "jar",
        "stroke": [
          [
            "rect",
            {
              "x": 7,
              "y": 3.5,
              "width": "10",
              "height": 3,
              "rx": 1
            }
          ],
          [
            "path",
            {
              "d": "M6 6.5h12l1 2.5v9.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9l1-2.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "candies",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 14,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 14,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 17,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 11.2,
              "r": 1.3
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "capiz-window",
    "pascal": "CapizWindow",
    "label": "Capiz Window",
    "tags": [
      "philippines",
      "heritage",
      "bahay-na-bato",
      "window",
      "shell",
      "architecture"
    ],
    "motionDesc": "Heritage capiz shell window panel slides smoothly",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "panes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "y": 3.5,
              "width": "17",
              "height": 17,
              "rx": 1.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "panes",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5v17"
            }
          ],
          [
            "path",
            {
              "d": "M7.75 3.5v17"
            }
          ],
          [
            "path",
            {
              "d": "M16.25 3.5v17"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 9.2h17"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 14.8h17"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "carabao",
    "pascal": "Carabao",
    "label": "Carabao",
    "tags": [
      "philippines",
      "kalabaw",
      "animal",
      "farm",
      "heritage"
    ],
    "motionDesc": "Carabao nods head with sweeping curved horns",
    "sound": {
      "preset": "drum",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "horns",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "horns",
        "stroke": [
          [
            "path",
            {
              "d": "M8 9C5 8.8 2.5 6.8 2.5 4c0 0 1.2 2 5 2.5"
            }
          ],
          [
            "path",
            {
              "d": "M16 9c3-.2 5.5-2.2 5.5-5 0 0-1.2 2-5 2.5"
            }
          ],
          [
            "path",
            {
              "d": "M6.8 11.5L4 12.5"
            }
          ],
          [
            "path",
            {
              "d": "M17.2 11.5L20 12.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 8.5h9l1 6.2c.3 2.4-1.3 4.8-3.8 5.3h-3.4c-2.5-.5-4.1-2.9-3.8-5.3l1-6.2Z"
            }
          ],
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 12.2,
              "r": 0.7
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 12.2,
              "r": 0.7
            }
          ],
          [
            "path",
            {
              "d": "M7.8 16h8.4"
            }
          ],
          [
            "circle",
            {
              "cx": 10,
              "cy": 18,
              "r": 0.6
            }
          ],
          [
            "circle",
            {
              "cx": 14,
              "cy": 18,
              "r": 0.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "dirty-ice-cream",
    "pascal": "DirtyIceCream",
    "label": "Sorbetes Cone",
    "tags": [
      "philippines",
      "sorbetes",
      "icecream",
      "merienda",
      "sweet",
      "summer"
    ],
    "motionDesc": "Sorbetes ice cream cone pops up cheerfully",
    "sound": {
      "preset": "pop",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "scoop",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cone",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "scoop",
        "stroke": [
          [
            "path",
            {
              "d": "M7 11.5a5 5 0 0 1 10 0H7Z"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 5.5,
              "r": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cone",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 11.5h9L12 21.5 7.5 11.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 15.5h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "e-wallet",
    "pascal": "EWallet",
    "label": "E-Wallet",
    "tags": [
      "philippines",
      "fintech",
      "wallet",
      "payment",
      "money"
    ],
    "motionDesc": "Wallet clasp slides open and snaps shut while the peso emblem pops",
    "sound": {
      "preset": "coin",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "wallet",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "clasp",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "width": "18",
              "height": 14,
              "rx": 2.5
            }
          ]
        ],
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "garland",
    "pascal": "Garland",
    "label": "Sampaguita Garland",
    "tags": [
      "philippines",
      "sampaguita",
      "lei",
      "welcome",
      "flower",
      "tradition"
    ],
    "motionDesc": "Sampaguita welcome garland sways softly",
    "sound": {
      "preset": "chime",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "lei",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tassel",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lei",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 4.5C5 9 6.5 14 12 16.5c5.5-2.5 7-7.5 5.5-12-1.5 1.2-3.5 1.8-5.5 1.8s-4-.6-5.5-1.8Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tassel",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 17.2,
              "r": 1.5
            }
          ],
          [
            "path",
            {
              "d": "M12 18.8V21.5"
            }
          ],
          [
            "path",
            {
              "d": "M10.2 19.2l-.8 2"
            }
          ],
          [
            "path",
            {
              "d": "M13.8 19.2l.8 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "halo-halo",
    "pascal": "HaloHalo",
    "label": "Halo Halo",
    "tags": [
      "philippines",
      "dessert",
      "shaved ice",
      "merienda",
      "food"
    ],
    "motionDesc": "Dessert glass jiggles with spoon and ube scoop",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "glass",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "toppings",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "glass",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 10h11l-1.5 7.5a2 2 0 0 1-2 1.5h-4a2 2 0 0 1-2-1.5L6.5 10Z"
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
              "d": "M8.5 21.5h7"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 13.5h9"
            }
          ],
          [
            "path",
            {
              "d": "M8 16.5h8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "toppings",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 10a4.5 4.5 0 0 1 9 0"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 5.2,
              "r": 1.5
            }
          ],
          [
            "path",
            {
              "d": "M15.5 8.5L18.5 3.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "jeepney-horse",
    "pascal": "JeepneyHorse",
    "label": "Jeepney Horse",
    "tags": [
      "philippines",
      "jeepney",
      "chrome",
      "ornament",
      "hood",
      "icon"
    ],
    "motionDesc": "Chrome jeepney hood horse tilts forward proudly",
    "sound": {
      "preset": "honk",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "horse",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pedestal",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "horse",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 16.5c0-3.5 1.8-6.5 4.2-8.5l.8-3.5 2.5 2.2c2.2.8 3.5 2.5 4 4.8l-3 .5c-1.2.2-2.2 1.2-2.5 2.5l-.5 2H7.5Z"
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 9.2,
              "r": 0.7
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pedestal",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 19.5h15"
            }
          ],
          [
            "path",
            {
              "d": "M7 16.5h10l1.5 3h-13l1.5-3Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "jeepney-stop",
    "pascal": "JeepneyStop",
    "label": "Jeepney Stop",
    "tags": [
      "philippines",
      "para",
      "sign",
      "commute",
      "street"
    ],
    "motionDesc": "Transit stop sign sways gently on its pole",
    "sound": {
      "preset": "honk",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "sign",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pole",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sign",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 4,
              "width": "14",
              "height": 9,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M8.5 8.5h7"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pole",
        "stroke": [
          [
            "path",
            {
              "d": "M12 13v8"
            }
          ],
          [
            "path",
            {
              "d": "M9 21h6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "jeepney",
    "pascal": "Jeepney",
    "label": "Jeepney",
    "tags": [
      "philippines",
      "transport",
      "commute",
      "vehicle"
    ],
    "motionDesc": "Cab bounces on suspension while driving forward and headlights flash",
    "sound": {
      "preset": "honk",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cab",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lights",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "width": "14",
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "kakanin",
    "pascal": "Kakanin",
    "label": "Kakanin",
    "tags": [
      "philippines",
      "merienda",
      "ricecake",
      "puto",
      "suman",
      "dessert"
    ],
    "motionDesc": "Diamond cut kakanin pieces spring neatly into place",
    "sound": {
      "preset": "pop",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "diamonds",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "leaf",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "diamonds",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4.5L18.5 11 12 17.5 5.5 11 12 4.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M8.8 7.8l6.4 6.4"
            }
          ],
          [
            "path",
            {
              "d": "M15.2 7.8l-6.4 6.4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "leaf",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 19.5c2.8-1.5 5.8-2 8.5-2s5.7.5 8.5 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "kalesa",
    "pascal": "Kalesa",
    "label": "Kalesa",
    "tags": [
      "philippines",
      "carriage",
      "intramuros",
      "heritage",
      "transport"
    ],
    "motionDesc": "Carriage canopy bounces as spoked wheel rolls",
    "sound": {
      "preset": "honk",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "carriage",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wheel",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "carriage",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 14V8.5C4.5 6 6.8 4.5 9.5 4.5H13l1.5 5v4.5H4.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 12h6.5"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 14h5"
            }
          ],
          [
            "path",
            {
              "d": "M9 4.5v5.5"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 10h10"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "wheel",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 17,
              "r": 3.5
            }
          ],
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 17,
              "r": 0.8
            }
          ],
          [
            "path",
            {
              "d": "M9.5 13.5v7"
            }
          ],
          [
            "path",
            {
              "d": "M6 17h7"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "kubo-lamp",
    "pascal": "KuboLamp",
    "label": "Kubo Lamp",
    "tags": [
      "philippines",
      "gasera",
      "lantern",
      "light",
      "warm"
    ],
    "motionDesc": "Warm lamp flame flickers inside glass chimney",
    "sound": {
      "preset": "sparkle",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "lamp",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "flame",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lamp",
        "stroke": [
          [
            "path",
            {
              "d": "M9 6h6l1 7H8l1-7Z"
            }
          ],
          [
            "rect",
            {
              "x": 7,
              "y": 13,
              "width": "10",
              "height": 6,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "flame",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 9.5,
              "r": 1.2
            }
          ],
          [
            "path",
            {
              "d": "M9 4h6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "kulintang",
    "pascal": "Kulintang",
    "label": "Kulintang",
    "tags": [
      "philippines",
      "music",
      "gong",
      "mindanao",
      "instrument",
      "heritage"
    ],
    "motionDesc": "Brass kulintang gongs resonate with a percussive chime",
    "sound": {
      "preset": "bell",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "stand",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "gongs",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "stand",
        "stroke": [
          [
            "path",
            {
              "d": "M3 13.5h18l-1.5 5H4.5L3 13.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 18.5v2"
            }
          ],
          [
            "path",
            {
              "d": "M18.5 18.5v2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "gongs",
        "stroke": [
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 10,
              "r": 2.2
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 9.5,
              "r": 2.6
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 10,
              "r": 2.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "kwek-kwek",
    "pascal": "KwekKwek",
    "label": "Kwek Kwek",
    "tags": [
      "philippines",
      "kwek-kwek",
      "food",
      "orange battered quail eggs"
    ],
    "motionDesc": "Kwek Kwek gently rocks on interaction",
    "sound": {
      "preset": "pop",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "eggs",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "detail",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "eggs",
        "stroke": [
          [
            "circle",
            {
              "cx": 8,
              "cy": 10,
              "r": 4
            }
          ],
          [
            "circle",
            {
              "cx": 16,
              "cy": 9,
              "r": 4
            }
          ],
          [
            "circle",
            {
              "cx": 13,
              "cy": 17,
              "r": 4
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "detail",
        "stroke": [
          [
            "path",
            {
              "d": "M6 9 l1 -1 M15 7 l1 -1 M11 16 l1 -1"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "lechon",
    "pascal": "Lechon",
    "label": "Lechon",
    "tags": [
      "philippines",
      "fiesta",
      "food",
      "roast",
      "cebu",
      "feast"
    ],
    "motionDesc": "Fiesta roast rotates gently on its bamboo spit",
    "sound": {
      "preset": "drum",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "roast",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spit",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "roast",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 11c0-3 2.5-5 6-5 3 0 5.5 1.8 5.5 4.8 0 2.8-2.2 4.7-5.5 4.7-3.5 0-6-1.8-6-4.5Z"
            }
          ],
          [
            "circle",
            {
              "cx": 15.5,
              "cy": 9.8,
              "r": 0.7
            }
          ],
          [
            "path",
            {
              "d": "M9.5 15.5v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 15.5v2.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spit",
        "stroke": [
          [
            "path",
            {
              "d": "M2.5 11h4"
            }
          ],
          [
            "path",
            {
              "d": "M18 11h3.5"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 19.5h15"
            }
          ],
          [
            "path",
            {
              "d": "M9 18.5l1-1.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 18.5l1-1.5"
            }
          ],
          [
            "path",
            {
              "d": "M15 18.5l1-1.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "lrt-train",
    "pascal": "LrtTrain",
    "label": "LRT Train",
    "tags": [
      "philippines",
      "lrt",
      "mrt",
      "manila",
      "commute",
      "rail",
      "train"
    ],
    "motionDesc": "Elevated commuter train glides along the viaduct",
    "sound": {
      "preset": "whoosh",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "train",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tracks",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "train",
        "stroke": [
          [
            "rect",
            {
              "x": 5.5,
              "y": 4,
              "width": "13",
              "height": 13.5,
              "rx": 3
            }
          ],
          [
            "path",
            {
              "d": "M5.5 11h13"
            }
          ],
          [
            "path",
            {
              "d": "M9 4v-1.5h6V4"
            }
          ],
          [
            "circle",
            {
              "cx": 8.8,
              "cy": 14.5,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 15.2,
              "cy": 14.5,
              "r": 0.9
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tracks",
        "stroke": [
          [
            "path",
            {
              "d": "M8 17.5L5.5 21.5"
            }
          ],
          [
            "path",
            {
              "d": "M16 17.5L18.5 21.5"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 20h11"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "mango",
    "pascal": "Mango",
    "label": "Mango",
    "tags": [
      "philippines",
      "mangga",
      "fruit",
      "tropical",
      "food"
    ],
    "motionDesc": "Mango fruit tilts playfully with leaf flutter",
    "sound": {
      "preset": "pop",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "fruit",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "leaf",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "fruit",
        "stroke": [
          [
            "path",
            {
              "d": "M14 6c3.8 0 5.5 3.5 4.2 7.8-1.1 3.7-4.5 6.2-8.2 6.2-2.6 0-4.2-1.8-3.8-4.4C6.8 11.4 9.8 6 14 6Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "leaf",
        "stroke": [
          [
            "path",
            {
              "d": "M13 6c0-2 1.5-3 3.5-3"
            }
          ],
          [
            "path",
            {
              "d": "M13 6c-2-1-3.5-.5-4.5.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "mayon-volcano",
    "pascal": "MayonVolcano",
    "label": "Mayon Volcano",
    "tags": [
      "philippines",
      "albay",
      "bicol",
      "volcano",
      "landmark",
      "nature"
    ],
    "motionDesc": "Symmetrical Mayon cone puffs a gentle cloud ring",
    "sound": {
      "preset": "drum",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cone",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "plume",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cone",
        "stroke": [
          [
            "path",
            {
              "d": "M2.5 20.5c3.5-2.8 6.2-6.8 8-11h3c1.8 4.2 4.5 8.2 8 11H2.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 13.5l2.5 1.5 2.5-1.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "plume",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 7c0-1.8 1.5-3 3.2-3 1.4 0 2.5.8 2.8 2 1.2.2 2 1 2 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "monument",
    "pascal": "Monument",
    "label": "Monument",
    "tags": [
      "philippines",
      "obelisk",
      "landmark",
      "heritage",
      "plaza"
    ],
    "motionDesc": "Obelisk rises tall above stepped plaza base",
    "sound": {
      "preset": "drum",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "obelisk",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "base",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "obelisk",
        "stroke": [
          [
            "path",
            {
              "d": "M10 16l1.2-11L12 3l.8 2L14 16h-4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "base",
        "stroke": [
          [
            "rect",
            {
              "x": 6,
              "y": 16,
              "width": "12",
              "height": 2.5,
              "rx": 0.5
            }
          ],
          [
            "rect",
            {
              "x": 4,
              "y": 18.5,
              "width": "16",
              "height": 2.5,
              "rx": 0.5
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "niyog",
    "pascal": "Niyog",
    "label": "Niyog",
    "tags": [
      "philippines",
      "coconut",
      "palm",
      "tropical",
      "nature"
    ],
    "motionDesc": "Palm fronds sway in a warm tropical breeze while coconuts bob lightly",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "trunk",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "fronds",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "pabitin",
    "pascal": "Pabitin",
    "label": "Pabitin",
    "tags": [
      "philippines",
      "pabitin",
      "celebration",
      "hanging party prize rack"
    ],
    "motionDesc": "Pabitin gently rocks on interaction",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "rack",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "prizes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "rack",
        "stroke": [
          [
            "path",
            {
              "d": "M4 9 L12 5 L20 9 L12 13 Z M8 7 L16 11 M16 7 L8 11 M12 5 V3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "prizes",
        "stroke": [
          [
            "path",
            {
              "d": "M6 10 V16 M4 16 H8 V20 H4 Z M18 10 V16 M16 16 H20 V20 H16 Z M12 13 V18"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "palaspas",
    "pascal": "Palaspas",
    "label": "Palaspas",
    "tags": [
      "philippines",
      "palaspas",
      "craft",
      "woven palm frond"
    ],
    "motionDesc": "Palaspas gently rocks on interaction",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "frond",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "frond",
        "stroke": [
          [
            "path",
            {
              "d": "M6 20 Q9 12 17 4 M9 15 L5 9 L12 12 M12 11 L9 5 L15 8 M12 12 L19 10 L15 15"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "palayok",
    "pascal": "Palayok",
    "label": "Palayok",
    "tags": [
      "philippines",
      "palayok",
      "craft",
      "clay cooking pot"
    ],
    "motionDesc": "Palayok gently rocks on interaction",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "pot",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rim",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pot",
        "stroke": [
          [
            "path",
            {
              "d": "M7 10 Q3 13 6 18 Q8 21 12 21 Q16 21 18 18 Q21 13 17 10 Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "rim",
        "stroke": [
          [
            "path",
            {
              "d": "M7 8 H17 Q19 8 19 10 H5 Q5 8 7 8 Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "palengke",
    "pascal": "Palengke",
    "label": "Palengke",
    "tags": [
      "philippines",
      "market",
      "stall",
      "commerce",
      "food"
    ],
    "motionDesc": "Market awning bounces over produce baskets",
    "sound": {
      "preset": "bell",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "stall",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "awning",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "stall",
        "stroke": [
          [
            "path",
            {
              "d": "M4 9h16v10H4V9Z"
            }
          ],
          [
            "path",
            {
              "d": "M9 19v-5h6v5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "awning",
        "stroke": [
          [
            "path",
            {
              "d": "M3 9l2-4h14l2 4H3Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "pandesal",
    "pascal": "Pandesal",
    "label": "Pandesal",
    "tags": [
      "philippines",
      "bread",
      "breakfast",
      "bakery",
      "merienda"
    ],
    "motionDesc": "Warm morning pandesal rolls bounce softly",
    "sound": {
      "preset": "crumple",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "rolls",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "crumbs",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "rolls",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 14.5c0-3.2 2.4-5.5 5.5-5.5h6c3.1 0 5.5 2.3 5.5 5.5 0 2.8-2.2 4.5-5.5 4.5H9c-3.3 0-5.5-1.7-5.5-4.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M9 9.5l-1.2 4"
            }
          ],
          [
            "path",
            {
              "d": "M15 9.5l1.2 4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "crumbs",
        "stroke": [
          [
            "path",
            {
              "d": "M9 5.8c0-1 .7-1.5.7-2.3"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 5.8c0-1 .7-1.5.7-2.3"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 14,
              "r": 0.7
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "parol",
    "pascal": "Parol",
    "label": "Parol",
    "tags": [
      "philippines",
      "lantern",
      "christmas",
      "star",
      "pasko"
    ],
    "motionDesc": "Christmas star lantern twinkles with swinging tassels",
    "sound": {
      "preset": "sparkle",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "star",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tassels",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "star",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3l2.1 4.5 4.9.6-3.6 3.3.9 4.8L12 13.8 7.7 16.2l.9-4.8L5 8.1l4.9-.6L12 3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tassels",
        "stroke": [
          [
            "path",
            {
              "d": "M9 17.5v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M15 17.5v3.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "payong",
    "pascal": "Payong",
    "label": "Payong",
    "tags": [
      "philippines",
      "umbrella",
      "rain",
      "sun",
      "weather"
    ],
    "motionDesc": "Umbrella canopy pops open above curved handle",
    "sound": {
      "preset": "whoosh",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "canopy",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "handle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "canopy",
        "stroke": [
          [
            "path",
            {
              "d": "M4 12a8 8 0 0 1 16 0H4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "handle",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4v14a2 2 0 0 1-4 0"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "pedicab",
    "pascal": "Pedicab",
    "label": "Pedicab",
    "tags": [
      "philippines",
      "padyak",
      "commute",
      "bicycle",
      "sidecar",
      "transport"
    ],
    "motionDesc": "Neighborhood pedicab rolls smoothly forward",
    "sound": {
      "preset": "bell",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cab",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wheels",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M4.5 15V7.5C4.5 5.8 5.8 4.5 7.5 4.5H13l1.5 4.5V15H4.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 11h4l1.5 4"
            }
          ],
          [
            "path",
            {
              "d": "M16 8.5h3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "wheels",
        "stroke": [
          [
            "circle",
            {
              "cx": 8,
              "cy": 17.5,
              "r": 3
            }
          ],
          [
            "circle",
            {
              "cx": 18.5,
              "cy": 17.5,
              "r": 3
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "peso-sign",
    "pascal": "PesoSign",
    "label": "Peso Sign",
    "tags": [
      "philippines",
      "currency",
      "money",
      "finance",
      "php"
    ],
    "motionDesc": "Double horizontal peso bars sweep across with spring overshoot while the P pops",
    "sound": {
      "preset": "coin",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "stem",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bars",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "ph-eagle",
    "pascal": "PhEagle",
    "label": "PH Eagle",
    "tags": [
      "philippines",
      "haribon",
      "bird",
      "national",
      "wildlife"
    ],
    "motionDesc": "Eagle crest and wings lift proudly",
    "sound": {
      "preset": "chirp",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "crest",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "crest",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 6.5L7 3.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 6L10.5 2.5"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 6.8L14.5 3.5"
            }
          ],
          [
            "path",
            {
              "d": "M7 9L4 7.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 20.5c0-5 1.5-9.5 4.5-12 2.5-2 6-1.5 7.5 1.5 1.5.5 3.5 1.8 4 4.2-1.5-.3-2.8-.2-4 .5-.2 2.8-1.8 4.8-4.5 5.8H5.5Z"
            }
          ],
          [
            "circle",
            {
              "cx": 13.5,
              "cy": 11,
              "r": 0.9
            }
          ],
          [
            "path",
            {
              "d": "M16.8 11.5c1.5.2 2.8 1 3.7 2.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "ph-flag",
    "pascal": "PhFlag",
    "label": "PH Flag",
    "tags": [
      "philippines",
      "flag",
      "banner",
      "nation",
      "sun",
      "stars"
    ],
    "motionDesc": "Philippine banner waves briskly in the wind",
    "sound": {
      "preset": "whoosh",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "banner",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pole",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "banner",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 5h15v10h-15V5Z"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 5l6 5-6 5"
            }
          ],
          [
            "path",
            {
              "d": "M11.5 10h9"
            }
          ],
          [
            "circle",
            {
              "cx": 8,
              "cy": 10,
              "r": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pole",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 3.5v18"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "ph-sun",
    "pascal": "PhSun",
    "label": "PH Sun",
    "tags": [
      "philippines",
      "sun",
      "rays",
      "weather",
      "light"
    ],
    "motionDesc": "Eight Philippine sun rays rotate 45\u00b0 and pulse outward while the core breathes",
    "sound": {
      "preset": "sparkle",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "core",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rays",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "puto",
    "pascal": "Puto",
    "label": "Puto",
    "tags": [
      "philippines",
      "puto",
      "food",
      "rice cake"
    ],
    "motionDesc": "Puto gently rocks on interaction",
    "sound": {
      "preset": "pop",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cake",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rim",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cake",
        "stroke": [
          [
            "path",
            {
              "d": "M5 12 Q5 6 12 6 Q19 6 19 12 L18 18 Q12 21 6 18 Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "rim",
        "stroke": [
          [
            "path",
            {
              "d": "M5 12 Q12 15 19 12"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "rice-terraces",
    "pascal": "RiceTerraces",
    "label": "Rice Terraces",
    "tags": [
      "philippines",
      "banaue",
      "ifugao",
      "cordillera",
      "nature",
      "landmark"
    ],
    "motionDesc": "Banaue rice terrace ridges rise gracefully in tiers",
    "sound": {
      "preset": "chirp",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "terraces",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "sun",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "terraces",
        "stroke": [
          [
            "path",
            {
              "d": "M3 20.5h18v-3.5c-3.5-1-6.5-1.5-9-1.5S6.5 16 3 17v3.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M4 13.5c2.8-1.3 5.5-2 8-2s5.2.7 8 2"
            }
          ],
          [
            "path",
            {
              "d": "M6 10c2-1 4-1.5 6-1.5s4 .5 6 1.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "sun",
        "stroke": [
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 5.5,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sago-gulaman",
    "pascal": "SagoGulaman",
    "label": "Sago Gulaman",
    "tags": [
      "philippines",
      "sago-gulaman",
      "food",
      "sago and jelly drink"
    ],
    "motionDesc": "Sago Gulaman gently rocks on interaction",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cup",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "straw",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      },
      {
        "part": "pearls",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cup",
        "stroke": [
          [
            "path",
            {
              "d": "M6 8 H18 L16 21 H8 Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "straw",
        "stroke": [
          [
            "path",
            {
              "d": "M13 8 L16 3 H20"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pearls",
        "stroke": [
          [
            "circle",
            {
              "cx": 10,
              "cy": 17,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 14,
              "cy": 18,
              "r": 1
            }
          ],
          [
            "path",
            {
              "d": "M7 12 H17"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sagwan",
    "pascal": "Sagwan",
    "label": "Sagwan Paddle",
    "tags": [
      "philippines",
      "bangka",
      "paddle",
      "boat",
      "sea",
      "oar"
    ],
    "motionDesc": "Wooden bangka paddle dips through gentle waves",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "blade",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "shaft",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "blade",
        "stroke": [
          [
            "path",
            {
              "d": "M4 19.5c.5-2.5 2-4.8 4-6.8l3.2 3.2c-2 2-4.3 3.5-6.8 4-.3.1-.5-.1-.4-.4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "shaft",
        "stroke": [
          [
            "path",
            {
              "d": "M10 14L19 5"
            }
          ],
          [
            "path",
            {
              "d": "M17.2 3.2l3.6 3.6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "salakot",
    "pascal": "Salakot",
    "label": "Salakot",
    "tags": [
      "philippines",
      "hat",
      "culture",
      "heritage"
    ],
    "motionDesc": "Woven conical hat tips jauntily side to side as the chin cord sways",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "hat",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cord",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sampaguita",
    "pascal": "Sampaguita",
    "label": "Sampaguita",
    "tags": [
      "philippines",
      "flower",
      "national",
      "garland",
      "bloom"
    ],
    "motionDesc": "Petals bloom outward softly around the center",
    "sound": {
      "preset": "chirp",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "petals",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "core",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "petals",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 7.5,
              "r": 2.8
            }
          ],
          [
            "circle",
            {
              "cx": 16.2,
              "cy": 10.8,
              "r": 2.8
            }
          ],
          [
            "circle",
            {
              "cx": 14.6,
              "cy": 15.8,
              "r": 2.8
            }
          ],
          [
            "circle",
            {
              "cx": 9.4,
              "cy": 15.8,
              "r": 2.8
            }
          ],
          [
            "circle",
            {
              "cx": 7.8,
              "cy": 10.8,
              "r": 2.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "core",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sari-sari-store",
    "pascal": "SariSariStore",
    "label": "Sari-Sari Store",
    "tags": [
      "philippines",
      "shop",
      "retail",
      "store",
      "neighborhood"
    ],
    "motionDesc": "Striped awning bounces open while the counter window pops warmly",
    "sound": {
      "preset": "bell",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "awning",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "store",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      },
      {
        "part": "counter",
        "stroke": [
          [
            "rect",
            {
              "x": 7.5,
              "y": 12.5,
              "width": "9",
              "height": 4,
              "rx": 1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "simbahan",
    "pascal": "Simbahan",
    "label": "Simbahan",
    "tags": [
      "philippines",
      "church",
      "heritage",
      "bell tower",
      "architecture"
    ],
    "motionDesc": "Church belfry chimes softly above arched doorway",
    "sound": {
      "preset": "bell",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "facade",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cross",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "facade",
        "stroke": [
          [
            "path",
            {
              "d": "M5 20V11l7-5 7 5v9H5Z"
            }
          ],
          [
            "path",
            {
              "d": "M10 20v-5a2 2 0 0 1 4 0v5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M12 2.5v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 4h3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sinigang-bowl",
    "pascal": "SinigangBowl",
    "label": "Sinigang Bowl",
    "tags": [
      "philippines",
      "food",
      "soup",
      "tamarind",
      "ulam",
      "bowl"
    ],
    "motionDesc": "Warm tamarind soup steam rises gently from the bowl",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "bowl",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "steam",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bowl",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 11.5h17a8.5 8.5 0 0 1-17 0Z"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 20.5h7"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 11.5c1.5-1.5 3.5-1.5 5 0s3.5 1.5 5 0"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "steam",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 7.5c0-1.2.8-1.8.8-3"
            }
          ],
          [
            "path",
            {
              "d": "M12 7c0-1.2.8-1.8.8-3"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 7.5c0-1.2.8-1.8.8-3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sipa",
    "pascal": "Sipa",
    "label": "Sipa",
    "tags": [
      "philippines",
      "larong-pinoy",
      "game",
      "sport",
      "shuttle",
      "kick"
    ],
    "motionDesc": "Sipa shuttle bounces upward off a quick kick",
    "sound": {
      "preset": "flick",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "washer",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "ribbons",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "washer",
        "stroke": [
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 18.2,
              "rx": 5.5,
              "ry": 2.5
            }
          ],
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 18.2,
              "rx": 2,
              "ry": 0.9
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "ribbons",
        "stroke": [
          [
            "path",
            {
              "d": "M10.5 16.2L7 5.5l3 2.5L12 3.5l2 4.5 3-2.5-3.5 10.7"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sorbetes-cart",
    "pascal": "SorbetesCart",
    "label": "Sorbetes Cart",
    "tags": [
      "philippines",
      "ice cream",
      "dirty ice cream",
      "street",
      "cart"
    ],
    "motionDesc": "Sorbetes cart rolls forward ringing its little bell",
    "sound": {
      "preset": "bell",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cart",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wheels",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cart",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 9,
              "width": "12",
              "height": 7,
              "rx": 1.5
            }
          ],
          [
            "path",
            {
              "d": "M5 9l1.5-4h9L17 9"
            }
          ],
          [
            "path",
            {
              "d": "M17 11h3v2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "wheels",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 18.5,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 18.5,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "street-hoop",
    "pascal": "StreetHoop",
    "label": "Street Hoop",
    "tags": [
      "philippines",
      "basketball",
      "barangay",
      "sports",
      "court",
      "hoop"
    ],
    "motionDesc": "Barangay basketball hoop shakes after a clean swish",
    "sound": {
      "preset": "thump",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "board",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "net",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "board",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 3.5,
              "width": "17",
              "height": 11,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 8.5,
              "y": 7.5,
              "width": "7",
              "height": 4.5,
              "rx": 0.6
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "net",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 14.5h9"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 14.5l1.2 6h4.6l1.2-6"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 17.5h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "sungka",
    "pascal": "Sungka",
    "label": "Sungka",
    "tags": [
      "philippines",
      "game",
      "board",
      "shells",
      "wood",
      "heritage"
    ],
    "motionDesc": "Wooden sungka board rocks with clacking cowrie shells",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "board",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pits",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "board",
        "stroke": [
          [
            "path",
            {
              "d": "M2.5 12c0-3 2.5-5 5.5-5h8c3 0 5.5 2 5.5 5s-2.5 5-5.5 5H8c-3 0-5.5-2-5.5-5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pits",
        "stroke": [
          [
            "circle",
            {
              "cx": 5.8,
              "cy": 12,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 18.2,
              "cy": 12,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 9.8,
              "cy": 10.2,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 10.2,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 14.2,
              "cy": 10.2,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 9.8,
              "cy": 13.8,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 13.8,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 14.2,
              "cy": 13.8,
              "r": 0.9
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "tabo",
    "pascal": "Tabo",
    "label": "Tabo",
    "tags": [
      "philippines",
      "dipper",
      "bath",
      "water",
      "home"
    ],
    "motionDesc": "Water dipper tilts forward with splash drop",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cup",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "handle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cup",
        "stroke": [
          [
            "path",
            {
              "d": "M5 9h10v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "handle",
        "stroke": [
          [
            "path",
            {
              "d": "M15 11h5a1 1 0 0 1 0 2h-5"
            }
          ],
          [
            "path",
            {
              "d": "M10 5.5c0 1.2 1 2 1 2s1-.8 1-2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "taho-cup",
    "pascal": "TahoCup",
    "label": "Taho Cup",
    "tags": [
      "philippines",
      "taho",
      "breakfast",
      "streetfood",
      "sago",
      "tofu"
    ],
    "motionDesc": "Taho cup pops upward with warm sweet sago",
    "sound": {
      "preset": "pop",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "cup",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spoon",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cup",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 8.5h11l-1.4 11.5a1.5 1.5 0 0 1-1.5 1.3H9.4a1.5 1.5 0 0 1-1.5-1.3L6.5 8.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M7.2 13h9.6"
            }
          ],
          [
            "circle",
            {
              "cx": 10,
              "cy": 16.5,
              "r": 0.8
            }
          ],
          [
            "circle",
            {
              "cx": 14,
              "cy": 16.5,
              "r": 0.8
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 18.2,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spoon",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 8.5h13"
            }
          ],
          [
            "path",
            {
              "d": "M14 8.5l2.8-5.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "tarsier",
    "pascal": "Tarsier",
    "label": "Tarsier",
    "tags": [
      "philippines",
      "bohol",
      "wildlife",
      "animal",
      "cute"
    ],
    "motionDesc": "Wide tarsier eyes blink curiously",
    "sound": {
      "preset": "chirp",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "ears",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "ears",
        "stroke": [
          [
            "path",
            {
              "d": "M6.2 10.2C3.6 9.5 2.5 7 3.5 5.2c1-1.5 3.6-.8 5.2 1.2"
            }
          ],
          [
            "path",
            {
              "d": "M17.8 10.2c2.6-.7 3.7-3.2 2.7-5-1-1.5-3.6-.8-5.2 1.2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M12 6.5c3.8 0 6.8 2.8 6.8 6.3 0 3.7-2.8 6.2-6.8 6.2s-6.8-2.5-6.8-6.2c0-3.5 3-6.3 6.8-6.3Z"
            }
          ],
          [
            "path",
            {
              "d": "M11.2 15.8l.8.7.8-.7"
            }
          ],
          [
            "path",
            {
              "d": "M7 20.5h10"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "eyes",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.2,
              "cy": 12.5,
              "r": 2.2
            }
          ],
          [
            "circle",
            {
              "cx": 14.8,
              "cy": 12.5,
              "r": 2.2
            }
          ],
          [
            "circle",
            {
              "cx": 9.2,
              "cy": 12.5,
              "r": 0.6
            }
          ],
          [
            "circle",
            {
              "cx": 14.8,
              "cy": 12.5,
              "r": 0.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "tinikling",
    "pascal": "Tinikling",
    "label": "Tinikling",
    "tags": [
      "philippines",
      "dance",
      "bamboo",
      "culture",
      "folk",
      "rhythm"
    ],
    "motionDesc": "Bamboo tinikling poles tap together on the beat",
    "sound": {
      "preset": "wood",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "poles",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "beats",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "poles",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 9.5,
              "width": "18",
              "height": 2.4,
              "rx": 1.2,
              "transform": "rotate(-12 12 10.7)"
            }
          ],
          [
            "rect",
            {
              "x": 3,
              "y": 13.5,
              "width": "18",
              "height": 2.4,
              "rx": 1.2,
              "transform": "rotate(12 12 14.7)"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "beats",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 4.8l1.2 1.8"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 4.8l-1.2 1.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "tricycle",
    "pascal": "Tricycle",
    "label": "Tricycle",
    "tags": [
      "philippines",
      "transport",
      "commute",
      "sidecar"
    ],
    "motionDesc": "Both wheels spin while the sidecar canopy tilts and bounces forward",
    "sound": {
      "preset": "honk",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "body",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wheel-l",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "tsinelas",
    "pascal": "Tsinelas",
    "label": "Tsinelas",
    "tags": [
      "philippines",
      "slippers",
      "flip flops",
      "beach",
      "casual"
    ],
    "motionDesc": "Slipper sole taps crisply",
    "sound": {
      "preset": "snap",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "sole",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "strap",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sole",
        "stroke": [
          [
            "path",
            {
              "d": "M11.5 3C15.2 3 17.5 5.5 17 9.5c-.4 3-1.2 5.2-1 8 .2 2.2-1.4 3.5-3.8 3.5-2.5 0-4.2-1.5-4.2-4 0-2.5-.8-4.5-1-7.2C6.7 5.5 8.5 3 11.5 3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "strap",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7.5v2"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 12.8c1-2.5 2.5-3.8 4.5-3.8s3.5 1.3 4.3 3.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "videoke-mic",
    "pascal": "VideokeMic",
    "label": "Videoke Mic",
    "tags": [
      "philippines",
      "karaoke",
      "videoke",
      "sing",
      "music",
      "party"
    ],
    "motionDesc": "Videoke microphone tilts up for a high note",
    "sound": {
      "preset": "chime",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "mic",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "note",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "mic",
        "stroke": [
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 8.5,
              "r": 4
            }
          ],
          [
            "path",
            {
              "d": "M11.5 11.5L5.5 17.5l1.8 1.8 6-6"
            }
          ],
          [
            "path",
            {
              "d": "M12.2 6.2l4.6 4.6"
            }
          ],
          [
            "path",
            {
              "d": "M4 20l2-2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "note",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 9.5V5l3.5-1v4"
            }
          ],
          [
            "circle",
            {
              "cx": 4.5,
              "cy": 9.5,
              "r": 1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "vinta",
    "pascal": "Vinta",
    "label": "Vinta",
    "tags": [
      "philippines",
      "mindanao",
      "zamboanga",
      "sail",
      "boat"
    ],
    "motionDesc": "Colorful vinta sail catches the breeze over waves",
    "sound": {
      "preset": "water",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "sail",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "hull",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sail",
        "stroke": [
          [
            "path",
            {
              "d": "M6 14L11 4h7l-3 10H6Z"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 7.5h7"
            }
          ],
          [
            "path",
            {
              "d": "M8 11h7.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "hull",
        "stroke": [
          [
            "path",
            {
              "d": "M4 16h16l-2 3.5H6L4 16Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "walis-tingting",
    "pascal": "WalisTingting",
    "label": "Walis Tingting",
    "tags": [
      "philippines",
      "broom",
      "clean",
      "home",
      "craft"
    ],
    "motionDesc": "Palm midrib broom sweeps briskly left and right",
    "sound": {
      "preset": "swoosh",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "bristles",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bind",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bristles",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4v6"
            }
          ],
          [
            "path",
            {
              "d": "M12 10l-5 10"
            }
          ],
          [
            "path",
            {
              "d": "M12 10l-2 10"
            }
          ],
          [
            "path",
            {
              "d": "M12 10l2 10"
            }
          ],
          [
            "path",
            {
              "d": "M12 10l5 10"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bind",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 10h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "whistle",
    "pascal": "Whistle",
    "label": "Tanod Whistle",
    "tags": [
      "philippines",
      "barangay",
      "tanod",
      "alert",
      "sport",
      "safety"
    ],
    "motionDesc": "Whistle shakes sharply with a crisp alert blast",
    "sound": {
      "preset": "ping",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "body",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "sound",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M4 12.5h7.5l2-2h6.5a1.5 1.5 0 0 1 0 3h-3.5a5.5 5.5 0 1 1-9.5-1H4Z"
            }
          ],
          [
            "circle",
            {
              "cx": 10.5,
              "cy": 15.5,
              "r": 1.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "sound",
        "stroke": [
          [
            "path",
            {
              "d": "M13 6.5l1-2.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 7.5l2-2"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 7.5l-1.5-2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "filipino",
    "name": "yoyo",
    "pascal": "Yoyo",
    "label": "Yoyo",
    "tags": [
      "philippines",
      "toy",
      "classic",
      "game",
      "play",
      "spin"
    ],
    "motionDesc": "Classic wooden yoyo spins briskly on its string",
    "sound": {
      "preset": "zip",
      "family": "filipino"
    },
    "motions": [
      {
        "part": "spool",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "string",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "spool",
        "stroke": [
          [
            "circle",
            {
              "cx": 11,
              "cy": 14,
              "r": 6.5
            }
          ],
          [
            "circle",
            {
              "cx": 11,
              "cy": 14,
              "r": 2.2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "string",
        "stroke": [
          [
            "path",
            {
              "d": "M15.5 9.2C17.5 7 18.5 4.8 18.5 3.5"
            }
          ],
          [
            "circle",
            {
              "cx": 19.5,
              "cy": 4.2,
              "r": 1.5
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "agent-handoff",
    "pascal": "AgentHandoff",
    "label": "Agent Handoff",
    "tags": [
      "ai",
      "agent",
      "handoff",
      "delegate",
      "routing",
      "transfer"
    ],
    "motionDesc": "Task arrow flies from the first agent to the second",
    "sound": {
      "preset": "whoosh",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "agents",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "agents",
        "stroke": [
          [
            "rect",
            {
              "x": 2.5,
              "y": 7.5,
              "width": "7.5",
              "height": 7,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M6.25 7.5V5.6"
            }
          ],
          [
            "circle",
            {
              "cx": 4.8,
              "cy": 11,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 7.7,
              "cy": 11,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "rect",
            {
              "x": 14,
              "y": 7.5,
              "width": "7.5",
              "height": 7,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M17.75 7.5V5.6"
            }
          ],
          [
            "circle",
            {
              "cx": 16.3,
              "cy": 11,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 19.2,
              "cy": 11,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M7 19.5h10"
            }
          ],
          [
            "path",
            {
              "d": "M14.6 17.2l2.4 2.3-2.4 2.3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "agent-memory",
    "pascal": "AgentMemory",
    "label": "Agent Memory",
    "tags": [
      "ai",
      "memory",
      "agent",
      "recall",
      "store",
      "long-term"
    ],
    "motionDesc": "Memory store stacks pulse while the sparkle recalls a memory",
    "sound": {
      "preset": "chime",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "store",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "store",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 6.5c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3Z"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M11.5 4.7 12.04 5.96 13.3 6.5 12.04 7.04 11.5 8.3 10.96 7.04 9.7 6.5 10.96 5.96Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "agent-workflow",
    "pascal": "AgentWorkflow",
    "label": "Agent Workflow",
    "tags": [
      "ai",
      "agent",
      "workflow",
      "steps",
      "pipeline",
      "automation"
    ],
    "motionDesc": "Workflow steps light up in sequence as the agent moves through them",
    "sound": {
      "preset": "tick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "steps",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "flow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "steps",
        "stroke": [
          [
            "rect",
            {
              "x": 2.5,
              "y": 3,
              "width": "7",
              "height": 6,
              "rx": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 5,
              "cy": 6,
              "r": 0.7,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 7,
              "cy": 6,
              "r": 0.7,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "rect",
            {
              "x": 14.5,
              "y": 15,
              "width": "7",
              "height": 6,
              "rx": 1.8
            }
          ],
          [
            "path",
            {
              "d": "M16.6 18l1.2 1.2 2.2-2.4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "flow",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 6H17a2.5 2.5 0 0 1 2.5 2.5V12"
            }
          ],
          [
            "path",
            {
              "d": "M17.8 10.6l1.7 1.8 1.7-1.8"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 18H7a2.5 2.5 0 0 1-2.5-2.5V12"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "agent",
    "pascal": "Agent",
    "label": "Agent",
    "tags": [
      "ai",
      "bot",
      "assistant",
      "automation",
      "llm"
    ],
    "motionDesc": "Antenna wiggles with spring bounce, head tilts warmly, and visor eyes blink",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "antenna",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "rect",
            {
              "x": 4.5,
              "y": 6.5,
              "width": "15",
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "ai-chip",
    "pascal": "AiChip",
    "label": "AI Chip",
    "tags": [
      "ai",
      "chip",
      "npu",
      "accelerator",
      "hardware",
      "inference"
    ],
    "motionDesc": "Chip pins pulse outward while the AI sparkle glows",
    "sound": {
      "preset": "buzz",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "chip",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pins",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "chip",
        "stroke": [
          [
            "rect",
            {
              "x": 6,
              "y": 6,
              "width": "12",
              "height": 12,
              "rx": 2.6
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pins",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 6V3.2"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 6V3.2"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 18v2.8"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 18v2.8"
            }
          ],
          [
            "path",
            {
              "d": "M6 9.5H3.2"
            }
          ],
          [
            "path",
            {
              "d": "M6 14.5H3.2"
            }
          ],
          [
            "path",
            {
              "d": "M18 9.5h2.8"
            }
          ],
          [
            "path",
            {
              "d": "M18 14.5h2.8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M12 8.6 13.02 10.98 15.4 12 13.02 13.02 12 15.4 10.98 13.02 8.6 12 10.98 10.98Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "ai-code",
    "pascal": "AiCode",
    "label": "AI Code",
    "tags": [
      "ai",
      "code",
      "codegen",
      "programming",
      "assistant"
    ],
    "motionDesc": "Code brackets spread apart while the sparkle writes new code",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "brackets",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "brackets",
        "stroke": [
          [
            "path",
            {
              "d": "M8 6.5L3 12l5 5.5"
            }
          ],
          [
            "path",
            {
              "d": "M16 6.5l5 5.5-5 5.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.6 5.5l-3.2 13"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M19 2.2 19.6 3.6 21 4.2 19.6 4.8 19 6.2 18.4 4.8 17 4.2 18.4 3.6Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "ai-model",
    "pascal": "AiModel",
    "label": "AI Model",
    "tags": [
      "ai",
      "model",
      "cube",
      "weights",
      "machine learning"
    ],
    "motionDesc": "Isometric model cube pulses with inner core",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "cube",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "core",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cube",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 12l8-4.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 12L4 7.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 12v9"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "core",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "ai-search",
    "pascal": "AiSearch",
    "label": "AI Search",
    "tags": [
      "ai",
      "search",
      "answer",
      "semantic",
      "find"
    ],
    "motionDesc": "Magnifier glides while the AI sparkle inside twinkles",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "lens",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lens",
        "stroke": [
          [
            "circle",
            {
              "cx": 10.6,
              "cy": 10.6,
              "r": 7.4
            }
          ],
          [
            "path",
            {
              "d": "M16 16l5 5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M10.6 6.8 11.74 9.46 14.4 10.6 11.74 11.74 10.6 14.4 9.46 11.74 6.8 10.6 9.46 9.46Z"
            }
          ],
          [
            "path",
            {
              "d": "M15.6 4.8 16.02 5.78 17.0 6.2 16.02 6.62 15.6 7.6 15.18 6.62 14.2 6.2 15.18 5.78Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "ai-vision",
    "pascal": "AiVision",
    "label": "AI Vision",
    "tags": [
      "ai",
      "vision",
      "image",
      "multimodal",
      "detect",
      "eye"
    ],
    "motionDesc": "Scan corners lock on while the eye blinks and the sparkle twinkles",
    "sound": {
      "preset": "shutter",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "eye",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "frame",
        "stroke": [
          [
            "path",
            {
              "d": "M3 7.5V5a2 2 0 0 1 2-2h2.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 3H19a2 2 0 0 1 2 2v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M21 16.5V19a2 2 0 0 1-2 2h-2.5"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 21H5a2 2 0 0 1-2-2v-2.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "eye",
        "stroke": [
          [
            "path",
            {
              "d": "M5.6 12c1.8-3 4-4.4 6.4-4.4s4.6 1.4 6.4 4.4c-1.8 3-4 4.4-6.4 4.4S7.4 15 5.6 12Z"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 1.9
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M18.8 17.0 19.28 18.12 20.4 18.6 19.28 19.08 18.8 20.2 18.32 19.08 17.2 18.6 18.32 18.12Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "api-gateway",
    "pascal": "ApiGateway",
    "label": "API Gateway",
    "tags": [
      "api",
      "gateway",
      "route",
      "backend",
      "network"
    ],
    "motionDesc": "Requests route cleanly through central gateway hub",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "hub",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "routes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "hub",
        "stroke": [
          [
            "rect",
            {
              "x": 8,
              "y": 6,
              "width": "8",
              "height": 12,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "routes",
        "stroke": [
          [
            "path",
            {
              "d": "M3 9h5"
            }
          ],
          [
            "path",
            {
              "d": "M3 15h5"
            }
          ],
          [
            "path",
            {
              "d": "M16 12h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "api",
    "pascal": "Api",
    "label": "API",
    "tags": [
      "dev",
      "code",
      "endpoint",
      "rest",
      "integration"
    ],
    "motionDesc": "Angle brackets expand outward while the connected endpoint nodes pulse",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "left",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "right",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "autonomous-loop",
    "pascal": "AutonomousLoop",
    "label": "Autonomous Loop",
    "tags": [
      "ai",
      "agent",
      "autonomous",
      "loop",
      "iterate",
      "self-improving"
    ],
    "motionDesc": "Loop arrows spin continuously around the agent sparkle",
    "sound": {
      "preset": "swoosh",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "loop",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "loop",
        "stroke": [
          [
            "path",
            {
              "d": "M19.6 10.2A7.8 7.8 0 0 0 6.2 6.4L4.4 8.2"
            }
          ],
          [
            "path",
            {
              "d": "M4.4 4.2v4h4"
            }
          ],
          [
            "path",
            {
              "d": "M4.4 13.8a7.8 7.8 0 0 0 13.4 3.8l1.8-1.8"
            }
          ],
          [
            "path",
            {
              "d": "M19.6 19.8v-4h-4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M12 9 12.9 11.1 15 12 12.9 12.9 12 15 11.1 12.9 9 12 11.1 11.1Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "binary",
    "pascal": "Binary",
    "label": "Binary",
    "tags": [
      "binary",
      "bits",
      "zero",
      "one",
      "data"
    ],
    "motionDesc": "Binary digits toggle cleanly",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "zeros",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "ones",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "zeros",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 4.5,
              "width": "4.5",
              "height": 6,
              "rx": 2
            }
          ],
          [
            "rect",
            {
              "x": 14.5,
              "y": 13.5,
              "width": "4.5",
              "height": 6,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "ones",
        "stroke": [
          [
            "path",
            {
              "d": "M16.5 4.5v6"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 13.5v6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "braces",
    "pascal": "Braces",
    "label": "Braces",
    "tags": [
      "json",
      "object",
      "braces",
      "code",
      "syntax"
    ],
    "motionDesc": "Curly braces spring gently outward",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "left",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "right",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "left",
        "stroke": [
          [
            "path",
            {
              "d": "M9 4H7.5A1.5 1.5 0 0 0 6 5.5v4A2.5 2.5 0 0 1 3.5 12 2.5 2.5 0 0 1 6 14.5v4A1.5 1.5 0 0 0 7.5 20H9"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "right",
        "stroke": [
          [
            "path",
            {
              "d": "M15 4h1.5A1.5 1.5 0 0 1 18 5.5v4a2.5 2.5 0 0 0 2.5 2.5A2.5 2.5 0 0 0 18 14.5v4a1.5 1.5 0 0 1-1.5 1.5H15"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "branch-fork",
    "pascal": "BranchFork",
    "label": "Repo Fork",
    "tags": [
      "git",
      "fork",
      "repo",
      "open source"
    ],
    "motionDesc": "Two forks branch cleanly upward from base node",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "nodes",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "paths",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "nodes",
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
              "cx": 17,
              "cy": 6,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 18,
              "r": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "paths",
        "stroke": [
          [
            "path",
            {
              "d": "M7 8v2a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V8"
            }
          ],
          [
            "path",
            {
              "d": "M12 13v3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "bug",
    "pascal": "Bug",
    "label": "Bug",
    "tags": [
      "dev",
      "debug",
      "issue",
      "beetle",
      "testing"
    ],
    "motionDesc": "Left and right legs scuttle in alternating spring rhythm while antennae wiggle",
    "sound": {
      "preset": "buzz",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "head",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "body",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
      },
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 7.5,
              "y": 7.5,
              "width": "9",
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "chatbot",
    "pascal": "Chatbot",
    "label": "Chatbot",
    "tags": [
      "ai",
      "bot",
      "assistant",
      "chat",
      "llm",
      "agent"
    ],
    "motionDesc": "AI chatbot antenna blinks with a friendly sparkle",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "head",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "antenna",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "head",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 7.5,
              "width": "16",
              "height": 12,
              "rx": 3
            }
          ],
          [
            "circle",
            {
              "cx": 9.2,
              "cy": 13,
              "r": 1.2
            }
          ],
          [
            "circle",
            {
              "cx": 14.8,
              "cy": 13,
              "r": 1.2
            }
          ],
          [
            "path",
            {
              "d": "M9.5 16.5h5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "antenna",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7.5V4.5"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 3.5,
              "r": 1.2
            }
          ],
          [
            "path",
            {
              "d": "M2.5 12v3"
            }
          ],
          [
            "path",
            {
              "d": "M21.5 12v3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "ci-pipeline",
    "pascal": "CiPipeline",
    "label": "CI Pipeline",
    "tags": [
      "ci",
      "cd",
      "pipeline",
      "automation",
      "devops"
    ],
    "motionDesc": "Pipeline stages light up sequentially from left to right",
    "sound": {
      "preset": "chime",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "nodes",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "links",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "nodes",
        "stroke": [
          [
            "circle",
            {
              "cx": 5.5,
              "cy": 12,
              "r": 2.2
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2.2
            }
          ],
          [
            "circle",
            {
              "cx": 18.5,
              "cy": 12,
              "r": 2.2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "links",
        "stroke": [
          [
            "path",
            {
              "d": "M7.7 12h2.1"
            }
          ],
          [
            "path",
            {
              "d": "M14.2 12h2.1"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "cloud-download",
    "pascal": "CloudDownload",
    "label": "Cloud Download",
    "tags": [
      "cloud",
      "download",
      "pull",
      "sync"
    ],
    "motionDesc": "Download arrow drops cleanly from the cloud",
    "sound": {
      "preset": "swoosh",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 15.5h11a3.5 3.5 0 0 0 .5-6.9A5 5 0 0 0 7.8 7.2a3.5 3.5 0 0 0-1.3 8.3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12v7"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 16.5L12 19l2.5-2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "cloud-sync",
    "pascal": "CloudSync",
    "label": "Cloud Sync",
    "tags": [
      "cloud",
      "sync",
      "backup",
      "network"
    ],
    "motionDesc": "Cloud silhouette floats above rotating sync arrows",
    "sound": {
      "preset": "whoosh",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "sync",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M7 16h10.5a3.5 3.5 0 0 0 .5-6.9A5 5 0 0 0 8 7.6 3.5 3.5 0 0 0 7 16Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "sync",
        "stroke": [
          [
            "path",
            {
              "d": "M10 15l2-2 2 2"
            }
          ],
          [
            "path",
            {
              "d": "M12 13v6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "cloud-upload",
    "pascal": "CloudUpload",
    "label": "Cloud Upload",
    "tags": [
      "cloud",
      "upload",
      "deploy",
      "push"
    ],
    "motionDesc": "Upload arrow lifts smoothly into the cloud",
    "sound": {
      "preset": "whoosh",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 15.5h11a3.5 3.5 0 0 0 .5-6.9A5 5 0 0 0 7.8 7.2a3.5 3.5 0 0 0-1.3 8.3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M12 19v-7"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 14.5L12 12l2.5 2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "code-brackets",
    "pascal": "CodeBrackets",
    "label": "Code Brackets",
    "tags": [
      "code",
      "html",
      "xml",
      "developer",
      "syntax"
    ],
    "motionDesc": "Angle brackets expand outward around slash",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "brackets",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "slash",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "brackets",
        "stroke": [
          [
            "path",
            {
              "d": "M8 7l-5 5 5 5"
            }
          ],
          [
            "path",
            {
              "d": "M16 7l5 5-5 5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "slash",
        "stroke": [
          [
            "path",
            {
              "d": "M13.5 5.5l-3 13"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "code-diff",
    "pascal": "CodeDiff",
    "label": "Code Diff",
    "tags": [
      "dev",
      "git",
      "diff",
      "patch",
      "review",
      "changes"
    ],
    "motionDesc": "Code diff markers snap crisply into view",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "file",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "marks",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "file",
        "stroke": [
          [
            "rect",
            {
              "x": 4.5,
              "y": 3.5,
              "width": "15",
              "height": 17,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "marks",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7v4.5"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 9.25h4.5"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 15.5h4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "code-file",
    "pascal": "CodeFile",
    "label": "Code File",
    "tags": [
      "file",
      "source",
      "script",
      "code"
    ],
    "motionDesc": "Source code chevrons pulse inside document page",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "page",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "code",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "page",
        "stroke": [
          [
            "path",
            {
              "d": "M6 3h8l4 4v14H6V3Z"
            }
          ],
          [
            "path",
            {
              "d": "M14 3v4h4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "code",
        "stroke": [
          [
            "path",
            {
              "d": "M10 12l-2 2 2 2"
            }
          ],
          [
            "path",
            {
              "d": "M14 12l2 2-2 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "command-key",
    "pascal": "CommandKey",
    "label": "Command Key",
    "tags": [
      "dev",
      "shortcut",
      "mac",
      "cmd",
      "keyboard",
      "hotkey"
    ],
    "motionDesc": "Command key clover snaps with a crisp click",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "core",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "loops",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "core",
        "stroke": [
          [
            "rect",
            {
              "x": 9,
              "y": 9,
              "width": "6",
              "height": 6
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "loops",
        "stroke": [
          [
            "path",
            {
              "d": "M9 9H6.5a2.5 2.5 0 1 1 2.5-2.5V9Z"
            }
          ],
          [
            "path",
            {
              "d": "M15 9h2.5A2.5 2.5 0 1 0 15 6.5V9Z"
            }
          ],
          [
            "path",
            {
              "d": "M9 15H6.5A2.5 2.5 0 1 0 9 17.5V15Z"
            }
          ],
          [
            "path",
            {
              "d": "M15 15h2.5a2.5 2.5 0 1 1-2.5 2.5V15Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "compiler",
    "pascal": "Compiler",
    "label": "Compiler",
    "tags": [
      "dev",
      "build",
      "transpile",
      "codegen",
      "engine",
      "compile"
    ],
    "motionDesc": "Compiler core spins steadily while building",
    "sound": {
      "preset": "tick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "brackets",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "core",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "brackets",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 6.5L3 12l4.5 5.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 6.5L21 12l-4.5 5.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "core",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 3
            }
          ],
          [
            "path",
            {
              "d": "M12 7v2"
            }
          ],
          [
            "path",
            {
              "d": "M12 15v2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "container",
    "pascal": "Container",
    "label": "Container",
    "tags": [
      "docker",
      "container",
      "devops",
      "box",
      "cloud"
    ],
    "motionDesc": "Container blocks stack neatly inside shipping frame",
    "sound": {
      "preset": "wood",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bars",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "y": 6,
              "width": "18",
              "height": 12,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M9 6v12"
            }
          ],
          [
            "path",
            {
              "d": "M15 6v12"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bars",
        "stroke": [
          [
            "path",
            {
              "d": "M3 12h18"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "cpu",
    "pascal": "Cpu",
    "label": "CPU",
    "tags": [
      "cpu",
      "processor",
      "chip",
      "hardware",
      "compute"
    ],
    "motionDesc": "Processor die glows inside pinned package",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "body",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pins",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 6,
              "y": 6,
              "width": "12",
              "height": 12,
              "rx": 2
            }
          ],
          [
            "rect",
            {
              "x": 9.5,
              "y": 9.5,
              "width": "5",
              "height": 5,
              "rx": 0.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pins",
        "stroke": [
          [
            "path",
            {
              "d": "M9 3v3"
            }
          ],
          [
            "path",
            {
              "d": "M15 3v3"
            }
          ],
          [
            "path",
            {
              "d": "M9 18v3"
            }
          ],
          [
            "path",
            {
              "d": "M15 18v3"
            }
          ],
          [
            "path",
            {
              "d": "M3 9h3"
            }
          ],
          [
            "path",
            {
              "d": "M3 15h3"
            }
          ],
          [
            "path",
            {
              "d": "M18 9h3"
            }
          ],
          [
            "path",
            {
              "d": "M18 15h3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "cron-job",
    "pascal": "CronJob",
    "label": "Cron Job",
    "tags": [
      "dev",
      "schedule",
      "timer",
      "automation",
      "recurring",
      "cron"
    ],
    "motionDesc": "Scheduled cron hand ticks around the cycle",
    "sound": {
      "preset": "tick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "ring",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "hands",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "ring",
        "stroke": [
          [
            "path",
            {
              "d": "M20 12a8 8 0 1 1-2.5-5.8L20 8.5"
            }
          ],
          [
            "path",
            {
              "d": "M20 4.5v4h-4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "hands",
        "stroke": [
          [
            "path",
            {
              "d": "M12 8v4l2.8 1.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "cursor-pointer",
    "pascal": "CursorPointer",
    "label": "Cursor Pointer",
    "tags": [
      "dev",
      "mouse",
      "click",
      "select",
      "pointer",
      "ide"
    ],
    "motionDesc": "Pointer cursor flicks on click",
    "sound": {
      "preset": "flick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "arrow",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M5 4l5.2 15.5 2.6-5.2 5.2-2.6L5 4Z"
            }
          ],
          [
            "path",
            {
              "d": "M13 13l5.5 5.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M17.5 4.5l1.5 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M19.5 8.5h1.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "dashboard-grid",
    "pascal": "DashboardGrid",
    "label": "Dashboard Grid",
    "tags": [
      "dev",
      "bento",
      "analytics",
      "panels",
      "admin",
      "metrics"
    ],
    "motionDesc": "Bento dashboard tiles snap cleanly into place",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "main",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cards",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "main",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 3.5,
              "width": "8",
              "height": 10,
              "rx": 1.6
            }
          ],
          [
            "rect",
            {
              "x": 13.5,
              "y": 10.5,
              "width": "7",
              "height": 10,
              "rx": 1.6
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cards",
        "stroke": [
          [
            "rect",
            {
              "x": 13.5,
              "y": 3.5,
              "width": "7",
              "height": 5,
              "rx": 1.4
            }
          ],
          [
            "rect",
            {
              "x": 3.5,
              "y": 15.5,
              "width": "8",
              "height": 5,
              "rx": 1.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "data-stream",
    "pascal": "DataStream",
    "label": "Data Stream",
    "tags": [
      "dev",
      "kafka",
      "streaming",
      "realtime",
      "events",
      "pipeline"
    ],
    "motionDesc": "Streaming data packets glide rapidly across lanes",
    "sound": {
      "preset": "whoosh",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "lanes",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "packets",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lanes",
        "stroke": [
          [
            "path",
            {
              "d": "M3 7h6"
            }
          ],
          [
            "path",
            {
              "d": "M15 7h6"
            }
          ],
          [
            "path",
            {
              "d": "M3 12h4"
            }
          ],
          [
            "path",
            {
              "d": "M13 12h8"
            }
          ],
          [
            "path",
            {
              "d": "M3 17h9"
            }
          ],
          [
            "path",
            {
              "d": "M18 17h3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "packets",
        "stroke": [
          [
            "rect",
            {
              "x": 9,
              "y": 5.5,
              "width": "6",
              "height": 3,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 7,
              "y": 10.5,
              "width": "6",
              "height": 3,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 12,
              "y": 15.5,
              "width": "6",
              "height": 3,
              "rx": 1.5
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "database",
    "pascal": "Database",
    "label": "Database",
    "tags": [
      "dev",
      "storage",
      "sql",
      "data",
      "cloud"
    ],
    "motionDesc": "Cylinder tiers compress and rebound sequentially like a live write/read pulse",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "top",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "walls",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "debug-step",
    "pascal": "DebugStep",
    "label": "Debug Step",
    "tags": [
      "debug",
      "step over",
      "breakpoint",
      "dev"
    ],
    "motionDesc": "Execution pointer arcs cleanly over breakpoint",
    "sound": {
      "preset": "tick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "arc",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arc",
        "stroke": [
          [
            "path",
            {
              "d": "M5 14a7 7 0 0 1 13-2"
            }
          ],
          [
            "path",
            {
              "d": "M15 12h3.5V8.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 17.5,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "dependency-tree",
    "pascal": "DependencyTree",
    "label": "Dependency Tree",
    "tags": [
      "dev",
      "npm",
      "packages",
      "graph",
      "tree",
      "modules"
    ],
    "motionDesc": "Package dependency nodes pop into hierarchy",
    "sound": {
      "preset": "pop",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "nodes",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "links",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "nodes",
        "stroke": [
          [
            "rect",
            {
              "x": 9.5,
              "y": 3.5,
              "width": "5",
              "height": 4,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 3.5,
              "y": 16.5,
              "width": "5",
              "height": 4,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 9.5,
              "y": 16.5,
              "width": "5",
              "height": 4,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 15.5,
              "y": 16.5,
              "width": "5",
              "height": 4,
              "rx": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "links",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7.5v9"
            }
          ],
          [
            "path",
            {
              "d": "M6 16.5V12h12v4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "deploy",
    "pascal": "Deploy",
    "label": "Deploy",
    "tags": [
      "dev",
      "rocket",
      "launch",
      "ship",
      "release"
    ],
    "motionDesc": "Rocket launches diagonally up-right, exhaust flame flares, and springs back",
    "sound": {
      "preset": "whoosh",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "rocket",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "flame",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "diff-split",
    "pascal": "DiffSplit",
    "label": "Split Diff",
    "tags": [
      "dev",
      "compare",
      "side-by-side",
      "review",
      "merge",
      "panes"
    ],
    "motionDesc": "Side by side code panes snap into comparison",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "panes",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lines",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "panes",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 4,
              "width": "7.5",
              "height": 16,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 13.5,
              "y": 4,
              "width": "7.5",
              "height": 16,
              "rx": 1.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lines",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 8.5h2.5"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 12h2.5"
            }
          ],
          [
            "path",
            {
              "d": "M16 8.5h2.5"
            }
          ],
          [
            "path",
            {
              "d": "M16 12h2.5"
            }
          ],
          [
            "path",
            {
              "d": "M16 15.5h2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "dns-record",
    "pascal": "DnsRecord",
    "label": "DNS Record",
    "tags": [
      "dev",
      "domain",
      "dns",
      "network",
      "ip",
      "routing"
    ],
    "motionDesc": "DNS lookup record pings back cleanly",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "card",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "nodes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "card",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 4,
              "width": "17",
              "height": 8,
              "rx": 1.8
            }
          ],
          [
            "path",
            {
              "d": "M7 8h4"
            }
          ],
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 8,
              "r": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "nodes",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12v4"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 16h11"
            }
          ],
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 18.5,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 18.5,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "docker-whale",
    "pascal": "DockerWhale",
    "label": "Container Ship",
    "tags": [
      "dev",
      "docker",
      "containers",
      "devops",
      "ship",
      "deploy"
    ],
    "motionDesc": "Container carrier rocks gently on deployment waves",
    "sound": {
      "preset": "water",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "hull",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "boxes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "hull",
        "stroke": [
          [
            "path",
            {
              "d": "M3 13.5h15.5c1.5 0 2.5-1 2.5-2.5-.8.2-1.8.2-2.2-.8-.8 1-1.5 1.3-2.5 1.3H3v2c0 3.2 2.8 5.5 7 5.5 4.5 0 7.5-2 8.8-5.5"
            }
          ],
          [
            "circle",
            {
              "cx": 7,
              "cy": 16,
              "r": 0.7
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "boxes",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 8,
              "width": "3",
              "height": 3,
              "rx": 0.4
            }
          ],
          [
            "rect",
            {
              "x": 8.8,
              "y": 8,
              "width": "3",
              "height": 3,
              "rx": 0.4
            }
          ],
          [
            "rect",
            {
              "x": 12.6,
              "y": 8,
              "width": "3",
              "height": 3,
              "rx": 0.4
            }
          ],
          [
            "rect",
            {
              "x": 8.8,
              "y": 4.5,
              "width": "3",
              "height": 3,
              "rx": 0.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "edge-function",
    "pascal": "EdgeFunction",
    "label": "Edge Function",
    "tags": [
      "dev",
      "cloud",
      "serverless",
      "lightning",
      "edge"
    ],
    "motionDesc": "Edge lightning bolt strikes downward with snappy flash while the globe pulses",
    "sound": {
      "preset": "zip",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "globe",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bolt",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "embedding-vec",
    "pascal": "EmbeddingVec",
    "label": "Embedding Vector",
    "tags": [
      "ai",
      "vector",
      "embeddings",
      "rag",
      "ml",
      "dimensions"
    ],
    "motionDesc": "Embedding vector arrow sparkles in 3D space",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "axes",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "vector",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "axes",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12V3.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 12L4 17"
            }
          ],
          [
            "path",
            {
              "d": "M12 12l8 5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "vector",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12l5.5-5.5"
            }
          ],
          [
            "circle",
            {
              "cx": 18,
              "cy": 6,
              "r": 1.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "env-vars",
    "pascal": "EnvVars",
    "label": "Env Variables",
    "tags": [
      "dev",
      "dotenv",
      "secrets",
      "config",
      "keys",
      "environment"
    ],
    "motionDesc": "Environment secrets lock securely in place",
    "sound": {
      "preset": "lock",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "box",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "key",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "box",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 5,
              "width": "17",
              "height": 14,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M6.8 9.5h4.2"
            }
          ],
          [
            "path",
            {
              "d": "M6.8 14.5h3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "key",
        "stroke": [
          [
            "circle",
            {
              "cx": 15,
              "cy": 11.5,
              "r": 2
            }
          ],
          [
            "path",
            {
              "d": "M15 13.5v2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "error-stack",
    "pascal": "ErrorStack",
    "label": "Error Stack",
    "tags": [
      "dev",
      "exception",
      "trace",
      "crash",
      "debug",
      "stack"
    ],
    "motionDesc": "Stack trace layers buzz on uncaught error",
    "sound": {
      "preset": "buzz",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "layers",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "alert",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "layers",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4L3.5 8.5 12 13l8.5-4.5L12 4Z"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 13l8.5 4.5 8.5-4.5"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 17.5L12 21l8.5-3.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "alert",
        "stroke": [
          [
            "path",
            {
              "d": "M12 6.8v2.2"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 10.8,
              "r": 0.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "feature-flag",
    "pascal": "FeatureFlag",
    "label": "Feature Flag",
    "tags": [
      "dev",
      "toggle",
      "experiment",
      "rollout",
      "ab-test",
      "flags"
    ],
    "motionDesc": "Feature flag switch zips smoothly to enabled",
    "sound": {
      "preset": "zip",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "track",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "knob",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "track",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 7.5,
              "width": "18",
              "height": 9,
              "rx": 4.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "knob",
        "stroke": [
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 12,
              "r": 2.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "firewall",
    "pascal": "Firewall",
    "label": "Firewall",
    "tags": [
      "dev",
      "security",
      "network",
      "waf",
      "defense",
      "block"
    ],
    "motionDesc": "Network firewall locks tight against threats",
    "sound": {
      "preset": "lock",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "wall",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "shield",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "wall",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 4.5,
              "width": "17",
              "height": 15,
              "rx": 1.8
            }
          ],
          [
            "path",
            {
              "d": "M3.5 9.5h17"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 14.5h17"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 4.5v5"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 9.5v5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 14.5v5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "shield",
        "stroke": [
          [
            "path",
            {
              "d": "M15.5 4.5v5"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 14.5v5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "function-call",
    "pascal": "FunctionCall",
    "label": "Function Call",
    "tags": [
      "ai",
      "agent",
      "function-call",
      "invoke",
      "arguments"
    ],
    "motionDesc": "Call arrow slides into the function brackets and the argument dots blink",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "brackets",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "args",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "brackets",
        "stroke": [
          [
            "path",
            {
              "d": "M8.6 4.5C6 6.6 5 9.2 5 12s1 5.4 3.6 7.5"
            }
          ],
          [
            "path",
            {
              "d": "M15.4 4.5c2.6 2.1 3.6 4.7 3.6 7.5s-1 5.4-3.6 7.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "args",
        "stroke": [
          [
            "path",
            {
              "d": "M2.2 12h6.2"
            }
          ],
          [
            "path",
            {
              "d": "M6.6 10.2L8.4 12l-1.8 1.8"
            }
          ],
          [
            "circle",
            {
              "cx": 10.6,
              "cy": 12,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 13.4,
              "cy": 12,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "function-fn",
    "pascal": "FunctionFn",
    "label": "Function",
    "tags": [
      "dev",
      "lambda",
      "serverless",
      "math",
      "code",
      "fn"
    ],
    "motionDesc": "Serverless function clicks cleanly on invoke",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "f-curve",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "x-mark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "f-curve",
        "stroke": [
          [
            "path",
            {
              "d": "M12.5 5A2.5 2.5 0 0 0 10 7.5v9A2.5 2.5 0 0 1 7.5 19H6"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 11h6"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "x-mark",
        "stroke": [
          [
            "path",
            {
              "d": "M14.5 10.5l4.5 6"
            }
          ],
          [
            "path",
            {
              "d": "M19 10.5l-4.5 6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "git-branch",
    "pascal": "GitBranch",
    "label": "Git Branch",
    "tags": [
      "dev",
      "git",
      "vcs",
      "branch",
      "code"
    ],
    "motionDesc": "Branch path draws itself dynamically while the branch commit node pops",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "main",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "curve",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "git-commit",
    "pascal": "GitCommit",
    "label": "Git Commit",
    "tags": [
      "git",
      "commit",
      "history",
      "code",
      "dev"
    ],
    "motionDesc": "Commit node pulses along the timeline",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "line",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "node",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "line",
        "stroke": [
          [
            "path",
            {
              "d": "M3 12h6"
            }
          ],
          [
            "path",
            {
              "d": "M15 12h6"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "node",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 3
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "git-merge",
    "pascal": "GitMerge",
    "label": "Git Merge",
    "tags": [
      "git",
      "merge",
      "version control",
      "code",
      "dev"
    ],
    "motionDesc": "Secondary branch merges smoothly into main trunk",
    "sound": {
      "preset": "chime",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "trunk",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "branch",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "trunk",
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
        "fill": []
      },
      {
        "part": "branch",
        "stroke": [
          [
            "circle",
            {
              "cx": 17,
              "cy": 14,
              "r": 2
            }
          ],
          [
            "path",
            {
              "d": "M7 8c0 4 3 6 8 6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "git-stash",
    "pascal": "GitStash",
    "label": "Git Stash",
    "tags": [
      "dev",
      "git",
      "stash",
      "shelve",
      "save",
      "vcs"
    ],
    "motionDesc": "Changes snap neatly down into the git stash",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "tray",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tray",
        "stroke": [
          [
            "path",
            {
              "d": "M4 13.5v4.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4.5H4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4v7.5"
            }
          ],
          [
            "path",
            {
              "d": "M8.8 8.5L12 11.7l3.2-3.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "git-tag",
    "pascal": "GitTag",
    "label": "Git Release Tag",
    "tags": [
      "dev",
      "git",
      "release",
      "version",
      "semver",
      "tag"
    ],
    "motionDesc": "Release version tag snaps onto the commit",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "tag",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tag",
        "stroke": [
          [
            "path",
            {
              "d": "M4 11.5V5.5A1.5 1.5 0 0 1 5.5 4h6l8.5 8.5a1.5 1.5 0 0 1 0 2.1l-5.4 5.4a1.5 1.5 0 0 1-2.1 0L4 11.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 8.5,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "gpu-card",
    "pascal": "GpuCard",
    "label": "GPU Card",
    "tags": [
      "gpu",
      "compute",
      "cuda",
      "hardware",
      "ai"
    ],
    "motionDesc": "Dual GPU cooling fans spin inside the card shroud",
    "sound": {
      "preset": "zip",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "shroud",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "fans",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shroud",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 6,
              "width": "18",
              "height": 11,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M6 17v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M11 17v2.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "fans",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 11.5,
              "r": 2.3
            }
          ],
          [
            "circle",
            {
              "cx": 15.5,
              "cy": 11.5,
              "r": 2.3
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "graphql-hex",
    "pascal": "GraphqlHex",
    "label": "GraphQL Schema",
    "tags": [
      "dev",
      "graphql",
      "api",
      "query",
      "schema",
      "graph"
    ],
    "motionDesc": "GraphQL query nodes ping across the hexagon",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "hex",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "nodes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "hex",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.8l7.2 4.1v8.2L12 20.2l-7.2-4.1V7.9L12 3.8Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 3.8l7.2 12.3H4.8L12 3.8Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "nodes",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 3.8,
              "r": 1.2
            }
          ],
          [
            "circle",
            {
              "cx": 19.2,
              "cy": 16.1,
              "r": 1.2
            }
          ],
          [
            "circle",
            {
              "cx": 4.8,
              "cy": 16.1,
              "r": 1.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "guardrail-ai",
    "pascal": "GuardrailAi",
    "label": "Guardrail AI",
    "tags": [
      "ai",
      "guardrail",
      "safety",
      "shield",
      "policy",
      "moderation"
    ],
    "motionDesc": "Shield braces firmly while the AI sparkle inside pulses safely",
    "sound": {
      "preset": "lock",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "shield",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shield",
        "stroke": [
          [
            "path",
            {
              "d": "M12 2.8l7.5 2.8v5.6c0 4.6-3.1 8.2-7.5 9.9-4.4-1.7-7.5-5.3-7.5-9.9V5.6Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7.8 13.2 10.6 16 11.8 13.2 13.0 12 15.8 10.8 13.0 8 11.8 10.8 10.6Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "hard-drive",
    "pascal": "HardDrive",
    "label": "Hard Drive",
    "tags": [
      "storage",
      "disk",
      "ssd",
      "drive",
      "hardware"
    ],
    "motionDesc": "Drive activity LED pulses cleanly",
    "sound": {
      "preset": "tick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "case",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "led",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "case",
        "stroke": [
          [
            "path",
            {
              "d": "M4 13l2-7h12l2 7v6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-6Z"
            }
          ],
          [
            "path",
            {
              "d": "M4 13h16"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "led",
        "stroke": [
          [
            "circle",
            {
              "cx": 8,
              "cy": 16.5,
              "r": 0.9
            }
          ],
          [
            "path",
            {
              "d": "M13 16.5h4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "heatmap",
    "pascal": "Heatmap",
    "label": "Activity Heatmap",
    "tags": [
      "dev",
      "github",
      "contributions",
      "grid",
      "analytics",
      "matrix"
    ],
    "motionDesc": "Contribution heatmap cells pop across the grid",
    "sound": {
      "preset": "pop",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "cells-a",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cells-b",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cells-a",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 3.5,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 16,
              "y": 3.5,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 9.75,
              "y": 9.75,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 3.5,
              "y": 16,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cells-b",
        "stroke": [
          [
            "rect",
            {
              "x": 9.75,
              "y": 3.5,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 3.5,
              "y": 9.75,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 16,
              "y": 9.75,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 9.75,
              "y": 16,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 16,
              "y": 16,
              "width": "4.5",
              "height": 4.5,
              "rx": 1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "http-route",
    "pascal": "HttpRoute",
    "label": "HTTP Route",
    "tags": [
      "dev",
      "endpoint",
      "rest",
      "url",
      "router",
      "path"
    ],
    "motionDesc": "HTTP endpoint pill pings on request",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "pill",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "slash",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pill",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 6.5,
              "width": "18",
              "height": 11,
              "rx": 5.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "slash",
        "stroke": [
          [
            "path",
            {
              "d": "M10.5 15L13.5 9"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 10.5L6 12l1.5 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 10.5L18 12l-1.5 1.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "ide-window",
    "pascal": "IdeWindow",
    "label": "IDE Window",
    "tags": [
      "dev",
      "editor",
      "vscode",
      "cursor",
      "workspace",
      "code"
    ],
    "motionDesc": "IDE workspace clicks smoothly into focus",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "code",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "y": 4,
              "width": "18",
              "height": 16,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M3 8.5h18"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 8.5V20"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "code",
        "stroke": [
          [
            "path",
            {
              "d": "M11.5 12h6"
            }
          ],
          [
            "path",
            {
              "d": "M11.5 15.5h4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "json-file",
    "pascal": "JsonFile",
    "label": "JSON File",
    "tags": [
      "dev",
      "json",
      "data",
      "config",
      "document",
      "schema"
    ],
    "motionDesc": "JSON config document rustles neatly",
    "sound": {
      "preset": "crumple",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "doc",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "braces",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "doc",
        "stroke": [
          [
            "path",
            {
              "d": "M6 3.5h8.5L19 8v12.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z"
            }
          ],
          [
            "path",
            {
              "d": "M14 3.5V8h5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "braces",
        "stroke": [
          [
            "path",
            {
              "d": "M10 11.5c-1 0-1 .8-1 1.5s-.8 1-1 1c.2 0 1 .3 1 1s0 1.5 1 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M14 11.5c1 0 1 .8 1 1.5s.8 1 1 1c-.2 0-1 .3-1 1s0 1.5-1 1.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "jwt-badge",
    "pascal": "JwtBadge",
    "label": "JWT Token",
    "tags": [
      "dev",
      "auth",
      "jwt",
      "security",
      "session",
      "token"
    ],
    "motionDesc": "Signed JWT starburst locks verified",
    "sound": {
      "preset": "lock",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "rays",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "core",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "rays",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5v17"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12h17"
            }
          ],
          [
            "path",
            {
              "d": "M6 6l12 12"
            }
          ],
          [
            "path",
            {
              "d": "M18 6L6 18"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "core",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 3.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "key-api",
    "pascal": "KeyApi",
    "label": "API Key",
    "tags": [
      "key",
      "secret",
      "auth",
      "token",
      "security"
    ],
    "motionDesc": "API key turns crisply to unlock access",
    "sound": {
      "preset": "lock",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "bow",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "blade",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bow",
        "stroke": [
          [
            "circle",
            {
              "cx": 8,
              "cy": 12,
              "r": 4
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "blade",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12h8"
            }
          ],
          [
            "path",
            {
              "d": "M17 12v3"
            }
          ],
          [
            "path",
            {
              "d": "M20 12v2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "knowledge-base",
    "pascal": "KnowledgeBase",
    "label": "Knowledge Base",
    "tags": [
      "ai",
      "knowledge",
      "memory",
      "library",
      "documents",
      "rag"
    ],
    "motionDesc": "Books lift slightly while the sparkle of learned knowledge twinkles",
    "sound": {
      "preset": "chime",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "books",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "books",
        "stroke": [
          [
            "path",
            {
              "d": "M4 4.5h3.6v14H4Z"
            }
          ],
          [
            "path",
            {
              "d": "M9 4.5h3.6v14H9Z"
            }
          ],
          [
            "path",
            {
              "d": "M14.4 5.4l3.3-.9 3 12.6-3.3 .9Z"
            }
          ],
          [
            "path",
            {
              "d": "M4 8h3.6"
            }
          ],
          [
            "path",
            {
              "d": "M9 15h3.6"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M18.8 2.2 19.46 3.74 21.0 4.4 19.46 5.06 18.8 6.6 18.14 5.06 16.6 4.4 18.14 3.74Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "llm-sparkles",
    "pascal": "LlmSparkles",
    "label": "LLM Sparkles",
    "tags": [
      "ai",
      "llm",
      "magic",
      "generate",
      "stars"
    ],
    "motionDesc": "Main star rotates and scales while the two companion sparkles twinkle in sequence",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "main",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "s1",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "load-balancer",
    "pascal": "LoadBalancer",
    "label": "Load Balancer",
    "tags": [
      "dev",
      "infra",
      "traffic",
      "scale",
      "cloud",
      "proxy"
    ],
    "motionDesc": "Traffic splits evenly across backend nodes",
    "sound": {
      "preset": "swoosh",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "routes",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "nodes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "routes",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 12h11"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 12L17 6.5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 12L17 17.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "nodes",
        "stroke": [
          [
            "circle",
            {
              "cx": 5,
              "cy": 12,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 18.5,
              "cy": 6,
              "r": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 18.5,
              "cy": 12,
              "r": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 18.5,
              "cy": 18,
              "r": 1.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "logs",
    "pascal": "Logs",
    "label": "Logs",
    "tags": [
      "logs",
      "stdout",
      "console",
      "trace",
      "debug"
    ],
    "motionDesc": "Log stream lines scroll smoothly",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lines",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "frame",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "16",
              "height": 16,
              "rx": 2.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lines",
        "stroke": [
          [
            "path",
            {
              "d": "M8 9h8"
            }
          ],
          [
            "path",
            {
              "d": "M8 12.5h6"
            }
          ],
          [
            "path",
            {
              "d": "M8 16h4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "markdown-doc",
    "pascal": "MarkdownDoc",
    "label": "Markdown Doc",
    "tags": [
      "dev",
      "markdown",
      "readme",
      "docs",
      "write",
      "md"
    ],
    "motionDesc": "Markdown document rustles open cleanly",
    "sound": {
      "preset": "crumple",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "glyph",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "y": 5.5,
              "width": "18",
              "height": 13,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "glyph",
        "stroke": [
          [
            "path",
            {
              "d": "M6 15V9l2.5 3 2.5-3v6"
            }
          ],
          [
            "path",
            {
              "d": "M16 9v6"
            }
          ],
          [
            "path",
            {
              "d": "M14 13l2 2 2-2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "mcp-connector",
    "pascal": "McpConnector",
    "label": "MCP Connector",
    "tags": [
      "ai",
      "mcp",
      "connector",
      "protocol",
      "integration",
      "server"
    ],
    "motionDesc": "Plug slides into the socket to connect and the sparkle confirms the link",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "plug",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "socket",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "plug",
        "stroke": [
          [
            "path",
            {
              "d": "M3 9.2h5.2v5.6H3Z"
            }
          ],
          [
            "path",
            {
              "d": "M8.2 12h2.2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "socket",
        "stroke": [
          [
            "path",
            {
              "d": "M21 7.2h-5.4a4.8 4.8 0 0 0 0 9.6H21Z"
            }
          ],
          [
            "path",
            {
              "d": "M13.2 12h2.6"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M18.6 2.4 19.14 3.66 20.4 4.2 19.14 4.74 18.6 6.0 18.06 4.74 16.8 4.2 18.06 3.66Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "memory-ram",
    "pascal": "MemoryRam",
    "label": "Memory RAM",
    "tags": [
      "ram",
      "memory",
      "hardware",
      "sticks"
    ],
    "motionDesc": "Memory module slots click firmly into place",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "stick",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pins",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "stick",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 7,
              "width": "18",
              "height": 9,
              "rx": 1.5
            }
          ],
          [
            "path",
            {
              "d": "M7 10v3"
            }
          ],
          [
            "path",
            {
              "d": "M12 10v3"
            }
          ],
          [
            "path",
            {
              "d": "M17 10v3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pins",
        "stroke": [
          [
            "path",
            {
              "d": "M6 16v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M10 16v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M14 16v2.5"
            }
          ],
          [
            "path",
            {
              "d": "M18 16v2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "metrics-pulse",
    "pascal": "MetricsPulse",
    "label": "Metrics Pulse",
    "tags": [
      "metrics",
      "telemetry",
      "activity",
      "health",
      "monitor"
    ],
    "motionDesc": "Telemetry waveform sweeps briskly across",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "pulse",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pulse",
        "stroke": [
          [
            "path",
            {
              "d": "M3 12h4l2.5-6 4 12 2.5-6h5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 19.5,
              "cy": 12,
              "r": 1.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "microservice",
    "pascal": "Microservice",
    "label": "Microservice",
    "tags": [
      "dev",
      "architecture",
      "pods",
      "services",
      "cloud",
      "modular"
    ],
    "motionDesc": "Modular service pods pop neatly together",
    "sound": {
      "preset": "pop",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "pod-a",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pod-b",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pod-a",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5l4 2.3v4.4L12 12.5 8 10.2V5.8L12 3.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pod-b",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 11.5l4 2.3v4.4l-4 2.3-4-2.3v-4.4l4-2.3Z"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 11.5l4 2.3v4.4l-4 2.3-4-2.3v-4.4l4-2.3Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "model-weights",
    "pascal": "ModelWeights",
    "label": "Model Weights",
    "tags": [
      "ai",
      "ml",
      "weights",
      "tensor",
      "matrix",
      "training"
    ],
    "motionDesc": "Neural model weights shimmer across the tensor",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "grid",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "nodes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "grid",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 6.5l11 5.5-11 5.5"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 6.5v11"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 6.5v11"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 12h11"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "nodes",
        "stroke": [
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 6.5,
              "r": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 17.5,
              "r": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 6.5,
              "r": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 12,
              "r": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 17.5,
              "r": 1.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "multi-agent",
    "pascal": "MultiAgent",
    "label": "Multi Agent",
    "tags": [
      "ai",
      "agents",
      "multi-agent",
      "swarm",
      "collaboration"
    ],
    "motionDesc": "Three agent heads bob in turn while the links pulse between them",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "agents",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "links",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "agents",
        "stroke": [
          [
            "rect",
            {
              "x": 8.8,
              "y": 3.4000000000000004,
              "width": "6.4",
              "height": 5.2,
              "rx": 1.6
            }
          ],
          [
            "path",
            {
              "d": "M12 3.4000000000000004V2.4000000000000004"
            }
          ],
          [
            "circle",
            {
              "cx": 10.7,
              "cy": 6,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 13.3,
              "cy": 6,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "rect",
            {
              "x": 2.8,
              "y": 14.399999999999999,
              "width": "6.4",
              "height": 5.2,
              "rx": 1.6
            }
          ],
          [
            "path",
            {
              "d": "M6 14.399999999999999V13.399999999999999"
            }
          ],
          [
            "circle",
            {
              "cx": 4.7,
              "cy": 17,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 7.3,
              "cy": 17,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "rect",
            {
              "x": 14.8,
              "y": 14.399999999999999,
              "width": "6.4",
              "height": 5.2,
              "rx": 1.6
            }
          ],
          [
            "path",
            {
              "d": "M18 14.399999999999999V13.399999999999999"
            }
          ],
          [
            "circle",
            {
              "cx": 16.7,
              "cy": 17,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ],
          [
            "circle",
            {
              "cx": 19.3,
              "cy": 17,
              "r": 0.6,
              "fill": "currentColor",
              "stroke": "none"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "links",
        "stroke": [
          [
            "path",
            {
              "d": "M10.2 9.2L7.8 13.6"
            }
          ],
          [
            "path",
            {
              "d": "M13.8 9.2l2.4 4.4"
            }
          ],
          [
            "path",
            {
              "d": "M9.4 17h5.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "network-nodes",
    "pascal": "NetworkNodes",
    "label": "Network Nodes",
    "tags": [
      "network",
      "mesh",
      "cluster",
      "distributed"
    ],
    "motionDesc": "Cluster nodes ping around central hub",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "edges",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "nodes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "edges",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12L6 6"
            }
          ],
          [
            "path",
            {
              "d": "M12 12l6-6"
            }
          ],
          [
            "path",
            {
              "d": "M12 12v7"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "nodes",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2.2
            }
          ],
          [
            "circle",
            {
              "cx": 5.5,
              "cy": 5.5,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 18.5,
              "cy": 5.5,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 19.5,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "neural-net",
    "pascal": "NeuralNet",
    "label": "Neural Net",
    "tags": [
      "neural",
      "network",
      "deep learning",
      "ai",
      "graph"
    ],
    "motionDesc": "Signals fire across connected neural layers",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "edges",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "nodes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "edges",
        "stroke": [
          [
            "path",
            {
              "d": "M7 7l5 5 5-5"
            }
          ],
          [
            "path",
            {
              "d": "M7 17l5-5 5 5"
            }
          ],
          [
            "path",
            {
              "d": "M7 7l10 10"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "nodes",
        "stroke": [
          [
            "circle",
            {
              "cx": 6,
              "cy": 7,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 6,
              "cy": 17,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 18,
              "cy": 7,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 18,
              "cy": 17,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "oauth-key",
    "pascal": "OauthKey",
    "label": "OAuth Key",
    "tags": [
      "dev",
      "oauth",
      "sso",
      "login",
      "security",
      "key"
    ],
    "motionDesc": "OAuth security key turns with a crisp latch",
    "sound": {
      "preset": "lock",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "ring",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "teeth",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "ring",
        "stroke": [
          [
            "circle",
            {
              "cx": 8,
              "cy": 12,
              "r": 4.5
            }
          ],
          [
            "circle",
            {
              "cx": 8,
              "cy": 12,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "teeth",
        "stroke": [
          [
            "path",
            {
              "d": "M12.5 12H21"
            }
          ],
          [
            "path",
            {
              "d": "M17 12v3"
            }
          ],
          [
            "path",
            {
              "d": "M20 12v2.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "package-box",
    "pascal": "PackageBox",
    "label": "Package Box",
    "tags": [
      "npm",
      "package",
      "bundle",
      "library",
      "module"
    ],
    "motionDesc": "Package box pops open slightly to reveal contents",
    "sound": {
      "preset": "wood",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "box",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tape",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "box",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3l8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z"
            }
          ],
          [
            "path",
            {
              "d": "M4 7.2L12 11.5l8-4.3"
            }
          ],
          [
            "path",
            {
              "d": "M12 11.5V21"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tape",
        "stroke": [
          [
            "path",
            {
              "d": "M8 5.1l8 4.3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "pixel-shader",
    "pascal": "PixelShader",
    "label": "Pixel Shader",
    "tags": [
      "dev",
      "webgl",
      "gpu",
      "graphics",
      "shader",
      "render"
    ],
    "motionDesc": "Shader grid sparkles across rendered pixels",
    "sound": {
      "preset": "sparkle",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cells",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "y": 3.5,
              "width": "17",
              "height": 17,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cells",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 12h17"
            }
          ],
          [
            "path",
            {
              "d": "M12 3.5v17"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 20.5L20.5 3.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "planning",
    "pascal": "Planning",
    "label": "Planning",
    "tags": [
      "ai",
      "agent",
      "plan",
      "tasks",
      "checklist",
      "steps"
    ],
    "motionDesc": "Checklist ticks appear one by one as the plan is made",
    "sound": {
      "preset": "tick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "board",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "checks",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "board",
        "stroke": [
          [
            "rect",
            {
              "x": 4.5,
              "y": 4.5,
              "width": "14",
              "height": 16.5,
              "rx": 2.2
            }
          ],
          [
            "rect",
            {
              "x": 8.5,
              "y": 2.5,
              "width": "6",
              "height": 3.6,
              "rx": 1.2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "checks",
        "stroke": [
          [
            "path",
            {
              "d": "M7.4 10.4l1 1 1.8-2"
            }
          ],
          [
            "path",
            {
              "d": "M12.4 10.4h3.6"
            }
          ],
          [
            "path",
            {
              "d": "M7.4 15.6l1 1 1.8-2"
            }
          ],
          [
            "path",
            {
              "d": "M12.4 15.6h3.6"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M19.6 2.2 20.14 3.46 21.4 4 20.14 4.54 19.6 5.8 19.06 4.54 17.8 4 19.06 3.46Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "plug-connect",
    "pascal": "PlugConnect",
    "label": "Plugin Connect",
    "tags": [
      "dev",
      "plugin",
      "integration",
      "mcp",
      "connector",
      "plug"
    ],
    "motionDesc": "Connector plug snaps crisply into the socket",
    "sound": {
      "preset": "snap",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "plug",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "prongs",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "plug",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 11.5l5-5 5 5-2.5 2.5a4.2 4.2 0 0 1-6 0l-1.5-1.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 14.5L5 19"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "prongs",
        "stroke": [
          [
            "path",
            {
              "d": "M12 6.5L15 3.5"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 12l3-3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "prompt",
    "pascal": "Prompt",
    "label": "Prompt",
    "tags": [
      "ai",
      "chat",
      "command",
      "input",
      "llm"
    ],
    "motionDesc": "Chat bubble pops lightly while the chevron nudges and cursor blinks",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "bubble",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "chevron",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "pull-request",
    "pascal": "PullRequest",
    "label": "Pull Request",
    "tags": [
      "dev",
      "git",
      "pr",
      "merge",
      "review"
    ],
    "motionDesc": "PR merge arrow glides left toward main with crisp spring overshoot",
    "sound": {
      "preset": "chime",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "left",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "queue-fifo",
    "pascal": "QueueFifo",
    "label": "Message Queue",
    "tags": [
      "dev",
      "queue",
      "worker",
      "jobs",
      "async",
      "fifo"
    ],
    "motionDesc": "Queued jobs advance smoothly along the rail",
    "sound": {
      "preset": "tick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "rails",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "items",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "rails",
        "stroke": [
          [
            "path",
            {
              "d": "M3 6.5h18"
            }
          ],
          [
            "path",
            {
              "d": "M3 17.5h18"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "items",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 9.5,
              "width": "4",
              "height": 5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 10,
              "y": 9.5,
              "width": "4",
              "height": 5,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 16,
              "y": 9.5,
              "width": "4",
              "height": 5,
              "rx": 1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "rag-retrieval",
    "pascal": "RagRetrieval",
    "label": "RAG Retrieval",
    "tags": [
      "ai",
      "rag",
      "retrieval",
      "search",
      "documents",
      "augmented"
    ],
    "motionDesc": "Magnifier sweeps over the document and the sparkle marks the retrieved passage",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "document",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lens",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "document",
        "stroke": [
          [
            "path",
            {
              "d": "M4 3.5h8.5l4 4V15"
            }
          ],
          [
            "path",
            {
              "d": "M12.5 3.5v4h4"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 18.5V20.5H4V3.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M7 9h3"
            }
          ],
          [
            "path",
            {
              "d": "M7 12h5"
            }
          ],
          [
            "path",
            {
              "d": "M7 15h3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lens",
        "stroke": [
          [
            "circle",
            {
              "cx": 16,
              "cy": 15.5,
              "r": 3.4
            }
          ],
          [
            "path",
            {
              "d": "M18.5 18l2.8 2.8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M19.6 2.4 20.14 3.66 21.4 4.2 20.14 4.74 19.6 6.0 19.06 4.74 17.8 4.2 19.06 3.66Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "rate-limit",
    "pascal": "RateLimit",
    "label": "Rate Limit",
    "tags": [
      "dev",
      "quota",
      "throttle",
      "speed",
      "api",
      "gauge"
    ],
    "motionDesc": "Rate limit gauge needle ticks to peak throughput",
    "sound": {
      "preset": "tick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "arc",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "needle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arc",
        "stroke": [
          [
            "path",
            {
              "d": "M4 16.5a8.5 8.5 0 1 1 16 0"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 16.5h11"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "needle",
        "stroke": [
          [
            "path",
            {
              "d": "M12 16.5l4-5.5"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 16.5,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "reasoning",
    "pascal": "Reasoning",
    "label": "Reasoning",
    "tags": [
      "ai",
      "reasoning",
      "thinking",
      "chain-of-thought",
      "logic"
    ],
    "motionDesc": "Thought bubbles rise one by one while the reasoning sparkle twinkles",
    "sound": {
      "preset": "pop",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "bubble",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "thought",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bubble",
        "stroke": [
          [
            "path",
            {
              "d": "M10.5 4.2c4.3 0 7.7 2.9 7.7 6.5s-3.4 6.5-7.7 6.5c-.9 0-1.8-.1-2.6-.4L4.5 18.5l1-3.2c-1.6-1.2-2.7-2.8-2.7-4.6 0-3.6 3.4-6.5 7.7-6.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "thought",
        "stroke": [
          [
            "path",
            {
              "d": "M10.5 7.5 11.46 9.74 13.7 10.7 11.46 11.66 10.5 13.9 9.54 11.66 7.3 10.7 9.54 9.74Z"
            }
          ],
          [
            "circle",
            {
              "cx": 7,
              "cy": 20.4,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 4.4,
              "cy": 21.2,
              "r": 0.55
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "regex",
    "pascal": "Regex",
    "label": "Regex",
    "tags": [
      "regex",
      "pattern",
      "search",
      "code",
      "match"
    ],
    "motionDesc": "Wildcard asterisk spins beside match dot",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "star",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "star",
        "stroke": [
          [
            "path",
            {
              "d": "M15 5v10"
            }
          ],
          [
            "path",
            {
              "d": "M10.7 7.5l8.6 5"
            }
          ],
          [
            "path",
            {
              "d": "M19.3 7.5l-8.6 5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 17.5,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "repo-book",
    "pascal": "RepoBook",
    "label": "Repository",
    "tags": [
      "dev",
      "github",
      "repo",
      "source",
      "codebase",
      "project"
    ],
    "motionDesc": "Repository cover taps cleanly like a bound logbook",
    "sound": {
      "preset": "wood",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "cover",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bookmark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cover",
        "stroke": [
          [
            "path",
            {
              "d": "M5 4.5A1.5 1.5 0 0 1 6.5 3H19v16.5H6.5A1.5 1.5 0 0 0 5 21V4.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M5 18.5A1.5 1.5 0 0 1 6.5 17H19"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bookmark",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 3v6l2-1.5 2 1.5V3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "sandbox",
    "pascal": "Sandbox",
    "label": "Sandbox",
    "tags": [
      "sandbox",
      "isolated",
      "test",
      "preview",
      "dev"
    ],
    "motionDesc": "Isolated sandbox cube hovers inside dashed frame",
    "sound": {
      "preset": "pop",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "inner",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "frame",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "16",
              "height": 16,
              "rx": 3
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "inner",
        "stroke": [
          [
            "rect",
            {
              "x": 8.5,
              "y": 8.5,
              "width": "7",
              "height": 7,
              "rx": 1.5
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "schema-table",
    "pascal": "SchemaTable",
    "label": "Schema Table",
    "tags": [
      "dev",
      "sql",
      "postgres",
      "supabase",
      "table",
      "database"
    ],
    "motionDesc": "Database schema rows snap cleanly into grid",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "table",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rows",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "table",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 4,
              "width": "17",
              "height": 16,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "rows",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 9h17"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 14.5h17"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 9v11"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "sdk-cube",
    "pascal": "SdkCube",
    "label": "SDK Package",
    "tags": [
      "dev",
      "sdk",
      "library",
      "module",
      "cube",
      "3d"
    ],
    "motionDesc": "Isometric SDK cube pops into place",
    "sound": {
      "preset": "pop",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "cube",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "seams",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cube",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.2l7.8 4.4v8.8L12 20.8l-7.8-4.4V7.6L12 3.2Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "seams",
        "stroke": [
          [
            "path",
            {
              "d": "M4.2 7.6L12 12l7.8-4.4"
            }
          ],
          [
            "path",
            {
              "d": "M12 12v8.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "server",
    "pascal": "Server",
    "label": "Server",
    "tags": [
      "server",
      "rack",
      "infrastructure",
      "hosting",
      "backend"
    ],
    "motionDesc": "Server rack status LEDs blink cleanly",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "rack",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "leds",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "rack",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "16",
              "height": 6.5,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 4,
              "y": 13.5,
              "width": "16",
              "height": 6.5,
              "rx": 1.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "leds",
        "stroke": [
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 7.25,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 16.75,
              "r": 0.9
            }
          ],
          [
            "path",
            {
              "d": "M12 7.25h5"
            }
          ],
          [
            "path",
            {
              "d": "M12 16.75h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "shield-code",
    "pascal": "ShieldCode",
    "label": "Shield Code",
    "tags": [
      "security",
      "appsec",
      "shield",
      "safe",
      "dev"
    ],
    "motionDesc": "Security shield locks around code check",
    "sound": {
      "preset": "lock",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "shield",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "check",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shield",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6l7-3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "check",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 12l1.8 1.8 3.5-3.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "ssh-shell",
    "pascal": "SshShell",
    "label": "SSH Shell",
    "tags": [
      "dev",
      "ssh",
      "terminal",
      "remote",
      "server",
      "secure"
    ],
    "motionDesc": "Secure SSH terminal latches connected",
    "sound": {
      "preset": "lock",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "window",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "prompt",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "window",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 4.5,
              "width": "18",
              "height": 15,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "prompt",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 9.5l3 2.5-3 2.5"
            }
          ],
          [
            "path",
            {
              "d": "M11.5 14.5h3"
            }
          ],
          [
            "circle",
            {
              "cx": 17,
              "cy": 11.5,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "terminal",
    "pascal": "Terminal",
    "label": "Terminal",
    "tags": [
      "dev",
      "cli",
      "shell",
      "console",
      "code"
    ],
    "motionDesc": "Prompt chevron nudges right as the underscore cursor blinks twice",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "chevron",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "width": "18",
              "height": 15,
              "rx": 2.5
            }
          ]
        ],
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "test-flask",
    "pascal": "TestFlask",
    "label": "Test Suite",
    "tags": [
      "dev",
      "testing",
      "qa",
      "lab",
      "experiment",
      "jest"
    ],
    "motionDesc": "Lab test flask bubbles softly when specs pass",
    "sound": {
      "preset": "water",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "flask",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bubbles",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "flask",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 4h5"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 4v5.5L5.2 18a1.8 1.8 0 0 0 1.5 2.8h10.6a1.8 1.8 0 0 0 1.5-2.8L13.5 9.5V4h-3Z"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 15h9"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bubbles",
        "stroke": [
          [
            "circle",
            {
              "cx": 10.5,
              "cy": 17.8,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 14,
              "cy": 17.2,
              "r": 0.7
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "token-chip",
    "pascal": "TokenChip",
    "label": "Token Chip",
    "tags": [
      "ai",
      "token",
      "chip",
      "context",
      "llm"
    ],
    "motionDesc": "Token microchip pulses with crisp edge pins",
    "sound": {
      "preset": "coin",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "chip",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pins",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "chip",
        "stroke": [
          [
            "rect",
            {
              "x": 6,
              "y": 6,
              "width": "12",
              "height": 12,
              "rx": 2.5
            }
          ],
          [
            "path",
            {
              "d": "M9.5 9.5h5"
            }
          ],
          [
            "path",
            {
              "d": "M12 9.5v5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pins",
        "stroke": [
          [
            "path",
            {
              "d": "M9 3v3"
            }
          ],
          [
            "path",
            {
              "d": "M15 3v3"
            }
          ],
          [
            "path",
            {
              "d": "M9 18v3"
            }
          ],
          [
            "path",
            {
              "d": "M15 18v3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "token",
    "pascal": "Token",
    "label": "Token",
    "tags": [
      "ai",
      "llm",
      "auth",
      "hex",
      "key"
    ],
    "motionDesc": "Hexagonal shell turns 60\u00b0 with spring overshoot while the inner T core pops",
    "sound": {
      "preset": "coin",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "hex",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "core",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "tool-call",
    "pascal": "ToolCall",
    "label": "Tool Call",
    "tags": [
      "ai",
      "agent",
      "tool",
      "tool-call",
      "function",
      "action"
    ],
    "motionDesc": "Wrench turns to tighten while the AI sparkle twinkles",
    "sound": {
      "preset": "keyclick",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "tool",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tool",
        "stroke": [
          [
            "path",
            {
              "d": "M14.6 4.2a4.6 4.6 0 0 0-5.9 5.8L3.4 15.3a2 2 0 0 0 2.8 2.8l5.3-5.3a4.6 4.6 0 0 0 5.8-5.9l-2.7 2.7-2.4-.6-.6-2.4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M18.6 14.8 19.38 16.62 21.2 17.4 19.38 18.18 18.6 20.0 17.82 18.18 16.0 17.4 17.82 16.62Z"
            }
          ],
          [
            "path",
            {
              "d": "M20.6 11.3 20.99 12.21 21.9 12.6 20.99 12.99 20.6 13.9 20.21 12.99 19.3 12.6 20.21 12.21Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "vector-db",
    "pascal": "VectorDb",
    "label": "Vector DB",
    "tags": [
      "ai",
      "embeddings",
      "database",
      "3d",
      "cube"
    ],
    "motionDesc": "Isometric cube tilts slightly while the center vector node pings outward",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "cube",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "node",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "vector-grid",
    "pascal": "VectorGrid",
    "label": "Vector Grid",
    "tags": [
      "vector",
      "embedding",
      "matrix",
      "ai",
      "math"
    ],
    "motionDesc": "Embedding points align cleanly in vector space",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "points",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "frame",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "16",
              "height": 16,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "points",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 9,
              "r": 1.1
            }
          ],
          [
            "circle",
            {
              "cx": 15.5,
              "cy": 8.5,
              "r": 1.1
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 14.5,
              "r": 1.1
            }
          ],
          [
            "path",
            {
              "d": "M8.5 9l3.5 5.5 3.5-6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "voice-agent",
    "pascal": "VoiceAgent",
    "label": "Voice Agent",
    "tags": [
      "ai",
      "voice",
      "speech",
      "assistant",
      "audio",
      "agent"
    ],
    "motionDesc": "Mic capsule bounces as the voice waves ripple outward",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "mic",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "waves",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "mic",
        "stroke": [
          [
            "rect",
            {
              "x": 8,
              "y": 3,
              "width": "5.4",
              "height": 10,
              "rx": 2.7
            }
          ],
          [
            "path",
            {
              "d": "M5.6 11a5.1 5.1 0 0 0 10.2 0"
            }
          ],
          [
            "path",
            {
              "d": "M10.7 16.1v3.4"
            }
          ],
          [
            "path",
            {
              "d": "M8 19.5h5.4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "waves",
        "stroke": [
          [
            "path",
            {
              "d": "M18 7.2a4.6 4.6 0 0 1 0 6.2"
            }
          ],
          [
            "path",
            {
              "d": "M20 5.4a7.2 7.2 0 0 1 0 9.8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spark",
        "stroke": [
          [
            "path",
            {
              "d": "M4 2.8 4.54 4.06 5.8 4.6 4.54 5.14 4 6.4 3.46 5.14 2.2 4.6 3.46 4.06Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "webhook",
    "pascal": "Webhook",
    "label": "Webhook",
    "tags": [
      "dev",
      "event",
      "callback",
      "automation",
      "api"
    ],
    "motionDesc": "Hooked loop rotates with spring overshoot as nodes pulse in sync",
    "sound": {
      "preset": "ping",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "loop",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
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
        "fill": []
      }
    ]
  },
  {
    "category": "dev-ai",
    "name": "workflow",
    "pascal": "Workflow",
    "label": "Workflow",
    "tags": [
      "workflow",
      "automation",
      "nodes",
      "flow",
      "n8n"
    ],
    "motionDesc": "Automation steps connect from trigger to action",
    "sound": {
      "preset": "zip",
      "family": "dev-ai"
    },
    "motions": [
      {
        "part": "boxes",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wire",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "boxes",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "6",
              "height": 6,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 14,
              "y": 14,
              "width": "6",
              "height": 6,
              "rx": 1.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "wire",
        "stroke": [
          [
            "path",
            {
              "d": "M10 7h3a2 2 0 0 1 2 2v5"
            }
          ],
          [
            "path",
            {
              "d": "M13 12l2 2 2-2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "alarm-clock",
    "pascal": "AlarmClock",
    "label": "Alarm Clock",
    "tags": [
      "ui",
      "time",
      "alarm",
      "wake",
      "reminder",
      "clock"
    ],
    "motionDesc": "Alarm clock bells ring briskly back and forth",
    "sound": {
      "preset": "bell",
      "family": "ui"
    },
    "motions": [
      {
        "part": "clock",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bells",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "clock",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 13,
              "r": 7
            }
          ],
          [
            "path",
            {
              "d": "M12 9.5V13l2.2 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 19l-1.5 2"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 19l1.5 2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bells",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 6.5L7.5 4"
            }
          ],
          [
            "path",
            {
              "d": "M19.5 6.5L16.5 4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "alert-triangle",
    "pascal": "AlertTriangle",
    "label": "Alert Triangle",
    "tags": [
      "alert",
      "warning",
      "caution",
      "error"
    ],
    "motionDesc": "Warning triangle shakes subtly to draw attention",
    "sound": {
      "preset": "buzz",
      "family": "ui"
    },
    "motions": [
      {
        "part": "triangle",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "mark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "triangle",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4l8.5 15.5a1 1 0 0 1-.9 1.5H4.4a1 1 0 0 1-.9-1.5L12 4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "mark",
        "stroke": [
          [
            "path",
            {
              "d": "M12 10v4.2"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 17.2,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "align-center",
    "pascal": "AlignCenter",
    "label": "Align Center",
    "tags": [
      "ui",
      "text",
      "editor",
      "format",
      "center",
      "typography"
    ],
    "motionDesc": "Centered text lines snap neatly into balance",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "lines",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "short",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lines",
        "stroke": [
          [
            "path",
            {
              "d": "M4 6h16"
            }
          ],
          [
            "path",
            {
              "d": "M4 14h16"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "short",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 10h9"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 18h9"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "align-left",
    "pascal": "AlignLeft",
    "label": "Align Left",
    "tags": [
      "ui",
      "text",
      "editor",
      "format",
      "left",
      "typography"
    ],
    "motionDesc": "Left aligned text bars slide into margin",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "lines",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "short",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lines",
        "stroke": [
          [
            "path",
            {
              "d": "M4 6h16"
            }
          ],
          [
            "path",
            {
              "d": "M4 14h16"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "short",
        "stroke": [
          [
            "path",
            {
              "d": "M4 10h11"
            }
          ],
          [
            "path",
            {
              "d": "M4 18h10"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "archive-box",
    "pascal": "ArchiveBox",
    "label": "Archive Box",
    "tags": [
      "ui",
      "storage",
      "archive",
      "box",
      "backup",
      "folder"
    ],
    "motionDesc": "Archive box lid settles down with a soft thump",
    "sound": {
      "preset": "thump",
      "family": "ui"
    },
    "motions": [
      {
        "part": "box",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lid",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "box",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 8.5h15v10a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-10Z"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 13h5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lid",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 4.5,
              "width": "18",
              "height": 4,
              "rx": 1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "arrow-down",
    "pascal": "ArrowDown",
    "label": "Arrow Down",
    "tags": [
      "arrow",
      "down",
      "direction",
      "bottom"
    ],
    "motionDesc": "Arrow drops cleanly downward",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "shaft",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shaft",
        "stroke": [
          [
            "path",
            {
              "d": "M12 5v14"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M6 13l6 6 6-6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "arrow-left",
    "pascal": "ArrowLeft",
    "label": "Arrow Left",
    "tags": [
      "arrow",
      "left",
      "back",
      "previous"
    ],
    "motionDesc": "Arrow glides cleanly left",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "shaft",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shaft",
        "stroke": [
          [
            "path",
            {
              "d": "M19 12H5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M11 6l-6 6 6 6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "arrow-right",
    "pascal": "ArrowRight",
    "label": "Arrow Right",
    "tags": [
      "ui",
      "next",
      "forward",
      "direction"
    ],
    "motionDesc": "Arrow shaft and tip nudge right with spring overshoot while the trailing dot follows",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "arrow",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "arrow-up",
    "pascal": "ArrowUp",
    "label": "Arrow Up",
    "tags": [
      "arrow",
      "up",
      "direction",
      "top"
    ],
    "motionDesc": "Arrow lifts cleanly upward",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "shaft",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shaft",
        "stroke": [
          [
            "path",
            {
              "d": "M12 19V5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M6 11l6-6 6 6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "at-sign",
    "pascal": "AtSign",
    "label": "At Sign",
    "tags": [
      "ui",
      "mention",
      "email",
      "handle",
      "social",
      "contact"
    ],
    "motionDesc": "Mention handle symbol pings cleanly",
    "sound": {
      "preset": "ping",
      "family": "ui"
    },
    "motions": [
      {
        "part": "core",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "loop",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "r": 3.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "loop",
        "stroke": [
          [
            "path",
            {
              "d": "M15.8 8.2v4.6a2.4 2.4 0 0 0 4.7-.8A8.5 8.5 0 1 0 16.5 19.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "backspace",
    "pascal": "Backspace",
    "label": "Backspace",
    "tags": [
      "ui",
      "delete",
      "keyboard",
      "clear",
      "erase",
      "input"
    ],
    "motionDesc": "Backspace key slides left with a crisp keyclick",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "key",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cross",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "key",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 5.5H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8.5L3 12l5.5-6.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M11.5 9.5l5 5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 9.5l-5 5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "battery",
    "pascal": "Battery",
    "label": "Battery",
    "tags": [
      "battery",
      "power",
      "charge",
      "energy"
    ],
    "motionDesc": "Battery charge bar fills cleanly",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tip",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 7,
              "width": "16",
              "height": 10,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M7 10.5v3"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 10.5v3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tip",
        "stroke": [
          [
            "path",
            {
              "d": "M21 10.5v3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "bell",
    "pascal": "Bell",
    "label": "Bell",
    "tags": [
      "ui",
      "notification",
      "alert",
      "ring"
    ],
    "motionDesc": "Bell rings with a damped pendulum swing while the clapper lags naturally",
    "sound": {
      "preset": "bell",
      "family": "ui"
    },
    "motions": [
      {
        "part": "body",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "clapper",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "bluetooth",
    "pascal": "Bluetooth",
    "label": "Bluetooth",
    "tags": [
      "ui",
      "wireless",
      "connect",
      "device",
      "audio",
      "pair"
    ],
    "motionDesc": "Bluetooth wireless rune pings on device pairing",
    "sound": {
      "preset": "ping",
      "family": "ui"
    },
    "motions": [
      {
        "part": "rune",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tips",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "rune",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5v17l5.5-4.5L6.5 8"
            }
          ],
          [
            "path",
            {
              "d": "M12 3.5L17.5 8 6.5 16"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tips",
        "stroke": [
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 8,
              "r": 0.6
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 16,
              "r": 0.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "bold-text",
    "pascal": "BoldText",
    "label": "Bold Text",
    "tags": [
      "ui",
      "typography",
      "editor",
      "format",
      "bold",
      "font"
    ],
    "motionDesc": "Bold letterform pulses firmly",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "letter",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stem",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "letter",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 4.5h6.5a3.8 3.8 0 0 1 0 7.5H6.5V4.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 12h7.5a3.8 3.8 0 0 1 0 7.5H6.5V12Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 4.5v15"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "bookmark",
    "pascal": "Bookmark",
    "label": "Bookmark",
    "tags": [
      "ui",
      "save",
      "ribbon",
      "pin"
    ],
    "motionDesc": "Ribbon drops down briefly and snaps back up like clipping a page",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "ribbon",
        "kind": "launch",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "calendar",
    "pascal": "Calendar",
    "label": "Calendar",
    "tags": [
      "ui",
      "date",
      "schedule",
      "event"
    ],
    "motionDesc": "Top binding pins bounce and today's signature date dot pings",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pins",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "width": "17",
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "camera",
    "pascal": "Camera",
    "label": "Camera",
    "tags": [
      "camera",
      "photo",
      "capture",
      "snapshot"
    ],
    "motionDesc": "Camera shutter snaps around central lens",
    "sound": {
      "preset": "shutter",
      "family": "ui"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lens",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M4 8.5A2 2 0 0 1 6 6.5h2l1.5-2h5l1.5 2h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lens",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 13,
              "r": 3.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "cast-screen",
    "pascal": "CastScreen",
    "label": "Cast Screen",
    "tags": [
      "ui",
      "stream",
      "tv",
      "mirror",
      "display",
      "airplay"
    ],
    "motionDesc": "Cast signal waves ping outward to the display",
    "sound": {
      "preset": "ping",
      "family": "ui"
    },
    "motions": [
      {
        "part": "screen",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "waves",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "screen",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 9V6.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H14"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "waves",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 19.5h.1"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 16a3.5 3.5 0 0 1 3.5 3.5"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12.5a7 7 0 0 1 7 7"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "chat",
    "pascal": "Chat",
    "label": "Chat",
    "tags": [
      "chat",
      "message",
      "comment",
      "bubble"
    ],
    "motionDesc": "Chat bubble pops with typing dots",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "bubble",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dots",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bubble",
        "stroke": [
          [
            "path",
            {
              "d": "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3v-3H6.5A2.5 2.5 0 0 1 4 14.5v-8Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dots",
        "stroke": [
          [
            "circle",
            {
              "cx": 9,
              "cy": 10.5,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 10.5,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 15,
              "cy": 10.5,
              "r": 0.9
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "check-circle",
    "pascal": "CheckCircle",
    "label": "Check Circle",
    "tags": [
      "check",
      "success",
      "done",
      "verified"
    ],
    "motionDesc": "Success checkmark draws crisply inside circle",
    "sound": {
      "preset": "chime",
      "family": "ui"
    },
    "motions": [
      {
        "part": "circle",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "check",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "circle",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "check",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 12.2l2.3 2.3 4.7-5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "check",
    "pascal": "Check",
    "label": "Check",
    "tags": [
      "ui",
      "done",
      "success",
      "confirm"
    ],
    "motionDesc": "Checkmark stroke draws itself smoothly with a celebratory dot pop",
    "sound": {
      "preset": "chime",
      "family": "ui"
    },
    "motions": [
      {
        "part": "tick",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "chevron-down",
    "pascal": "ChevronDown",
    "label": "Chevron Down",
    "tags": [
      "chevron",
      "down",
      "expand",
      "dropdown"
    ],
    "motionDesc": "Chevron nudges downward",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "chevron",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "chevron",
        "stroke": [
          [
            "path",
            {
              "d": "M6 9l6 6 6-6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "chevron-left",
    "pascal": "ChevronLeft",
    "label": "Chevron Left",
    "tags": [
      "chevron",
      "left",
      "back",
      "previous"
    ],
    "motionDesc": "Chevron nudges left",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "chevron",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "chevron",
        "stroke": [
          [
            "path",
            {
              "d": "M15 6l-6 6 6 6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "chevron-right",
    "pascal": "ChevronRight",
    "label": "Chevron Right",
    "tags": [
      "chevron",
      "right",
      "next",
      "forward"
    ],
    "motionDesc": "Chevron nudges right",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "chevron",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "chevron",
        "stroke": [
          [
            "path",
            {
              "d": "M9 6l6 6-6 6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "chevron-up",
    "pascal": "ChevronUp",
    "label": "Chevron Up",
    "tags": [
      "chevron",
      "up",
      "collapse",
      "direction"
    ],
    "motionDesc": "Chevron nudges upward",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "chevron",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "chevron",
        "stroke": [
          [
            "path",
            {
              "d": "M6 15l6-6 6 6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "clipboard-check",
    "pascal": "ClipboardCheck",
    "label": "Clipboard Check",
    "tags": [
      "ui",
      "tasks",
      "paste",
      "done",
      "checklist",
      "audit"
    ],
    "motionDesc": "Clipboard checkmark snaps into place",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "board",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "check",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "board",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 5,
              "width": "14",
              "height": 16,
              "rx": 2
            }
          ],
          [
            "rect",
            {
              "x": 9,
              "y": 3,
              "width": "6",
              "height": 3.5,
              "rx": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "check",
        "stroke": [
          [
            "path",
            {
              "d": "M9 13.5l2 2 4.2-4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "clock",
    "pascal": "Clock",
    "label": "Clock",
    "tags": [
      "clock",
      "time",
      "schedule",
      "timer"
    ],
    "motionDesc": "Clock minute hand ticks crisply forward",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "face",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "hands",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "face",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "hands",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7.5V12l3.2 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "close",
    "pascal": "Close",
    "label": "Close",
    "tags": [
      "ui",
      "dismiss",
      "cancel",
      "remove"
    ],
    "motionDesc": "Diagonal X snaps with a quick 90\u00b0 pinch twist and spring settle",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "x",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "columns-layout",
    "pascal": "ColumnsLayout",
    "label": "Columns Layout",
    "tags": [
      "ui",
      "layout",
      "grid",
      "kanban",
      "panes",
      "columns"
    ],
    "motionDesc": "Layout columns snap cleanly into alignment",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dividers",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "y": 4,
              "width": "17",
              "height": 16,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dividers",
        "stroke": [
          [
            "path",
            {
              "d": "M9.2 4v16"
            }
          ],
          [
            "path",
            {
              "d": "M14.8 4v16"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "command-palette",
    "pascal": "CommandPalette",
    "label": "Command Palette",
    "tags": [
      "ui",
      "search",
      "shortcut",
      "modal",
      "spotlight",
      "cmdk"
    ],
    "motionDesc": "Command palette modal pops open cleanly",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "window",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "prompt",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "window",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 4.5,
              "width": "18",
              "height": 15,
              "rx": 2.2
            }
          ],
          [
            "path",
            {
              "d": "M3 9.5h18"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "prompt",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 7h5"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 13h8"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 16h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "copy",
    "pascal": "Copy",
    "label": "Copy",
    "tags": [
      "copy",
      "duplicate",
      "clipboard",
      "clone"
    ],
    "motionDesc": "Front card lifts crisply off backing card",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "front",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "back",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "front",
        "stroke": [
          [
            "rect",
            {
              "x": 9,
              "y": 9,
              "width": "11",
              "height": 11,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "back",
        "stroke": [
          [
            "path",
            {
              "d": "M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "crop-tool",
    "pascal": "CropTool",
    "label": "Crop Tool",
    "tags": [
      "ui",
      "photo",
      "edit",
      "trim",
      "design",
      "frame"
    ],
    "motionDesc": "Crop brackets snap tight around the frame",
    "sound": {
      "preset": "shutter",
      "family": "ui"
    },
    "motions": [
      {
        "part": "frame-a",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "frame-b",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "frame-a",
        "stroke": [
          [
            "path",
            {
              "d": "M7 3.5V17h13.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "frame-b",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 7H17v13.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "crown",
    "pascal": "Crown",
    "label": "Crown",
    "tags": [
      "ui",
      "king",
      "winner",
      "leader",
      "vip",
      "pro"
    ],
    "motionDesc": "Royal crown rises with a bright chime",
    "sound": {
      "preset": "chime",
      "family": "ui"
    },
    "motions": [
      {
        "part": "crown",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "jewels",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "crown",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 17.5L5 7.5l4.5 4L12 5.5l2.5 6 4.5-4 1.5 10H3.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 20h15"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "jewels",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 14.2,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 7.8,
              "cy": 14.5,
              "r": 0.7
            }
          ],
          [
            "circle",
            {
              "cx": 16.2,
              "cy": 14.5,
              "r": 0.7
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "download",
    "pascal": "Download",
    "label": "Download",
    "tags": [
      "download",
      "save",
      "import",
      "file"
    ],
    "motionDesc": "Download arrow lands neatly into tray",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "tray",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tray",
        "stroke": [
          [
            "path",
            {
              "d": "M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4v11"
            }
          ],
          [
            "path",
            {
              "d": "M8 11l4 4 4-4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "drag-handle",
    "pascal": "DragHandle",
    "label": "Drag Handle",
    "tags": [
      "ui",
      "grip",
      "reorder",
      "sortable",
      "move",
      "dots"
    ],
    "motionDesc": "Six dot drag grip flicks ready to reorder",
    "sound": {
      "preset": "flick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "left-dots",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "right-dots",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "left-dots",
        "stroke": [
          [
            "circle",
            {
              "cx": 9,
              "cy": 6,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 9,
              "cy": 12,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 9,
              "cy": 18,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "right-dots",
        "stroke": [
          [
            "circle",
            {
              "cx": 15,
              "cy": 6,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 15,
              "cy": 12,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 15,
              "cy": 18,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "edit",
    "pascal": "Edit",
    "label": "Edit",
    "tags": [
      "edit",
      "pencil",
      "write",
      "compose",
      "modify"
    ],
    "motionDesc": "Pencil nib glides with a subtle writing tilt",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "pencil",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tip",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pencil",
        "stroke": [
          [
            "path",
            {
              "d": "M15.5 4.5l4 4-10.5 10.5H5v-4L15.5 4.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tip",
        "stroke": [
          [
            "path",
            {
              "d": "M13 7l4 4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "external-link",
    "pascal": "ExternalLink",
    "label": "External Link",
    "tags": [
      "external",
      "open",
      "new tab",
      "outbound"
    ],
    "motionDesc": "Outbound arrow launches out of top right corner",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "box",
        "kind": "launch",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "box",
        "stroke": [
          [
            "path",
            {
              "d": "M14 5H6a1.5 1.5 0 0 0-1.5 1.5v11A1.5 1.5 0 0 0 6 19h11a1.5 1.5 0 0 0 1.5-1.5V10"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M11 13l8.5-8.5"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 4.5h5v5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "eye-off",
    "pascal": "EyeOff",
    "label": "Eye Off",
    "tags": [
      "eye off",
      "hide",
      "private",
      "invisible"
    ],
    "motionDesc": "Slash sweeps cleanly across hidden eye",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "lids",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "slash",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lids",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 6.3C10.3 6.1 11.1 6 12 6c5.5 0 8.8 6 8.8 6a13 13 0 0 1-3 3.6"
            }
          ],
          [
            "path",
            {
              "d": "M6.4 7.7C4.5 9.3 3.2 12 3.2 12s3.3 6 8.8 6c1.5 0 2.8-.3 4-.9"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "slash",
        "stroke": [
          [
            "path",
            {
              "d": "M4 4l16 16"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "eye",
    "pascal": "Eye",
    "label": "Eye",
    "tags": [
      "eye",
      "view",
      "visible",
      "preview",
      "watch"
    ],
    "motionDesc": "Eye pupil dilates smoothly inside iris",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "lids",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pupil",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lids",
        "stroke": [
          [
            "path",
            {
              "d": "M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pupil",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "fast-forward",
    "pascal": "FastForward",
    "label": "Fast Forward",
    "tags": [
      "ui",
      "media",
      "skip",
      "speed",
      "video",
      "audio"
    ],
    "motionDesc": "Fast forward chevrons slide swiftly to the right",
    "sound": {
      "preset": "whoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "trail",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lead",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "trail",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 6.5l7.5 5.5-7.5 5.5V6.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lead",
        "stroke": [
          [
            "path",
            {
              "d": "M12.5 6.5L20 12l-7.5 5.5V6.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "file-text",
    "pascal": "FileText",
    "label": "File Text",
    "tags": [
      "file",
      "document",
      "notes",
      "page",
      "text"
    ],
    "motionDesc": "Document lines shimmer inside folded page",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "page",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lines",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "page",
        "stroke": [
          [
            "path",
            {
              "d": "M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20V3.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M14 3.5v4h4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lines",
        "stroke": [
          [
            "path",
            {
              "d": "M9 12h6"
            }
          ],
          [
            "path",
            {
              "d": "M9 15.5h4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "filter",
    "pascal": "Filter",
    "label": "Filter",
    "tags": [
      "filter",
      "funnel",
      "refine",
      "query"
    ],
    "motionDesc": "Funnel narrows smoothly to focus results",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "funnel",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "funnel",
        "stroke": [
          [
            "path",
            {
              "d": "M4 5h16l-6 7.5V19l-4-2v-4.5L4 5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "fingerprint",
    "pascal": "Fingerprint",
    "label": "Fingerprint",
    "tags": [
      "ui",
      "biometric",
      "security",
      "auth",
      "touchid",
      "identity"
    ],
    "motionDesc": "Biometric fingerprint ridges pulse on verification",
    "sound": {
      "preset": "lock",
      "family": "ui"
    },
    "motions": [
      {
        "part": "outer",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "inner",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "outer",
        "stroke": [
          [
            "path",
            {
              "d": "M5 10.5A7 7 0 0 1 19 10.5c0 3.5-.5 6.5-2 9"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 19.5c1-2 1.5-4.5 1.5-9a4 4 0 0 1 8 0c0 2.5-.3 5-1.2 7.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "inner",
        "stroke": [
          [
            "path",
            {
              "d": "M10.5 19.8c.8-2 1.5-4.5 1.5-9.3a1.2 1.2 0 0 1 1.2-1.2"
            }
          ],
          [
            "path",
            {
              "d": "M5 14.5c.3-1.2.5-2.5.5-4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "flag",
    "pascal": "Flag",
    "label": "Flag",
    "tags": [
      "flag",
      "report",
      "milestone",
      "bookmark"
    ],
    "motionDesc": "Flag banner waves gently on vertical staff",
    "sound": {
      "preset": "whoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "banner",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pole",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "banner",
        "stroke": [
          [
            "path",
            {
              "d": "M6 4.5h12l-2.5 4.5L18 13.5H6v-9Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pole",
        "stroke": [
          [
            "path",
            {
              "d": "M6 4v16.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "folder-open",
    "pascal": "FolderOpen",
    "label": "Folder Open",
    "tags": [
      "ui",
      "files",
      "directory",
      "browse",
      "open",
      "docs"
    ],
    "motionDesc": "Open folder flap tilts forward to reveal files",
    "sound": {
      "preset": "crumple",
      "family": "ui"
    },
    "motions": [
      {
        "part": "back",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "front",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "back",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 18.5V6a1.5 1.5 0 0 1 1.5-1.5h4.2l1.8 2h6.5a1.5 1.5 0 0 1 1.5 1.5v2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "front",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 18.5l2.2-8.2A1.5 1.5 0 0 1 7.2 9.2h12.2a1.2 1.2 0 0 1 1.2 1.5l-1.8 7.8a1.5 1.5 0 0 1-1.5 1.2H5a1.5 1.5 0 0 1-1.5-1.2Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "folder",
    "pascal": "Folder",
    "label": "Folder",
    "tags": [
      "folder",
      "directory",
      "files",
      "storage"
    ],
    "motionDesc": "Folder tab lifts gently to reveal files",
    "sound": {
      "preset": "wood",
      "family": "ui"
    },
    "motions": [
      {
        "part": "folder",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "folder",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 6.5A1.5 1.5 0 0 1 5 5h4.5l2 2H19a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5v-11Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "globe-language",
    "pascal": "GlobeLanguage",
    "label": "Language Switch",
    "tags": [
      "ui",
      "translate",
      "i18n",
      "language",
      "locale",
      "text"
    ],
    "motionDesc": "Translation glyphs swap cleanly on toggle",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "glyph-a",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "glyph-b",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "glyph-a",
        "stroke": [
          [
            "path",
            {
              "d": "M4 6.5h8"
            }
          ],
          [
            "path",
            {
              "d": "M8 4.5v2"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 6.5c-.8 3.2-2.8 5.5-6 6.8"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 8.5c1.2 2 3 3.5 5.2 4.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "glyph-b",
        "stroke": [
          [
            "path",
            {
              "d": "M13 19.5l3.5-9 3.5 9"
            }
          ],
          [
            "path",
            {
              "d": "M14.2 16.5h4.6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "grid-layout",
    "pascal": "GridLayout",
    "label": "Grid Layout",
    "tags": [
      "grid",
      "dashboard",
      "tiles",
      "layout"
    ],
    "motionDesc": "Four grid tiles pop into crisp alignment",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "cells",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "cells",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "6.5",
              "height": 6.5,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 13.5,
              "y": 4,
              "width": "6.5",
              "height": 6.5,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 4,
              "y": 13.5,
              "width": "6.5",
              "height": 6.5,
              "rx": 1.5
            }
          ],
          [
            "rect",
            {
              "x": 13.5,
              "y": 13.5,
              "width": "6.5",
              "height": 6.5,
              "rx": 1.5
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "hash-tag",
    "pascal": "HashTag",
    "label": "Hashtag",
    "tags": [
      "ui",
      "channel",
      "number",
      "tag",
      "topic",
      "social"
    ],
    "motionDesc": "Channel hashtag tilts with a crisp click",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "verticals",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "horizontals",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "verticals",
        "stroke": [
          [
            "path",
            {
              "d": "M10 4L7.5 20"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 4L14 20"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "horizontals",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 9h15"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 15h15"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "headphones",
    "pascal": "Headphones",
    "label": "Headphones",
    "tags": [
      "ui",
      "audio",
      "music",
      "listen",
      "podcast",
      "sound"
    ],
    "motionDesc": "Headphone cups pulse softly to the beat",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "band",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cups",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "band",
        "stroke": [
          [
            "path",
            {
              "d": "M4 13v-1a8 8 0 0 1 16 0v1"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cups",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 13,
              "width": "4",
              "height": 6.5,
              "rx": 1.8
            }
          ],
          [
            "rect",
            {
              "x": 16.5,
              "y": 13,
              "width": "4",
              "height": 6.5,
              "rx": 1.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "heart",
    "pascal": "Heart",
    "label": "Heart",
    "tags": [
      "ui",
      "like",
      "favorite",
      "love"
    ],
    "motionDesc": "Double lub-dub heartbeat pulse with a gentle highlight ping",
    "sound": {
      "preset": "thump",
      "family": "ui"
    },
    "motions": [
      {
        "part": "heart",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "help-circle",
    "pascal": "HelpCircle",
    "label": "Help Circle",
    "tags": [
      "ui",
      "question",
      "support",
      "faq",
      "info",
      "help"
    ],
    "motionDesc": "Help question mark bounces inquisitively",
    "sound": {
      "preset": "ping",
      "family": "ui"
    },
    "motions": [
      {
        "part": "ring",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "mark",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "ring",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "mark",
        "stroke": [
          [
            "path",
            {
              "d": "M9.6 9.5a2.6 2.6 0 0 1 5 .8c0 1.8-2.6 2-2.6 3.5"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 16.8,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "home",
    "pascal": "Home",
    "label": "Home",
    "tags": [
      "ui",
      "house",
      "start",
      "dashboard"
    ],
    "motionDesc": "House lifts gently with spring settle while the signature dot pings warmly",
    "sound": {
      "preset": "wood",
      "family": "ui"
    },
    "motions": [
      {
        "part": "house",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "image",
    "pascal": "Image",
    "label": "Image",
    "tags": [
      "image",
      "photo",
      "picture",
      "gallery"
    ],
    "motionDesc": "Landscape frame reveals mountain peaks and sun",
    "sound": {
      "preset": "shutter",
      "family": "ui"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "scene",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "frame",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4.5,
              "width": "16",
              "height": 15,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "scene",
        "stroke": [
          [
            "circle",
            {
              "cx": 9,
              "cy": 9,
              "r": 1.3
            }
          ],
          [
            "path",
            {
              "d": "M4.5 17l4.5-4.5 3.5 3.5 3-3 4 4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "inbox-tray",
    "pascal": "InboxTray",
    "label": "Inbox Tray",
    "tags": [
      "ui",
      "mail",
      "messages",
      "incoming",
      "tray",
      "receive"
    ],
    "motionDesc": "Incoming message drops into the inbox tray",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "tray",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tray",
        "stroke": [
          [
            "path",
            {
              "d": "M4 13.5l1.5-8A1.5 1.5 0 0 1 7 4.2h10a1.5 1.5 0 0 1 1.5 1.3l1.5 8v4.8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.3v-4.8Z"
            }
          ],
          [
            "path",
            {
              "d": "M4 13.5h4.5l1.5 2h4l1.5-2H20"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7v4"
            }
          ],
          [
            "path",
            {
              "d": "M10 9.5l2 2 2-2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "info-circle",
    "pascal": "InfoCircle",
    "label": "Info Circle",
    "tags": [
      "info",
      "help",
      "details",
      "about"
    ],
    "motionDesc": "Info dot pulses softly above stem",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "circle",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "info",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "circle",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "info",
        "stroke": [
          [
            "path",
            {
              "d": "M12 11.5v4.5"
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 8.2,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "italic-text",
    "pascal": "ItalicText",
    "label": "Italic Text",
    "tags": [
      "ui",
      "typography",
      "editor",
      "slant",
      "emphasis",
      "font"
    ],
    "motionDesc": "Italic serif leans smoothly with a keyclick",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "stem",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "serifs",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M14 5L10 19"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "serifs",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 5h9"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 19h9"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "keyboard",
    "pascal": "Keyboard",
    "label": "Keyboard",
    "tags": [
      "ui",
      "typing",
      "input",
      "keys",
      "hardware",
      "shortcut"
    ],
    "motionDesc": "Mechanical keys tap crisply across the board",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "chassis",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "keys",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "chassis",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 6,
              "width": "18",
              "height": 12,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "keys",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 9.5h1"
            }
          ],
          [
            "path",
            {
              "d": "M10 9.5h1"
            }
          ],
          [
            "path",
            {
              "d": "M13.5 9.5h1"
            }
          ],
          [
            "path",
            {
              "d": "M17 9.5h.5"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 12.5h1"
            }
          ],
          [
            "path",
            {
              "d": "M10 12.5h1"
            }
          ],
          [
            "path",
            {
              "d": "M13.5 12.5h1"
            }
          ],
          [
            "path",
            {
              "d": "M17 12.5h.5"
            }
          ],
          [
            "path",
            {
              "d": "M8 15.2h8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "laptop",
    "pascal": "Laptop",
    "label": "Laptop",
    "tags": [
      "ui",
      "computer",
      "macbook",
      "device",
      "work",
      "screen"
    ],
    "motionDesc": "Laptop display wakes cleanly",
    "sound": {
      "preset": "keyclick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "screen",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "base",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "screen",
        "stroke": [
          [
            "rect",
            {
              "x": 4.5,
              "y": 4.5,
              "width": "15",
              "height": 11,
              "rx": 1.6
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "base",
        "stroke": [
          [
            "path",
            {
              "d": "M2.5 18.5h19"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 15.5l-1.5 3h18l-1.5-3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "layers",
    "pascal": "Layers",
    "label": "Layers",
    "tags": [
      "layers",
      "stack",
      "design",
      "ui"
    ],
    "motionDesc": "Stacked layers separate briefly in elevation",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "top",
        "kind": "launch",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stack",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "top",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4l8 4.2-8 4.2-8-4.2L12 4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stack",
        "stroke": [
          [
            "path",
            {
              "d": "M4 12.2l8 4.2 8-4.2"
            }
          ],
          [
            "path",
            {
              "d": "M4 16l8 4.2 8-4.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "lightbulb",
    "pascal": "Lightbulb",
    "label": "Lightbulb",
    "tags": [
      "ui",
      "idea",
      "tip",
      "spark",
      "bright",
      "creative"
    ],
    "motionDesc": "Idea lightbulb glows bright with a sparkle",
    "sound": {
      "preset": "sparkle",
      "family": "ui"
    },
    "motions": [
      {
        "part": "bulb",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "base",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M9 15.5c-.8-1.2-3-2.5-3-5.8a6 6 0 0 1 12 0c0 3.3-2.2 4.6-3 5.8H9Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "base",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 18h5"
            }
          ],
          [
            "path",
            {
              "d": "M10.2 20.5h3.6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "link",
    "pascal": "Link",
    "label": "Link",
    "tags": [
      "link",
      "url",
      "chain",
      "connect"
    ],
    "motionDesc": "Chain links interlock with a crisp snap",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "left",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "right",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "left",
        "stroke": [
          [
            "path",
            {
              "d": "M10 14a3.5 3.5 0 0 1 0-5l2-2a3.5 3.5 0 0 1 5 5l-1 1"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "right",
        "stroke": [
          [
            "path",
            {
              "d": "M14 10a3.5 3.5 0 0 1 0 5l-2 2a3.5 3.5 0 0 1-5-5l1-1"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "list-layout",
    "pascal": "ListLayout",
    "label": "List Layout",
    "tags": [
      "list",
      "rows",
      "items",
      "feed"
    ],
    "motionDesc": "List rows stagger in smoothly",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "dots",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lines",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "dots",
        "stroke": [
          [
            "circle",
            {
              "cx": 5.5,
              "cy": 7,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 5.5,
              "cy": 12,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 5.5,
              "cy": 17,
              "r": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lines",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 7H20"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 12H20"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 17H20"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "lock",
    "pascal": "Lock",
    "label": "Lock",
    "tags": [
      "lock",
      "secure",
      "private",
      "password"
    ],
    "motionDesc": "Padlock shackle clicks shut over body",
    "sound": {
      "preset": "lock",
      "family": "ui"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "shackle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 10.5,
              "width": "14",
              "height": 10,
              "rx": 2
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 15.5,
              "r": 1.1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "shackle",
        "stroke": [
          [
            "path",
            {
              "d": "M8 10.5V7.5a4 4 0 0 1 8 0v3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "log-in",
    "pascal": "LogIn",
    "label": "Log In",
    "tags": [
      "ui",
      "signin",
      "enter",
      "auth",
      "account",
      "access"
    ],
    "motionDesc": "Sign in arrow slides smoothly into the doorway",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "door",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "door",
        "stroke": [
          [
            "path",
            {
              "d": "M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M4 12h11"
            }
          ],
          [
            "path",
            {
              "d": "M11 8l4 4-4 4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "log-out",
    "pascal": "LogOut",
    "label": "Log Out",
    "tags": [
      "ui",
      "signout",
      "exit",
      "leave",
      "auth",
      "session"
    ],
    "motionDesc": "Sign out arrow slides briskly out the door",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "door",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "door",
        "stroke": [
          [
            "path",
            {
              "d": "M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M9 12h11"
            }
          ],
          [
            "path",
            {
              "d": "M16 8l4 4-4 4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "magic-wand",
    "pascal": "MagicWand",
    "label": "Magic Wand",
    "tags": [
      "ui",
      "ai",
      "enhance",
      "auto",
      "sparkle",
      "magic"
    ],
    "motionDesc": "Magic wand flicks with shimmering sparks",
    "sound": {
      "preset": "sparkle",
      "family": "ui"
    },
    "motions": [
      {
        "part": "wand",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stars",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "wand",
        "stroke": [
          [
            "path",
            {
              "d": "M4.2 17.5L15.5 6.2l2.3 2.3L6.5 19.8 4.2 17.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M13 8.7l2.3 2.3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stars",
        "stroke": [
          [
            "path",
            {
              "d": "M19 3.5v3"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 5h3"
            }
          ],
          [
            "path",
            {
              "d": "M9 3.5v2"
            }
          ],
          [
            "path",
            {
              "d": "M8 4.5h2"
            }
          ],
          [
            "path",
            {
              "d": "M19.5 13v2"
            }
          ],
          [
            "path",
            {
              "d": "M18.5 14h2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "mail",
    "pascal": "Mail",
    "label": "Mail",
    "tags": [
      "mail",
      "email",
      "inbox",
      "message",
      "envelope"
    ],
    "motionDesc": "Envelope flap folds cleanly with send swoosh",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "envelope",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "flap",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "envelope",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 5.5,
              "width": "17",
              "height": 13,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "flap",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 6.5L12 12.5l7.5-6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "map-pin",
    "pascal": "MapPin",
    "label": "Map Pin",
    "tags": [
      "location",
      "pin",
      "map",
      "place",
      "gps"
    ],
    "motionDesc": "Location pin drops with a crisp bounce",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "pin",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pin",
        "stroke": [
          [
            "path",
            {
              "d": "M12 20.5s6.5-5.6 6.5-10.5a6.5 6.5 0 1 0-13 0c0 4.9 6.5 10.5 6.5 10.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 10,
              "r": 2.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "map",
    "pascal": "Map",
    "label": "Map",
    "tags": [
      "map",
      "navigation",
      "travel",
      "directions"
    ],
    "motionDesc": "Folded map panels open slightly",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "panels",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "panels",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2v-13Z"
            }
          ],
          [
            "path",
            {
              "d": "M9 4.5v13"
            }
          ],
          [
            "path",
            {
              "d": "M15 6.5v13"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "maximize",
    "pascal": "Maximize",
    "label": "Maximize",
    "tags": [
      "maximize",
      "fullscreen",
      "expand",
      "zoom"
    ],
    "motionDesc": "Four corner brackets expand outward",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "corners",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "corners",
        "stroke": [
          [
            "path",
            {
              "d": "M4 9V4h5"
            }
          ],
          [
            "path",
            {
              "d": "M20 9V4h-5"
            }
          ],
          [
            "path",
            {
              "d": "M4 15v5h5"
            }
          ],
          [
            "path",
            {
              "d": "M20 15v5h-5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "megaphone",
    "pascal": "Megaphone",
    "label": "Megaphone",
    "tags": [
      "ui",
      "announce",
      "campaign",
      "broadcast",
      "marketing",
      "news"
    ],
    "motionDesc": "Megaphone tilts up to project an announcement",
    "sound": {
      "preset": "honk",
      "family": "ui"
    },
    "motions": [
      {
        "part": "horn",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "waves",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "horn",
        "stroke": [
          [
            "path",
            {
              "d": "M4 10.5h4l8.5-5v13l-8.5-5H4a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1Z"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 13.5l1.5 5.5h2.2l-1-5.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "waves",
        "stroke": [
          [
            "path",
            {
              "d": "M19 9.5a3.2 3.2 0 0 1 0 5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "menu",
    "pascal": "Menu",
    "label": "Menu",
    "tags": [
      "ui",
      "navigation",
      "hamburger",
      "list"
    ],
    "motionDesc": "Three menu lines slide in a staggered spring wave while the middle dot pops",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "top",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "mid",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "mic",
    "pascal": "Mic",
    "label": "Microphone",
    "tags": [
      "mic",
      "audio",
      "voice",
      "record",
      "podcast"
    ],
    "motionDesc": "Microphone capsule bounces smoothly on stand",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "capsule",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stand",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "capsule",
        "stroke": [
          [
            "rect",
            {
              "x": 9,
              "y": 3.5,
              "width": "6",
              "height": 10,
              "rx": 3
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stand",
        "stroke": [
          [
            "path",
            {
              "d": "M6 11a6 6 0 0 0 12 0"
            }
          ],
          [
            "path",
            {
              "d": "M12 17v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M9 20.5h6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "minimize",
    "pascal": "Minimize",
    "label": "Minimize",
    "tags": [
      "minimize",
      "shrink",
      "exit fullscreen"
    ],
    "motionDesc": "Four corner brackets pull inward",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "corners",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "corners",
        "stroke": [
          [
            "path",
            {
              "d": "M9 4v5H4"
            }
          ],
          [
            "path",
            {
              "d": "M15 4v5h5"
            }
          ],
          [
            "path",
            {
              "d": "M9 20v-5H4"
            }
          ],
          [
            "path",
            {
              "d": "M15 20v-5h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "minus",
    "pascal": "Minus",
    "label": "Minus",
    "tags": [
      "minus",
      "remove",
      "subtract",
      "dash"
    ],
    "motionDesc": "Minus bar pulses gently",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "bar",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "bar",
        "stroke": [
          [
            "path",
            {
              "d": "M5 12h14"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "monitor",
    "pascal": "Monitor",
    "label": "Monitor",
    "tags": [
      "ui",
      "desktop",
      "display",
      "screen",
      "computer",
      "workspace"
    ],
    "motionDesc": "Desktop monitor snaps crisply into focus",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "screen",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stand",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "screen",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 4,
              "width": "18",
              "height": 12.5,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stand",
        "stroke": [
          [
            "path",
            {
              "d": "M12 16.5V20"
            }
          ],
          [
            "path",
            {
              "d": "M8 20h8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "more-horizontal",
    "pascal": "MoreHorizontal",
    "label": "More Horizontal",
    "tags": [
      "more",
      "ellipsis",
      "options",
      "menu"
    ],
    "motionDesc": "Three option dots bounce in sequence",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "dots",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "dots",
        "stroke": [
          [
            "circle",
            {
              "cx": 6,
              "cy": 12,
              "r": 1.5
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 1.5
            }
          ],
          [
            "circle",
            {
              "cx": 18,
              "cy": 12,
              "r": 1.5
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "more-vertical",
    "pascal": "MoreVertical",
    "label": "More Vertical",
    "tags": [
      "ui",
      "menu",
      "options",
      "ellipsis",
      "kebab",
      "actions"
    ],
    "motionDesc": "Vertical menu dots bounce in sequence",
    "sound": {
      "preset": "flick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "dots",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "mid",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "dots",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 5.5,
              "r": 1.5
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 18.5,
              "r": 1.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "mid",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 1.5
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "move-arrows",
    "pascal": "MoveArrows",
    "label": "Move Arrows",
    "tags": [
      "ui",
      "drag",
      "pan",
      "position",
      "arrows",
      "cursor"
    ],
    "motionDesc": "Four way move cross glides smoothly",
    "sound": {
      "preset": "whoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "axes",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tips",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "axes",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5v17"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12h17"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tips",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 6L12 3.5 14.5 6"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 18L12 20.5 14.5 18"
            }
          ],
          [
            "path",
            {
              "d": "M6 9.5L3.5 12 6 14.5"
            }
          ],
          [
            "path",
            {
              "d": "M18 9.5L20.5 12 18 14.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "music-note",
    "pascal": "MusicNote",
    "label": "Music Note",
    "tags": [
      "ui",
      "audio",
      "song",
      "melody",
      "sound",
      "playlist"
    ],
    "motionDesc": "Beamed eighth notes bounce to the melody",
    "sound": {
      "preset": "chime",
      "family": "ui"
    },
    "motions": [
      {
        "part": "notes",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "beam",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "notes",
        "stroke": [
          [
            "circle",
            {
              "cx": 7,
              "cy": 17.5,
              "r": 2.5
            }
          ],
          [
            "circle",
            {
              "cx": 17,
              "cy": 15.5,
              "r": 2.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "beam",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 17.5V6.5l10-2v11"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 10l10-2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "palette",
    "pascal": "Palette",
    "label": "Color Palette",
    "tags": [
      "ui",
      "design",
      "art",
      "theme",
      "color",
      "paint"
    ],
    "motionDesc": "Artist palette tilts with vibrant paint swatches",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "board",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "swatches",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "board",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5a8.5 8.5 0 0 0 0 17h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.6A2.8 2.8 0 0 0 20.5 11 8.5 8.5 0 0 0 12 3.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "swatches",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 9.5,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 7.5,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 15.8,
              "cy": 9.2,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 7.8,
              "cy": 13.8,
              "r": 1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "paperclip",
    "pascal": "Paperclip",
    "label": "Paperclip",
    "tags": [
      "attach",
      "paperclip",
      "file",
      "upload"
    ],
    "motionDesc": "Paperclip bends gently with metallic snap",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "clip",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "clip",
        "stroke": [
          [
            "path",
            {
              "d": "M18.5 10.5l-7.8 7.8a4.2 4.2 0 0 1-6-6l8.5-8.5a2.8 2.8 0 0 1 4 4l-8.2 8.2a1.4 1.4 0 0 1-2-2l7.2-7.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "pause",
    "pascal": "Pause",
    "label": "Pause",
    "tags": [
      "pause",
      "stop",
      "hold",
      "media"
    ],
    "motionDesc": "Dual pause bars settle firmly in place",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "bars",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "bars",
        "stroke": [
          [
            "rect",
            {
              "x": 6,
              "y": 5,
              "width": "4",
              "height": 14,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 14,
              "y": 5,
              "width": "4",
              "height": 14,
              "rx": 1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "phone",
    "pascal": "Phone",
    "label": "Phone",
    "tags": [
      "phone",
      "call",
      "contact",
      "mobile"
    ],
    "motionDesc": "Handset vibrates briefly like an incoming ring",
    "sound": {
      "preset": "bell",
      "family": "ui"
    },
    "motions": [
      {
        "part": "handset",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "handset",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 4h3l1.5 4-2 1.8a11 11 0 0 0 5.2 5.2l1.8-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "pin",
    "pascal": "Pin",
    "label": "Pin",
    "tags": [
      "pin",
      "tack",
      "sticky",
      "save"
    ],
    "motionDesc": "Pushpin presses firmly into place",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "head",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "needle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M9 4h6l-1 5 3 3H7l3-3-1-5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "needle",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12v8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "play",
    "pascal": "Play",
    "label": "Play",
    "tags": [
      "play",
      "start",
      "video",
      "audio",
      "media"
    ],
    "motionDesc": "Play triangle nudges crisply forward",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "triangle",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "triangle",
        "stroke": [
          [
            "path",
            {
              "d": "M7 5.2l12 6.8-12 6.8V5.2Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "plus",
    "pascal": "Plus",
    "label": "Plus",
    "tags": [
      "ui",
      "add",
      "create",
      "new"
    ],
    "motionDesc": "Cross rotates 90\u00b0 with snappy spring overshoot while the corner dot pops",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "cross",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "printer",
    "pascal": "Printer",
    "label": "Printer",
    "tags": [
      "ui",
      "print",
      "paper",
      "document",
      "office",
      "hardware"
    ],
    "motionDesc": "Fresh printed sheet slides out cleanly",
    "sound": {
      "preset": "crumple",
      "family": "ui"
    },
    "motions": [
      {
        "part": "body",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "paper",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M6.5 9V4h11v5"
            }
          ],
          [
            "rect",
            {
              "x": 3,
              "y": 9,
              "width": "18",
              "height": 8,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "paper",
        "stroke": [
          [
            "rect",
            {
              "x": 6.5,
              "y": 13.5,
              "width": "11",
              "height": 6.5,
              "rx": 0.8
            }
          ],
          [
            "path",
            {
              "d": "M9 16.5h6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "redo-arrow",
    "pascal": "RedoArrow",
    "label": "Redo Arrow",
    "tags": [
      "ui",
      "history",
      "forward",
      "editor",
      "action",
      "redo"
    ],
    "motionDesc": "Redo arrow flicks clockwise to restore",
    "sound": {
      "preset": "flick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "arc",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arc",
        "stroke": [
          [
            "path",
            {
              "d": "M19.5 9H10a5.5 5.5 0 1 0 0 11h5.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M15.5 5l4 4-4 4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "refresh",
    "pascal": "Refresh",
    "label": "Refresh",
    "tags": [
      "refresh",
      "reload",
      "sync",
      "retry"
    ],
    "motionDesc": "Circular arrow rotates briskly 360 degrees",
    "sound": {
      "preset": "whoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "arc",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arc",
        "stroke": [
          [
            "path",
            {
              "d": "M19.5 12a7.5 7.5 0 1 1-2.2-5.3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M19.5 4.5v4.2h-4.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "repeat-loop",
    "pascal": "RepeatLoop",
    "label": "Repeat Loop",
    "tags": [
      "ui",
      "media",
      "cycle",
      "loop",
      "replay",
      "sync"
    ],
    "motionDesc": "Repeat loop arrows zip smoothly around",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "top-arc",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bot-arc",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "top-arc",
        "stroke": [
          [
            "path",
            {
              "d": "M17 4l3 3-3 3"
            }
          ],
          [
            "path",
            {
              "d": "M4 11V9a2 2 0 0 1 2-2h14"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bot-arc",
        "stroke": [
          [
            "path",
            {
              "d": "M7 20l-3-3 3-3"
            }
          ],
          [
            "path",
            {
              "d": "M20 13v2a2 2 0 0 1-2 2H4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "rewind",
    "pascal": "Rewind",
    "label": "Rewind",
    "tags": [
      "ui",
      "media",
      "back",
      "video",
      "audio",
      "seek"
    ],
    "motionDesc": "Rewind triangles zip swiftly to the left",
    "sound": {
      "preset": "whoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "lead",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "trail",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lead",
        "stroke": [
          [
            "path",
            {
              "d": "M11.5 6.5L4 12l7.5 5.5V6.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "trail",
        "stroke": [
          [
            "path",
            {
              "d": "M20.5 6.5L13 12l7.5 5.5V6.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "rotate-cw",
    "pascal": "RotateCw",
    "label": "Rotate Clockwise",
    "tags": [
      "ui",
      "turn",
      "spin",
      "orient",
      "image",
      "rotate"
    ],
    "motionDesc": "Circular arrow spins cleanly clockwise",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "arc",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arc",
        "stroke": [
          [
            "path",
            {
              "d": "M20 12a8 8 0 1 1-2.3-5.6L20 8.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M20 4v4.5h-4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "save-disk",
    "pascal": "SaveDisk",
    "label": "Save Disk",
    "tags": [
      "ui",
      "save",
      "floppy",
      "disk",
      "store",
      "persist"
    ],
    "motionDesc": "Save diskette snaps cleanly into storage",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "disk",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "shutter",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "disk",
        "stroke": [
          [
            "path",
            {
              "d": "M5 4h11l4 4v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V5.5A1.5 1.5 0 0 1 5 4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "shutter",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 4v5h8V4"
            }
          ],
          [
            "rect",
            {
              "x": 7.5,
              "y": 13.5,
              "width": "9",
              "height": 7,
              "rx": 0.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "scissors",
    "pascal": "Scissors",
    "label": "Scissors",
    "tags": [
      "ui",
      "cut",
      "edit",
      "trim",
      "clip",
      "craft"
    ],
    "motionDesc": "Scissors blades snip briskly together",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "rings",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "blades",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "rings",
        "stroke": [
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 7,
              "r": 2.8
            }
          ],
          [
            "circle",
            {
              "cx": 6.5,
              "cy": 17,
              "r": 2.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "blades",
        "stroke": [
          [
            "path",
            {
              "d": "M8.8 8.8L19.5 17"
            }
          ],
          [
            "path",
            {
              "d": "M8.8 15.2L19.5 7"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "search",
    "pascal": "Search",
    "label": "Search",
    "tags": [
      "ui",
      "find",
      "magnifier",
      "lookup"
    ],
    "motionDesc": "Magnifying glass scans with a playful spring sweep and settles back",
    "sound": {
      "preset": "ping",
      "family": "ui"
    },
    "motions": [
      {
        "part": "lens",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "send-plane",
    "pascal": "SendPlane",
    "label": "Send Plane",
    "tags": [
      "ui",
      "send",
      "message",
      "telegram",
      "submit",
      "paper-plane"
    ],
    "motionDesc": "Paper plane launches upward with a light swoosh",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "plane",
        "kind": "launch",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "fold",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "plane",
        "stroke": [
          [
            "path",
            {
              "d": "M20.5 3.5L3.5 10.5l6.5 2.8 2.8 6.7 7.7-16.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "fold",
        "stroke": [
          [
            "path",
            {
              "d": "M10 13.3L20.5 3.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "settings",
    "pascal": "Settings",
    "label": "Settings",
    "tags": [
      "ui",
      "gear",
      "preferences",
      "config"
    ],
    "motionDesc": "Gear rotates 90\u00b0 with crisp mechanical spring overshoot",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "gear",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "share",
    "pascal": "Share",
    "label": "Share",
    "tags": [
      "ui",
      "export",
      "upload",
      "send"
    ],
    "motionDesc": "Upward share arrow launches cleanly out of the tray and springs back",
    "sound": {
      "preset": "swoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "arrow",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tray",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "shield",
    "pascal": "Shield",
    "label": "Shield",
    "tags": [
      "shield",
      "protect",
      "security",
      "trust"
    ],
    "motionDesc": "Protective shield pulses solidly",
    "sound": {
      "preset": "lock",
      "family": "ui"
    },
    "motions": [
      {
        "part": "shield",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "shield",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3l7.5 3v5.5c0 4.6-3.1 7.9-7.5 9.5-4.4-1.6-7.5-4.9-7.5-9.5V6L12 3Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "shuffle",
    "pascal": "Shuffle",
    "label": "Shuffle",
    "tags": [
      "ui",
      "random",
      "music",
      "mix",
      "playlist",
      "media"
    ],
    "motionDesc": "Crossing shuffle arrows zip into a fresh order",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "lane-a",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lane-b",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "lane-a",
        "stroke": [
          [
            "path",
            {
              "d": "M4 17h3.5l8-10H20"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 4.5L20 7l-2.5 2.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lane-b",
        "stroke": [
          [
            "path",
            {
              "d": "M4 7h3.5l8 10H20"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 14.5L20 17l-2.5 2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "sidebar-left",
    "pascal": "SidebarLeft",
    "label": "Sidebar Left",
    "tags": [
      "ui",
      "panel",
      "drawer",
      "navigation",
      "layout",
      "app"
    ],
    "motionDesc": "Left sidebar drawer snaps smoothly open",
    "sound": {
      "preset": "snap",
      "family": "ui"
    },
    "motions": [
      {
        "part": "window",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rail",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "window",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 4,
              "width": "17",
              "height": 16,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "rail",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 4v16"
            }
          ],
          [
            "path",
            {
              "d": "M5.8 8.5h1.5"
            }
          ],
          [
            "path",
            {
              "d": "M5.8 11.5h1.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "sliders",
    "pascal": "Sliders",
    "label": "Sliders",
    "tags": [
      "sliders",
      "controls",
      "preferences",
      "equalizer"
    ],
    "motionDesc": "Control knobs glide along horizontal rails",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "rails",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "knobs",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "rails",
        "stroke": [
          [
            "path",
            {
              "d": "M4 7h16"
            }
          ],
          [
            "path",
            {
              "d": "M4 12h16"
            }
          ],
          [
            "path",
            {
              "d": "M4 17h16"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "knobs",
        "stroke": [
          [
            "circle",
            {
              "cx": 9,
              "cy": 7,
              "r": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 15,
              "cy": 12,
              "r": 1.8
            }
          ],
          [
            "circle",
            {
              "cx": 10,
              "cy": 17,
              "r": 1.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "smartphone",
    "pascal": "Smartphone",
    "label": "Smartphone",
    "tags": [
      "ui",
      "mobile",
      "phone",
      "ios",
      "android",
      "device"
    ],
    "motionDesc": "Smartphone pings brightly on notification",
    "sound": {
      "preset": "ping",
      "family": "ui"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bar",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "frame",
        "stroke": [
          [
            "rect",
            {
              "x": 6,
              "y": 3,
              "width": "12",
              "height": 18,
              "rx": 2.4
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bar",
        "stroke": [
          [
            "path",
            {
              "d": "M10 18h4"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 5.8h3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "sort",
    "pascal": "Sort",
    "label": "Sort",
    "tags": [
      "sort",
      "order",
      "ascending",
      "descending"
    ],
    "motionDesc": "Up and down sort arrows swap gently",
    "sound": {
      "preset": "zip",
      "family": "ui"
    },
    "motions": [
      {
        "part": "up",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "down",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "up",
        "stroke": [
          [
            "path",
            {
              "d": "M8 19V5"
            }
          ],
          [
            "path",
            {
              "d": "M5 8l3-3 3 3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "down",
        "stroke": [
          [
            "path",
            {
              "d": "M16 5v14"
            }
          ],
          [
            "path",
            {
              "d": "M13 16l3 3 3-3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "speaker",
    "pascal": "Speaker",
    "label": "Speaker",
    "tags": [
      "ui",
      "audio",
      "bass",
      "sound",
      "music",
      "hi-fi"
    ],
    "motionDesc": "Speaker woofer cone thumps warmly to the bass",
    "sound": {
      "preset": "drum",
      "family": "ui"
    },
    "motions": [
      {
        "part": "cabinet",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cones",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cabinet",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 3,
              "width": "14",
              "height": 18,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cones",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 7.5,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 14.8,
              "r": 3.4
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 14.8,
              "r": 0.9
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "star",
    "pascal": "Star",
    "label": "Star",
    "tags": [
      "star",
      "favorite",
      "rating",
      "featured"
    ],
    "motionDesc": "Star scales up with a celebratory sparkle",
    "sound": {
      "preset": "sparkle",
      "family": "ui"
    },
    "motions": [
      {
        "part": "star",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "star",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 16.7l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8L12 3.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "stopwatch",
    "pascal": "Stopwatch",
    "label": "Stopwatch",
    "tags": [
      "ui",
      "timer",
      "speed",
      "race",
      "time",
      "lap"
    ],
    "motionDesc": "Stopwatch hand ticks forward with precision",
    "sound": {
      "preset": "tick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "dial",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "crown",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "dial",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 13.2,
              "r": 7.2
            }
          ],
          [
            "path",
            {
              "d": "M12 13.2l2.8-2.8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "crown",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 3.5h5"
            }
          ],
          [
            "path",
            {
              "d": "M12 3.5V6"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 6.8l1.8-1.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "trash",
    "pascal": "Trash",
    "label": "Trash",
    "tags": [
      "trash",
      "delete",
      "remove",
      "bin"
    ],
    "motionDesc": "Trash lid lifts slightly before snapping shut",
    "sound": {
      "preset": "crumple",
      "family": "ui"
    },
    "motions": [
      {
        "part": "bin",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lid",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bin",
        "stroke": [
          [
            "path",
            {
              "d": "M6 7h12l-1 13a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 20L6 7Z"
            }
          ],
          [
            "path",
            {
              "d": "M10 11v6"
            }
          ],
          [
            "path",
            {
              "d": "M14 11v6"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lid",
        "stroke": [
          [
            "path",
            {
              "d": "M4 7h16"
            }
          ],
          [
            "path",
            {
              "d": "M9 7V4.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V7"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "undo-arrow",
    "pascal": "UndoArrow",
    "label": "Undo Arrow",
    "tags": [
      "ui",
      "history",
      "back",
      "revert",
      "editor",
      "undo"
    ],
    "motionDesc": "Undo arrow flicks counter clockwise to revert",
    "sound": {
      "preset": "flick",
      "family": "ui"
    },
    "motions": [
      {
        "part": "arc",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arc",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 9H14a5.5 5.5 0 1 1 0 11H8.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 5l-4 4 4 4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "unlock",
    "pascal": "Unlock",
    "label": "Unlock",
    "tags": [
      "unlock",
      "open",
      "access",
      "security"
    ],
    "motionDesc": "Padlock shackle springs open cleanly",
    "sound": {
      "preset": "lock",
      "family": "ui"
    },
    "motions": [
      {
        "part": "body",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "shackle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 10.5,
              "width": "14",
              "height": 10,
              "rx": 2
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 15.5,
              "r": 1.1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "shackle",
        "stroke": [
          [
            "path",
            {
              "d": "M8 10.5V7.5a4 4 0 0 1 7.6-1.6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "upload",
    "pascal": "Upload",
    "label": "Upload",
    "tags": [
      "upload",
      "export",
      "send",
      "share"
    ],
    "motionDesc": "Upload arrow springs upward out of tray",
    "sound": {
      "preset": "whoosh",
      "family": "ui"
    },
    "motions": [
      {
        "part": "tray",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tray",
        "stroke": [
          [
            "path",
            {
              "d": "M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M12 15V4"
            }
          ],
          [
            "path",
            {
              "d": "M8 8l4-4 4 4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "user",
    "pascal": "User",
    "label": "User",
    "tags": [
      "ui",
      "profile",
      "account",
      "person"
    ],
    "motionDesc": "Head nods gently while shoulders lift and the signature dot pings",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "head",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "shoulders",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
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
        "fill": []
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
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "users",
    "pascal": "Users",
    "label": "Users",
    "tags": [
      "users",
      "team",
      "group",
      "people",
      "community"
    ],
    "motionDesc": "Team avatars pop gently in unison",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "main",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "second",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "main",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 8.5,
              "r": 3
            }
          ],
          [
            "path",
            {
              "d": "M3.5 19.5a6 6 0 0 1 12 0"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "second",
        "stroke": [
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 9.5,
              "r": 2.2
            }
          ],
          [
            "path",
            {
              "d": "M16.5 14a4.5 4.5 0 0 1 4 4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "video",
    "pascal": "Video",
    "label": "Video",
    "tags": [
      "video",
      "film",
      "record",
      "camera",
      "media"
    ],
    "motionDesc": "Video camera lens pulses while recording",
    "sound": {
      "preset": "shutter",
      "family": "ui"
    },
    "motions": [
      {
        "part": "body",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lens",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 6.5,
              "width": "12.5",
              "height": 11,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lens",
        "stroke": [
          [
            "path",
            {
              "d": "M16 10l4.5-2.5v9L16 14v-4Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "volume-high",
    "pascal": "VolumeHigh",
    "label": "Volume High",
    "tags": [
      "volume",
      "sound",
      "audio",
      "speaker"
    ],
    "motionDesc": "Sound waves radiate outward from speaker cone",
    "sound": {
      "preset": "chime",
      "family": "ui"
    },
    "motions": [
      {
        "part": "speaker",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "waves",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "speaker",
        "stroke": [
          [
            "path",
            {
              "d": "M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "waves",
        "stroke": [
          [
            "path",
            {
              "d": "M15.5 9a4.5 4.5 0 0 1 0 6"
            }
          ],
          [
            "path",
            {
              "d": "M18 6.5a8 8 0 0 1 0 11"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "volume-mute",
    "pascal": "VolumeMute",
    "label": "Volume Mute",
    "tags": [
      "mute",
      "silent",
      "sound off",
      "speaker"
    ],
    "motionDesc": "Cross marks crisply beside muted speaker",
    "sound": {
      "preset": "pop",
      "family": "ui"
    },
    "motions": [
      {
        "part": "speaker",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cross",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "speaker",
        "stroke": [
          [
            "path",
            {
              "d": "M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M16 9.5l4 5"
            }
          ],
          [
            "path",
            {
              "d": "M20 9.5l-4 5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "ui",
    "name": "wifi",
    "pascal": "Wifi",
    "label": "Wi-Fi",
    "tags": [
      "wifi",
      "wireless",
      "internet",
      "signal"
    ],
    "motionDesc": "Signal arcs radiate upward from emitter dot",
    "sound": {
      "preset": "ping",
      "family": "ui"
    },
    "motions": [
      {
        "part": "arcs",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arcs",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 9.5a13 13 0 0 1 17 0"
            }
          ],
          [
            "path",
            {
              "d": "M6.8 13a8.2 8.2 0 0 1 10.4 0"
            }
          ],
          [
            "path",
            {
              "d": "M10 16.2a3.5 3.5 0 0 1 4 0"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dot",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 19,
              "r": 1.1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "acorn",
    "pascal": "Acorn",
    "label": "Acorn",
    "tags": [
      "nature",
      "autumn",
      "oak",
      "forest",
      "nut",
      "fall"
    ],
    "motionDesc": "Oak acorn taps softly on the forest floor",
    "sound": {
      "preset": "wood",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "cap",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "nut",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cap",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 10.5C5.5 7 8.4 5 12 5s6.5 2 6.5 5.5H5.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 5V3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "nut",
        "stroke": [
          [
            "path",
            {
              "d": "M6.8 10.5h10.4v2.5c0 3.8-2.3 6.5-5.2 7.5-2.9-1-5.2-3.7-5.2-7.5v-2.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "aurora",
    "pascal": "Aurora",
    "label": "Aurora",
    "tags": [
      "weather",
      "sky",
      "night",
      "northern-lights",
      "stars",
      "nature"
    ],
    "motionDesc": "Aurora curtains shimmer gracefully across the night sky",
    "sound": {
      "preset": "sparkle",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "ribbons",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stars",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "ribbons",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 16c2-5 4.5-7 7-5s4.5 2 7-5"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 19.5c2-4 4.5-5.5 7-4s4.5 1.5 7-4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stars",
        "stroke": [
          [
            "circle",
            {
              "cx": 6,
              "cy": 5.5,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 4.8,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 19.5,
              "cy": 14,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "bird",
    "pascal": "Bird",
    "label": "Bird",
    "tags": [
      "bird",
      "fly",
      "chirp",
      "nature",
      "wildlife"
    ],
    "motionDesc": "Bird wing flaps gently in flight",
    "sound": {
      "preset": "chirp",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "eye",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M16 7a3 3 0 0 0-3 3v1c-3.5 0-6.5-1.5-9-4 0 5 2.5 9.5 7.5 11 4.5 0 7.5-3 7.5-7.5V9l2-1.5L19 7h-3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "eye",
        "stroke": [
          [
            "circle",
            {
              "cx": 15.5,
              "cy": 9.2,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "butterfly",
    "pascal": "Butterfly",
    "label": "Butterfly",
    "tags": [
      "nature",
      "insect",
      "spring",
      "wings",
      "garden",
      "wildlife"
    ],
    "motionDesc": "Butterfly wings flutter delicately",
    "sound": {
      "preset": "chirp",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "wings",
        "kind": "launch",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "body",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "wings",
        "stroke": [
          [
            "path",
            {
              "d": "M12 10.5C9.5 6 4 4.5 3.5 8.5c-.4 3 2.5 4.2 5 4.2-2.2.8-3.8 2.8-2.5 5 1.5 2.4 5 .5 6-3.2v-4Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 10.5c2.5-4.5 8-6 8.5-2 .4 3-2.5 4.2-5 4.2 2.2.8 3.8 2.8 2.5 5-1.5 2.4-5 .5-6-3.2v-4Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "body",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7v11"
            }
          ],
          [
            "path",
            {
              "d": "M12 7L10 4.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 7l2-2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "cactus",
    "pascal": "Cactus",
    "label": "Cactus",
    "tags": [
      "nature",
      "desert",
      "plant",
      "succulent",
      "dry",
      "botanical"
    ],
    "motionDesc": "Desert saguaro cactus pops upright",
    "sound": {
      "preset": "pop",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "stem",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arms",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "stem",
        "stroke": [
          [
            "rect",
            {
              "x": 9.8,
              "y": 4,
              "width": "4.4",
              "height": 16.5,
              "rx": 2.2
            }
          ],
          [
            "path",
            {
              "d": "M5 20.5h14"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arms",
        "stroke": [
          [
            "path",
            {
              "d": "M9.8 14H6.5a2 2 0 0 1-2-2V8.5"
            }
          ],
          [
            "path",
            {
              "d": "M14.2 12h3.3a2 2 0 0 0 2-2V7"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "campfire",
    "pascal": "Campfire",
    "label": "Campfire",
    "tags": [
      "nature",
      "camping",
      "fire",
      "outdoors",
      "warm",
      "wood"
    ],
    "motionDesc": "Campfire flame flickers above crossed logs",
    "sound": {
      "preset": "wood",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "flame",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "logs",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "flame",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5c2.5 2.8 4.8 5.2 4.8 8.2a4.8 4.8 0 0 1-9.6 0c0-3 2.3-5.4 4.8-8.2Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "logs",
        "stroke": [
          [
            "path",
            {
              "d": "M4 20.5l16-4"
            }
          ],
          [
            "path",
            {
              "d": "M20 20.5l-16-4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "cloud-sun",
    "pascal": "CloudSun",
    "label": "Partly Cloudy",
    "tags": [
      "weather",
      "forecast",
      "sun",
      "cloud",
      "sky",
      "day"
    ],
    "motionDesc": "Warm sun peeks gently behind a drifting cloud",
    "sound": {
      "preset": "chime",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "sun",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 19.5h11a3.5 3.5 0 0 0 .5-7 5 5 0 0 0-9.6-1.2A3.8 3.8 0 0 0 6.5 19.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "sun",
        "stroke": [
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 8,
              "r": 2.6
            }
          ],
          [
            "path",
            {
              "d": "M16.5 3.5v1"
            }
          ],
          [
            "path",
            {
              "d": "M20.5 8h1"
            }
          ],
          [
            "path",
            {
              "d": "M19.5 5l.8-.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "cloud",
    "pascal": "Cloud",
    "label": "Cloud",
    "tags": [
      "cloud",
      "sky",
      "overcast",
      "weather"
    ],
    "motionDesc": "Cloud drifts smoothly across the sky",
    "sound": {
      "preset": "whoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M7 18h10.5a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 7.2 8.5 4 4 0 0 0 7 18Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "clover",
    "pascal": "Clover",
    "label": "Four Leaf Clover",
    "tags": [
      "nature",
      "luck",
      "plant",
      "green",
      "spring",
      "leaf"
    ],
    "motionDesc": "Lucky four leaf clover sways cheerfully",
    "sound": {
      "preset": "chirp",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "leaves",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stem",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "leaves",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.2,
              "cy": 8.5,
              "r": 3
            }
          ],
          [
            "circle",
            {
              "cx": 14.8,
              "cy": 8.5,
              "r": 3
            }
          ],
          [
            "circle",
            {
              "cx": 9.2,
              "cy": 14,
              "r": 3
            }
          ],
          [
            "circle",
            {
              "cx": 14.8,
              "cy": 14,
              "r": 3
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M12 15.5c0 2.5.8 4.2 2.5 5.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "comet",
    "pascal": "Comet",
    "label": "Comet",
    "tags": [
      "nature",
      "space",
      "meteor",
      "star",
      "sky",
      "night"
    ],
    "motionDesc": "Blazing comet streaks swiftly across the sky",
    "sound": {
      "preset": "whoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "head",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tail",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "head",
        "stroke": [
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 16.5,
              "r": 3.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tail",
        "stroke": [
          [
            "path",
            {
              "d": "M10.2 13.8L19.5 4.5"
            }
          ],
          [
            "path",
            {
              "d": "M13 15.5l6.5-6.5"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 11l6.5-6.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "compass",
    "pascal": "Compass",
    "label": "Compass",
    "tags": [
      "compass",
      "explore",
      "direction",
      "navigate"
    ],
    "motionDesc": "Compass needle swings cleanly to true north",
    "sound": {
      "preset": "tick",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "ring",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "needle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "ring",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "needle",
        "stroke": [
          [
            "path",
            {
              "d": "M15.2 8.8l-1.8 4.6-4.6 1.8 1.8-4.6 4.6-1.8Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "coral",
    "pascal": "Coral",
    "label": "Ocean Coral",
    "tags": [
      "nature",
      "reef",
      "ocean",
      "sea",
      "marine",
      "underwater"
    ],
    "motionDesc": "Ocean reef coral sways gently with the current",
    "sound": {
      "preset": "water",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "branches",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "base",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "branches",
        "stroke": [
          [
            "path",
            {
              "d": "M12 20V6"
            }
          ],
          [
            "path",
            {
              "d": "M12 15L7 10V6"
            }
          ],
          [
            "path",
            {
              "d": "M12 13l5-5V4.5"
            }
          ],
          [
            "path",
            {
              "d": "M7 10L4.5 11"
            }
          ],
          [
            "path",
            {
              "d": "M17 11l2.5-1.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "base",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 20.5h11"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "crescent-stars",
    "pascal": "CrescentStars",
    "label": "Night Sky",
    "tags": [
      "weather",
      "moon",
      "stars",
      "night",
      "sleep",
      "dark-mode"
    ],
    "motionDesc": "Crescent moon and night stars twinkle softly",
    "sound": {
      "preset": "sparkle",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "moon",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stars",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "moon",
        "stroke": [
          [
            "path",
            {
              "d": "M18 14.5A6.8 6.8 0 0 1 9.5 6a7.2 7.2 0 1 0 8.5 8.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stars",
        "stroke": [
          [
            "path",
            {
              "d": "M17 4v3"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 5.5h3"
            }
          ],
          [
            "circle",
            {
              "cx": 19.5,
              "cy": 9.5,
              "r": 0.9
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "droplet",
    "pascal": "Droplet",
    "label": "Droplet",
    "tags": [
      "water",
      "drop",
      "rain",
      "hydration"
    ],
    "motionDesc": "Water droplet ripples softly upon landing",
    "sound": {
      "preset": "water",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "drop",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "drop",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5s6.5 6.8 6.5 11.2a6.5 6.5 0 1 1-13 0C5.5 10.3 12 3.5 12 3.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "eclipse",
    "pascal": "Eclipse",
    "label": "Solar Eclipse",
    "tags": [
      "weather",
      "space",
      "sun",
      "moon",
      "astronomy",
      "corona"
    ],
    "motionDesc": "Eclipse ring glows softly as spheres align",
    "sound": {
      "preset": "chime",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "disc",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "corona",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "disc",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 6.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "corona",
        "stroke": [
          [
            "path",
            {
              "d": "M14.5 5.8A6.5 6.5 0 0 0 14.5 18.2"
            }
          ],
          [
            "path",
            {
              "d": "M12 3v1"
            }
          ],
          [
            "path",
            {
              "d": "M12 20v1"
            }
          ],
          [
            "path",
            {
              "d": "M3 12h1"
            }
          ],
          [
            "path",
            {
              "d": "M20 12h1"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "feather",
    "pascal": "Feather",
    "label": "Feather",
    "tags": [
      "nature",
      "bird",
      "light",
      "quill",
      "write",
      "soft"
    ],
    "motionDesc": "Light quill feather drifts downward gently",
    "sound": {
      "preset": "whoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "plume",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "quill",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "plume",
        "stroke": [
          [
            "path",
            {
              "d": "M19.5 4.5c-4.5 0-9.5 2.5-12 7.5l4.5 4.5c5-2.5 7.5-7.5 7.5-12Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "quill",
        "stroke": [
          [
            "path",
            {
              "d": "M4 20L16 8"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 11.5h4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "fish",
    "pascal": "Fish",
    "label": "Fish",
    "tags": [
      "fish",
      "ocean",
      "sea",
      "aquatic",
      "nature"
    ],
    "motionDesc": "Fish tail wags smoothly forward",
    "sound": {
      "preset": "water",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "eye",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M4 12c2.8-4 7-5.5 11.5-3.5L20 6v12l-4.5-2.5C11 17.5 6.8 16 4 12Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "eye",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 11.2,
              "r": 0.9
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "flame",
    "pascal": "Flame",
    "label": "Flame",
    "tags": [
      "fire",
      "flame",
      "hot",
      "trending",
      "energy"
    ],
    "motionDesc": "Flame tongue flickers lively upward",
    "sound": {
      "preset": "whoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "outer",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "outer",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5c3.5 3.5 6 6.8 6 10.5a6 6 0 1 1-12 0c0-2.5 1.2-4.8 3-6.8.2 1.8 1.2 2.8 2 2.8.5-2.5 1-4.8 1-6.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "flower",
    "pascal": "Flower",
    "label": "Flower",
    "tags": [
      "flower",
      "bloom",
      "garden",
      "spring",
      "nature"
    ],
    "motionDesc": "Blossom spins gently around center pistil",
    "sound": {
      "preset": "chirp",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "petals",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "center",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "petals",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 7,
              "r": 2.6
            }
          ],
          [
            "circle",
            {
              "cx": 17,
              "cy": 12,
              "r": 2.6
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 17,
              "r": 2.6
            }
          ],
          [
            "circle",
            {
              "cx": 7,
              "cy": 12,
              "r": 2.6
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "center",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "fog",
    "pascal": "Fog",
    "label": "Fog Mist",
    "tags": [
      "weather",
      "mist",
      "haze",
      "cloud",
      "morning",
      "forecast"
    ],
    "motionDesc": "Morning mist drifts softly beneath the cloud",
    "sound": {
      "preset": "rain",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "mist",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 14h11a3 3 0 0 0 .4-6A4.5 4.5 0 0 0 9 6.8 3.5 3.5 0 0 0 6.5 14Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "mist",
        "stroke": [
          [
            "path",
            {
              "d": "M4 17h16"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 20.5h11"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "globe",
    "pascal": "Globe",
    "label": "Globe",
    "tags": [
      "globe",
      "earth",
      "world",
      "web",
      "planet"
    ],
    "motionDesc": "World meridians rotate smoothly",
    "sound": {
      "preset": "ping",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "sphere",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "grid",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sphere",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 8.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "grid",
        "stroke": [
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 12,
              "rx": 4,
              "ry": 8.5
            }
          ],
          [
            "path",
            {
              "d": "M3.8 12h16.4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "hail",
    "pascal": "Hail",
    "label": "Hailstorm",
    "tags": [
      "weather",
      "ice",
      "storm",
      "cloud",
      "cold",
      "forecast"
    ],
    "motionDesc": "Ice pellets patter sharply from the storm cloud",
    "sound": {
      "preset": "rain",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pellets",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 13.5h11a3.2 3.2 0 0 0 .5-6.4A4.8 4.8 0 0 0 8.5 6 3.6 3.6 0 0 0 6.5 13.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pellets",
        "stroke": [
          [
            "circle",
            {
              "cx": 8,
              "cy": 17,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 19.5,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 16,
              "cy": 17,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 16,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "honeybee",
    "pascal": "Honeybee",
    "label": "Honeybee",
    "tags": [
      "nature",
      "bee",
      "insect",
      "pollen",
      "honey",
      "buzz"
    ],
    "motionDesc": "Honeybee flutters with a soft buzz",
    "sound": {
      "preset": "buzz",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wings",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 13.5,
              "rx": 4.5,
              "ry": 5.5
            }
          ],
          [
            "path",
            {
              "d": "M8 12h8"
            }
          ],
          [
            "path",
            {
              "d": "M8.2 15.2h7.6"
            }
          ],
          [
            "path",
            {
              "d": "M10 8.5L8.5 6"
            }
          ],
          [
            "path",
            {
              "d": "M14 8.5L15.5 6"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "wings",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 11.5c-3.2-.5-4.5-3-3-4.8 1.5-1.5 4.2-.2 5 2.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 11.5c3.2-.5 4.5-3 3-4.8-1.5-1.5-4.2-.2-5 2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "island",
    "pascal": "Island",
    "label": "Tropical Island",
    "tags": [
      "nature",
      "beach",
      "tropical",
      "vacation",
      "palm",
      "sea"
    ],
    "motionDesc": "Tropical island palm sways over gentle waves",
    "sound": {
      "preset": "water",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "sand",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "palm",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sand",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 18.5a7.5 4.5 0 0 1 15 0H4.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M3 20.5c2 0 3-1 5-1s3 1 5 1 3-1 5-1 2 1 3 1"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "palm",
        "stroke": [
          [
            "path",
            {
              "d": "M12 14V7.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 7.5c-2.2-1.8-4.8-1.5-6.2 0"
            }
          ],
          [
            "path",
            {
              "d": "M12 7.5c2.2-1.8 4.8-1.5 6.2 0"
            }
          ],
          [
            "path",
            {
              "d": "M12 7.5c-1.5-2.5-1-4.5 0-4.5s1.5 2 0 4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "ladybug",
    "pascal": "Ladybug",
    "label": "Ladybug",
    "tags": [
      "nature",
      "bug",
      "beetle",
      "garden",
      "insect",
      "cute"
    ],
    "motionDesc": "Spotted ladybug buzzes its tiny wings",
    "sound": {
      "preset": "buzz",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "shell",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spots",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shell",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 13.5,
              "r": 6
            }
          ],
          [
            "path",
            {
              "d": "M12 7.5v12"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 8.5a3.5 3.5 0 0 1 7 0"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 5.5L8 3.8"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 5.5L16 3.8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spots",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.2,
              "cy": 12,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 14.8,
              "cy": 12,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 15.8,
              "r": 0.9
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 15.8,
              "r": 0.9
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "leaf",
    "pascal": "Leaf",
    "label": "Leaf",
    "tags": [
      "leaf",
      "eco",
      "plant",
      "nature",
      "organic"
    ],
    "motionDesc": "Leaf flutters gently on its stem",
    "sound": {
      "preset": "swoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "blade",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "vein",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "blade",
        "stroke": [
          [
            "path",
            {
              "d": "M5 19c1-8.5 6.5-14 14.5-14.5C19 12.5 13.5 18 5 19Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "vein",
        "stroke": [
          [
            "path",
            {
              "d": "M5 19l8.5-8.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "moon",
    "pascal": "Moon",
    "label": "Moon",
    "tags": [
      "moon",
      "night",
      "dark mode",
      "sleep"
    ],
    "motionDesc": "Crescent moon rocks gently in the night sky",
    "sound": {
      "preset": "chime",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "crescent",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "crescent",
        "stroke": [
          [
            "path",
            {
              "d": "M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "mountain",
    "pascal": "Mountain",
    "label": "Mountain",
    "tags": [
      "mountain",
      "peak",
      "hiking",
      "nature",
      "outdoors"
    ],
    "motionDesc": "Alpine peaks rise cleanly above the ridgeline",
    "sound": {
      "preset": "drum",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "peaks",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "snow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "peaks",
        "stroke": [
          [
            "path",
            {
              "d": "M3 19l6.5-11 4 6.5L16 11l5 8H3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "snow",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 11.5l2 1.2 2-1.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "mushroom",
    "pascal": "Mushroom",
    "label": "Mushroom",
    "tags": [
      "nature",
      "fungi",
      "forest",
      "toadstool",
      "autumn",
      "woods"
    ],
    "motionDesc": "Forest toadstool pops up from the moss",
    "sound": {
      "preset": "pop",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "cap",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stalk",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cap",
        "stroke": [
          [
            "path",
            {
              "d": "M4 13a8 8 0 0 1 16 0H4Z"
            }
          ],
          [
            "circle",
            {
              "cx": 9,
              "cy": 9.5,
              "r": 1
            }
          ],
          [
            "circle",
            {
              "cx": 14.5,
              "cy": 8.8,
              "r": 1.2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stalk",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 13v5.5a2.5 2.5 0 0 0 5 0V13"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "paw",
    "pascal": "Paw",
    "label": "Paw",
    "tags": [
      "paw",
      "pet",
      "animal",
      "dog",
      "cat"
    ],
    "motionDesc": "Paw print pads bounce playfully",
    "sound": {
      "preset": "pop",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "pad",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "toes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pad",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12.5c2.5 0 4.5 2.2 4.5 4.2a2.5 2.5 0 0 1-2.5 2.5h-4a2.5 2.5 0 0 1-2.5-2.5c0-2 2-4.2 4.5-4.2Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "toes",
        "stroke": [
          [
            "circle",
            {
              "cx": 7,
              "cy": 9.5,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 10.2,
              "cy": 7,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 13.8,
              "cy": 7,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 17,
              "cy": 9.5,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "pine-tree",
    "pascal": "PineTree",
    "label": "Pine Tree",
    "tags": [
      "nature",
      "forest",
      "evergreen",
      "conifer",
      "woods",
      "camping"
    ],
    "motionDesc": "Evergreen pine sways gently in mountain wind",
    "sound": {
      "preset": "wood",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "canopy",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "trunk",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "canopy",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5L6.5 11h2.5L5 17.5h14L15 11h2.5L12 3.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "trunk",
        "stroke": [
          [
            "path",
            {
              "d": "M12 17.5v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M9 21h6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "rain",
    "pascal": "Rain",
    "label": "Rain",
    "tags": [
      "rain",
      "shower",
      "drops",
      "weather"
    ],
    "motionDesc": "Raindrops fall steadily beneath cloud",
    "sound": {
      "preset": "rain",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "drops",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 15h11a3.2 3.2 0 0 0 .4-6.4A4.5 4.5 0 0 0 8.2 7.4a3.2 3.2 0 0 0-1.7 7.6Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "drops",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 17.5l-1 3"
            }
          ],
          [
            "path",
            {
              "d": "M12.5 17.5l-1 3"
            }
          ],
          [
            "path",
            {
              "d": "M16.5 17.5l-1 3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "rainbow",
    "pascal": "Rainbow",
    "label": "Rainbow",
    "tags": [
      "rainbow",
      "color",
      "arc",
      "sky",
      "weather"
    ],
    "motionDesc": "Three concentric rainbow arcs shimmer in sequence",
    "sound": {
      "preset": "sparkle",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "arcs",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "inner",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "arcs",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 17.5a8.5 8.5 0 0 1 17 0"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 17.5a5.5 5.5 0 0 1 11 0"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "inner",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 17.5a2.5 2.5 0 0 1 5 0"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "seashell",
    "pascal": "Seashell",
    "label": "Seashell",
    "tags": [
      "nature",
      "beach",
      "ocean",
      "shell",
      "summer",
      "coast"
    ],
    "motionDesc": "Scallop seashell rocks gently on the shore",
    "sound": {
      "preset": "water",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "shell",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "ridges",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shell",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4.5c5 0 8.5 3.6 8.5 8 0 3.2-2.2 5.2-5 6l-1 2h-5l-1-2c-2.8-.8-5-2.8-5-6 0-4.4 3.5-8 8.5-8Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "ridges",
        "stroke": [
          [
            "path",
            {
              "d": "M12 18.5V6.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 18.5L7.5 8.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 18.5l4.5-10"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "seedling",
    "pascal": "Seedling",
    "label": "Seedling",
    "tags": [
      "sprout",
      "growth",
      "plant",
      "nature",
      "startup"
    ],
    "motionDesc": "Twin sprout leaves unfurl upward",
    "sound": {
      "preset": "pop",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "stem",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "leaves",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M12 20V10"
            }
          ],
          [
            "path",
            {
              "d": "M7 20h10"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "leaves",
        "stroke": [
          [
            "path",
            {
              "d": "M12 11c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 13c0-3.5-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "snowflake",
    "pascal": "Snowflake",
    "label": "Snowflake",
    "tags": [
      "snow",
      "cold",
      "winter",
      "frost",
      "ice"
    ],
    "motionDesc": "Crystalline snowflake spins delicately",
    "sound": {
      "preset": "sparkle",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "axes",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tips",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "axes",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5v17"
            }
          ],
          [
            "path",
            {
              "d": "M4.6 7.8l14.8 8.4"
            }
          ],
          [
            "path",
            {
              "d": "M19.4 7.8L4.6 16.2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tips",
        "stroke": [
          [
            "path",
            {
              "d": "M10 5.5l2 2 2-2"
            }
          ],
          [
            "path",
            {
              "d": "M10 18.5l2-2 2 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "sun",
    "pascal": "Sun",
    "label": "Sun",
    "tags": [
      "sun",
      "day",
      "light",
      "bright",
      "weather"
    ],
    "motionDesc": "Sun rays rotate warmly around glowing core",
    "sound": {
      "preset": "sparkle",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "core",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rays",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
        "fill": []
      },
      {
        "part": "rays",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3v2"
            }
          ],
          [
            "path",
            {
              "d": "M12 19v2"
            }
          ],
          [
            "path",
            {
              "d": "M3 12h2"
            }
          ],
          [
            "path",
            {
              "d": "M19 12h2"
            }
          ],
          [
            "path",
            {
              "d": "M5.6 5.6l1.4 1.4"
            }
          ],
          [
            "path",
            {
              "d": "M17 17l1.4 1.4"
            }
          ],
          [
            "path",
            {
              "d": "M18.4 5.6L17 7"
            }
          ],
          [
            "path",
            {
              "d": "M7 17l-1.4 1.4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "sunrise",
    "pascal": "Sunrise",
    "label": "Sunrise",
    "tags": [
      "sunrise",
      "morning",
      "dawn",
      "horizon"
    ],
    "motionDesc": "Sun rises smoothly above horizon line",
    "sound": {
      "preset": "sparkle",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "sun",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rays",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sun",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 15a4.5 4.5 0 0 1 9 0h-9Z"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 15h17"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 18.5h13"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "rays",
        "stroke": [
          [
            "path",
            {
              "d": "M12 5v3"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 9.5l1.5 1.5"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 9.5L16 11"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "sunset",
    "pascal": "Sunset",
    "label": "Sunset",
    "tags": [
      "sunset",
      "dusk",
      "evening",
      "horizon"
    ],
    "motionDesc": "Evening sun dips gently toward the horizon",
    "sound": {
      "preset": "chime",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "sun",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sun",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 15a4.5 4.5 0 0 1 9 0h-9Z"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 15h17"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 18.5h11"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M12 5v5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 7.5L12 10l2.5-2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "thermometer",
    "pascal": "Thermometer",
    "label": "Thermometer",
    "tags": [
      "temperature",
      "heat",
      "cold",
      "weather"
    ],
    "motionDesc": "Mercury bulb warms and rises inside tube",
    "sound": {
      "preset": "zip",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "tube",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "mercury",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tube",
        "stroke": [
          [
            "path",
            {
              "d": "M14 14.5V5.5a2 2 0 1 0-4 0v9a3.5 3.5 0 1 0 4 0Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "mercury",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 17.2,
              "r": 1.3
            }
          ],
          [
            "path",
            {
              "d": "M12 11v5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "thunderstorm",
    "pascal": "Thunderstorm",
    "label": "Thunderstorm",
    "tags": [
      "storm",
      "lightning",
      "thunder",
      "weather"
    ],
    "motionDesc": "Lightning bolt flashes beneath storm cloud",
    "sound": {
      "preset": "rain",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "cloud",
        "kind": "flicker",
        "amount": 1,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bolt",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cloud",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 14.5h11a3.2 3.2 0 0 0 .4-6.4A4.5 4.5 0 0 0 8.2 7a3.2 3.2 0 0 0-1.7 7.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bolt",
        "stroke": [
          [
            "path",
            {
              "d": "M13 13l-2.5 4.5h3L11.5 21"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "tornado",
    "pascal": "Tornado",
    "label": "Tornado",
    "tags": [
      "weather",
      "storm",
      "cyclone",
      "wind",
      "vortex",
      "twister"
    ],
    "motionDesc": "Swirling vortex bands twist rapidly downward",
    "sound": {
      "preset": "whoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "funnel",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tip",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "funnel",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 5.5h17"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 9.5h13"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 13.5h9"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tip",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 17.5h5"
            }
          ],
          [
            "path",
            {
              "d": "M11 21h2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "tree",
    "pascal": "Tree",
    "label": "Tree",
    "tags": [
      "tree",
      "forest",
      "nature",
      "eco",
      "green"
    ],
    "motionDesc": "Tree canopy sways softly in the breeze",
    "sound": {
      "preset": "wood",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "canopy",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "trunk",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "canopy",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5l6 7.5h-2.5l3 5.5H5.5l3-5.5H6l6-7.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "trunk",
        "stroke": [
          [
            "path",
            {
              "d": "M12 16.5v4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "tulip",
    "pascal": "Tulip",
    "label": "Tulip",
    "tags": [
      "nature",
      "flower",
      "spring",
      "bloom",
      "garden",
      "botanical"
    ],
    "motionDesc": "Spring tulip blossom sways on its slender stem",
    "sound": {
      "preset": "chirp",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "blossom",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stem",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "blossom",
        "stroke": [
          [
            "path",
            {
              "d": "M7 5.5l2.5 2.5L12 4.5 14.5 8 17 5.5v4.5a5 5 0 0 1-10 0V5.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M12 15v6"
            }
          ],
          [
            "path",
            {
              "d": "M12 19c-2.8 0-4.5-1.5-5-3.5 2.2 0 4 1.2 5 3.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 19c2.8 0 4.5-1.5 5-3.5-2.2 0-4 1.2-5 3.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "umbrella-beach",
    "pascal": "UmbrellaBeach",
    "label": "Beach Umbrella",
    "tags": [
      "weather",
      "summer",
      "beach",
      "sun",
      "parasol",
      "vacation"
    ],
    "motionDesc": "Beach parasol tilts playfully in the sea breeze",
    "sound": {
      "preset": "whoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "canopy",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pole",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "canopy",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 11.5a8.5 8.5 0 0 1 17 0H3.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 3v8.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pole",
        "stroke": [
          [
            "path",
            {
              "d": "M12 11.5V20"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 20.5h9"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "volcano",
    "pascal": "Volcano",
    "label": "Volcano",
    "tags": [
      "nature",
      "mountain",
      "lava",
      "eruption",
      "geology",
      "earth"
    ],
    "motionDesc": "Volcano rumbles softly with a rising plume",
    "sound": {
      "preset": "drum",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "mountain",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "eruption",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "mountain",
        "stroke": [
          [
            "path",
            {
              "d": "M3 20.5l6.5-10h5l6.5 10H3Z"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 10.5l1.5 3 1.5-3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "eruption",
        "stroke": [
          [
            "path",
            {
              "d": "M12 8.5V4"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 7.5L7.5 5"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 7.5L16.5 5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "waves",
    "pascal": "Waves",
    "label": "Waves",
    "tags": [
      "ocean",
      "sea",
      "water",
      "surf",
      "nature"
    ],
    "motionDesc": "Ocean waves roll smoothly across",
    "sound": {
      "preset": "water",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "waves",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "crest",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "waves",
        "stroke": [
          [
            "path",
            {
              "d": "M3 8.5c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 6 0"
            }
          ],
          [
            "path",
            {
              "d": "M3 13c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 6 0"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "crest",
        "stroke": [
          [
            "path",
            {
              "d": "M3 17.5c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 6 0"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "wind",
    "pascal": "Wind",
    "label": "Wind",
    "tags": [
      "wind",
      "breeze",
      "air",
      "gust",
      "weather"
    ],
    "motionDesc": "Wind gusts curl smoothly to the right",
    "sound": {
      "preset": "whoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "gusts",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "gusts",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 9h11a2.5 2.5 0 1 0-2.5-2.5"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 13h14a2.5 2.5 0 1 1-2.5 2.5"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 17h7.5a2 2 0 1 1-2 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "weather-nature",
    "name": "windsock",
    "pascal": "Windsock",
    "label": "Windsock",
    "tags": [
      "weather",
      "wind",
      "gust",
      "airport",
      "forecast",
      "air"
    ],
    "motionDesc": "Striped windsock streams out in a brisk gust",
    "sound": {
      "preset": "whoosh",
      "family": "weather-nature"
    },
    "motions": [
      {
        "part": "pole",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cone",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pole",
        "stroke": [
          [
            "path",
            {
              "d": "M5 4v16.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cone",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 6l12.5 2v5l-12.5 2V6Z"
            }
          ],
          [
            "path",
            {
              "d": "M11.5 6.7v7.6"
            }
          ],
          [
            "path",
            {
              "d": "M15.8 7.3v6.4"
            }
          ],
          [
            "path",
            {
              "d": "M5 6.5h2.5"
            }
          ],
          [
            "path",
            {
              "d": "M5 14.5h2.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "atm-machine",
    "pascal": "AtmMachine",
    "label": "ATM Machine",
    "tags": [
      "finance",
      "bank",
      "cash",
      "withdraw",
      "atm",
      "money"
    ],
    "motionDesc": "Fresh cash bill slides out of the ATM slot",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "body",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bill",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 3.5,
              "width": "16",
              "height": 17,
              "rx": 2
            }
          ],
          [
            "rect",
            {
              "x": 7,
              "y": 6.5,
              "width": "10",
              "height": 5,
              "rx": 0.8
            }
          ],
          [
            "path",
            {
              "d": "M7 14.5h10"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bill",
        "stroke": [
          [
            "rect",
            {
              "x": 9,
              "y": 14.5,
              "width": "6",
              "height": 4.5,
              "rx": 0.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "award",
    "pascal": "Award",
    "label": "Award",
    "tags": [
      "award",
      "medal",
      "badge",
      "winner",
      "achievement"
    ],
    "motionDesc": "Award medallion shines above twin ribbons",
    "sound": {
      "preset": "chime",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "medal",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "ribbons",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "medal",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 9.5,
              "r": 5.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "ribbons",
        "stroke": [
          [
            "path",
            {
              "d": "M9 14.2L7.5 20.5 12 18.2l4.5 2.3L15 14.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "badge-verified",
    "pascal": "BadgeVerified",
    "label": "Verified Badge",
    "tags": [
      "commerce",
      "trust",
      "verified",
      "seal",
      "authentic",
      "check"
    ],
    "motionDesc": "Verified merchant seal pops with a chime",
    "sound": {
      "preset": "chime",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "seal",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "check",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "seal",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3l2.2 1.8 2.8-.2 1.2 2.6 2.4 1.5-.4 2.8 1.3 2.5-1.9 2.1.1 2.8-2.7.9-1.8 2.2-2.8-.6L9.6 22l-1.8-2.2-2.7-.9.1-2.8-1.9-2.1 1.3-2.5-.4-2.8 2.4-1.5 1.2-2.6 2.8.2L12 3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "check",
        "stroke": [
          [
            "path",
            {
              "d": "M8.8 12.2l2.2 2.3 4.5-4.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "bank",
    "pascal": "Bank",
    "label": "Bank",
    "tags": [
      "bank",
      "finance",
      "institution",
      "vault",
      "money"
    ],
    "motionDesc": "Bank pediment and pillars settle solidly",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "roof",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "columns",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "roof",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 9L12 4l8.5 5h-17Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "columns",
        "stroke": [
          [
            "path",
            {
              "d": "M6 9v8"
            }
          ],
          [
            "path",
            {
              "d": "M10 9v8"
            }
          ],
          [
            "path",
            {
              "d": "M14 9v8"
            }
          ],
          [
            "path",
            {
              "d": "M18 9v8"
            }
          ],
          [
            "path",
            {
              "d": "M4 17h16"
            }
          ],
          [
            "path",
            {
              "d": "M3 20h18"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "banknote",
    "pascal": "Banknote",
    "label": "Banknote",
    "tags": [
      "finance",
      "money",
      "cash",
      "bill",
      "currency",
      "payment"
    ],
    "motionDesc": "Crisp banknote flutters softly",
    "sound": {
      "preset": "crumple",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "bill",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "emblem",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bill",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 6.5,
              "width": "18",
              "height": 11,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M6 9.5h.5"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 14.5h.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "emblem",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "bar-chart",
    "pascal": "BarChart",
    "label": "Bar Chart",
    "tags": [
      "chart",
      "analytics",
      "stats",
      "revenue"
    ],
    "motionDesc": "Chart bars spring up in staggered height",
    "sound": {
      "preset": "zip",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "axis",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bars",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "axis",
        "stroke": [
          [
            "path",
            {
              "d": "M4 19.5h16"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bars",
        "stroke": [
          [
            "rect",
            {
              "x": 5.5,
              "y": 12,
              "width": "3",
              "height": 7.5,
              "rx": 0.8
            }
          ],
          [
            "rect",
            {
              "x": 10.5,
              "y": 8,
              "width": "3",
              "height": 11.5,
              "rx": 0.8
            }
          ],
          [
            "rect",
            {
              "x": 15.5,
              "y": 4.5,
              "width": "3",
              "height": 15,
              "rx": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "barcode",
    "pascal": "Barcode",
    "label": "Barcode",
    "tags": [
      "barcode",
      "scan",
      "sku",
      "retail",
      "inventory"
    ],
    "motionDesc": "Scanner beam sweeps crisply across barcode bars",
    "sound": {
      "preset": "ping",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "bars",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      }
    ],
    "parts": [
      {
        "part": "bars",
        "stroke": [
          [
            "path",
            {
              "d": "M4 6v12"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 6v12"
            }
          ],
          [
            "path",
            {
              "d": "M11 6v12"
            }
          ],
          [
            "path",
            {
              "d": "M14 6v12"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 6v12"
            }
          ],
          [
            "path",
            {
              "d": "M20 6v12"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "basket",
    "pascal": "Basket",
    "label": "Shopping Basket",
    "tags": [
      "commerce",
      "grocery",
      "market",
      "shop",
      "retail",
      "basket"
    ],
    "motionDesc": "Market basket bounces as an item drops in",
    "sound": {
      "preset": "pop",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "basket",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "handles",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "basket",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 10.5h17l-1.8 8.5a1.5 1.5 0 0 1-1.5 1.2H6.8a1.5 1.5 0 0 1-1.5-1.2L3.5 10.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M9 14v3"
            }
          ],
          [
            "path",
            {
              "d": "M12 14v3"
            }
          ],
          [
            "path",
            {
              "d": "M15 14v3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "handles",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 10.5l3.5-6"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 10.5l-3.5-6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "box-return",
    "pascal": "BoxReturn",
    "label": "Return Parcel",
    "tags": [
      "commerce",
      "refund",
      "shipping",
      "return",
      "order",
      "package"
    ],
    "motionDesc": "Return parcel arrow sweeps back smoothly",
    "sound": {
      "preset": "swoosh",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "box",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arrow",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "box",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 9.5L12 5.5l7.5 4v8.5L12 21.5 4.5 18V9.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 9.5L12 13.5l7.5-4"
            }
          ],
          [
            "path",
            {
              "d": "M12 13.5v8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arrow",
        "stroke": [
          [
            "path",
            {
              "d": "M9 4.5H5.5V8"
            }
          ],
          [
            "path",
            {
              "d": "M5.5 4.5L8 7"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "briefcase",
    "pascal": "Briefcase",
    "label": "Briefcase",
    "tags": [
      "business",
      "work",
      "job",
      "portfolio",
      "pro"
    ],
    "motionDesc": "Briefcase latch clicks neatly shut",
    "sound": {
      "preset": "lock",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "case",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "handle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "case",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 7.5,
              "width": "17",
              "height": 12,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "handle",
        "stroke": [
          [
            "path",
            {
              "d": "M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12.5h17"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "calculator",
    "pascal": "Calculator",
    "label": "Calculator",
    "tags": [
      "calculator",
      "math",
      "budget",
      "accounting"
    ],
    "motionDesc": "Keypad clicks beneath crisp numeric display",
    "sound": {
      "preset": "keyclick",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "keys",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 3.5,
              "width": "14",
              "height": 17,
              "rx": 2
            }
          ],
          [
            "rect",
            {
              "x": 8,
              "y": 6.5,
              "width": "8",
              "height": 3,
              "rx": 0.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "keys",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 13,
              "r": 0.8
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 13,
              "r": 0.8
            }
          ],
          [
            "circle",
            {
              "cx": 15.5,
              "cy": 13,
              "r": 0.8
            }
          ],
          [
            "circle",
            {
              "cx": 8.5,
              "cy": 16.8,
              "r": 0.8
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 16.8,
              "r": 0.8
            }
          ],
          [
            "circle",
            {
              "cx": 15.5,
              "cy": 16.8,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "candlestick-chart",
    "pascal": "CandlestickChart",
    "label": "Candlestick Chart",
    "tags": [
      "finance",
      "trading",
      "stocks",
      "crypto",
      "chart",
      "market"
    ],
    "motionDesc": "Trading candlesticks tick upward on market open",
    "sound": {
      "preset": "tick",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "candles",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wicks",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "candles",
        "stroke": [
          [
            "rect",
            {
              "x": 4.5,
              "y": 9,
              "width": "3.5",
              "height": 7,
              "rx": 0.8
            }
          ],
          [
            "rect",
            {
              "x": 10.25,
              "y": 6,
              "width": "3.5",
              "height": 8,
              "rx": 0.8
            }
          ],
          [
            "rect",
            {
              "x": 16,
              "y": 10,
              "width": "3.5",
              "height": 6.5,
              "rx": 0.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "wicks",
        "stroke": [
          [
            "path",
            {
              "d": "M6.25 5v4"
            }
          ],
          [
            "path",
            {
              "d": "M6.25 16v3.5"
            }
          ],
          [
            "path",
            {
              "d": "M12 3.5V6"
            }
          ],
          [
            "path",
            {
              "d": "M12 14v4.5"
            }
          ],
          [
            "path",
            {
              "d": "M17.75 7v3"
            }
          ],
          [
            "path",
            {
              "d": "M17.75 16.5v3.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "cart",
    "pascal": "Cart",
    "label": "Shopping Cart",
    "tags": [
      "cart",
      "shop",
      "ecommerce",
      "buy",
      "checkout"
    ],
    "motionDesc": "Cart basket glides forward on rolling wheels",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "basket",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wheels",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "basket",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 5h2.5l1.2 2.5"
            }
          ],
          [
            "path",
            {
              "d": "M7.2 7.5H20.5l-2 7H8.5l-1.3-7Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "wheels",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 18.5,
              "r": 1.5
            }
          ],
          [
            "circle",
            {
              "cx": 17,
              "cy": 18.5,
              "r": 1.5
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "cash-register",
    "pascal": "CashRegister",
    "label": "Cash Register",
    "tags": [
      "commerce",
      "pos",
      "checkout",
      "till",
      "store",
      "sale"
    ],
    "motionDesc": "Cash register drawer pops with a bright coin clink",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "register",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "display",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "register",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 11.5h15l1 5.5H3.5l1-5.5Z"
            }
          ],
          [
            "rect",
            {
              "x": 3.5,
              "y": 17,
              "width": "17",
              "height": 3.5,
              "rx": 0.8
            }
          ],
          [
            "path",
            {
              "d": "M10.5 18.75h3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "display",
        "stroke": [
          [
            "rect",
            {
              "x": 12.5,
              "y": 4,
              "width": "6.5",
              "height": 4.5,
              "rx": 1
            }
          ],
          [
            "path",
            {
              "d": "M15.75 8.5v3"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 9.5h4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "coins",
    "pascal": "Coins",
    "label": "Coins",
    "tags": [
      "coins",
      "money",
      "currency",
      "savings"
    ],
    "motionDesc": "Stacked coins clink brightly together",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "front",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "back",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "front",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 13.5,
              "r": 5.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "back",
        "stroke": [
          [
            "path",
            {
              "d": "M14.5 5a5.5 5.5 0 0 1 4.5 8.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "coupon-ticket",
    "pascal": "CouponTicket",
    "label": "Coupon Ticket",
    "tags": [
      "commerce",
      "discount",
      "voucher",
      "promo",
      "deal",
      "ticket"
    ],
    "motionDesc": "Promo voucher tilts briskly like a torn coupon",
    "sound": {
      "preset": "crumple",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "ticket",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "perforation",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "ticket",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 7.5a1.5 1.5 0 0 1 1.5-1.5h14a1.5 1.5 0 0 1 1.5 1.5v2.5a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5V14a2 2 0 0 0 0-4V7.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "perforation",
        "stroke": [
          [
            "path",
            {
              "d": "M14.5 6v2"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 11v2"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 16v2"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 14l4-4"
            }
          ],
          [
            "circle",
            {
              "cx": 7.8,
              "cy": 10.2,
              "r": 0.7
            }
          ],
          [
            "circle",
            {
              "cx": 11.2,
              "cy": 13.8,
              "r": 0.7
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "credit-card",
    "pascal": "CreditCard",
    "label": "Credit Card",
    "tags": [
      "card",
      "payment",
      "pay",
      "checkout",
      "bank"
    ],
    "motionDesc": "Card tilts crisply showing magnetic stripe",
    "sound": {
      "preset": "snap",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "card",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stripe",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "card",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 5.5,
              "width": "18",
              "height": 13,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stripe",
        "stroke": [
          [
            "path",
            {
              "d": "M3 10h18"
            }
          ],
          [
            "path",
            {
              "d": "M7 14.5h4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "diamond-gem",
    "pascal": "DiamondGem",
    "label": "Diamond Gem",
    "tags": [
      "commerce",
      "luxury",
      "premium",
      "jewel",
      "pro",
      "gem"
    ],
    "motionDesc": "Faceted diamond sparkles with a bright pulse",
    "sound": {
      "preset": "sparkle",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "gem",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "facets",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "gem",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 4.5h11L21 9.5 12 20 3 9.5l3.5-5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "facets",
        "stroke": [
          [
            "path",
            {
              "d": "M3 9.5h18"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 9.5L12 20l3.5-10.5"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 4.5l2 5"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 4.5l-2 5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "dollar-sign",
    "pascal": "DollarSign",
    "label": "Dollar Sign",
    "tags": [
      "dollar",
      "usd",
      "money",
      "price",
      "currency"
    ],
    "motionDesc": "Currency mark rings with a crisp metallic clink",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "s",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bar",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "s",
        "stroke": [
          [
            "path",
            {
              "d": "M16 7.5a3.5 3.5 0 0 0-3.5-2.5h-1a3 3 0 0 0 0 6h1a3 3 0 0 1 0 6h-1.5A3.5 3.5 0 0 1 7.5 15"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bar",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3v18"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "euro-sign",
    "pascal": "EuroSign",
    "label": "Euro Sign",
    "tags": [
      "finance",
      "currency",
      "euro",
      "eur",
      "money",
      "price"
    ],
    "motionDesc": "Euro currency mark rings crisply",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "curve",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bars",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "curve",
        "stroke": [
          [
            "path",
            {
              "d": "M17.5 6.5A6.8 6.8 0 0 0 6.5 12a6.8 6.8 0 0 0 11 5.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bars",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 10h9"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 14h8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "gem-crown",
    "pascal": "GemCrown",
    "label": "VIP Badge",
    "tags": [
      "commerce",
      "vip",
      "membership",
      "loyalty",
      "premium",
      "tier"
    ],
    "motionDesc": "VIP tier badge gleams with an ascending chime",
    "sound": {
      "preset": "chime",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "shield",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "crown",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shield",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5l7.5 3v5.5c0 4.8-3.2 7.8-7.5 9-4.3-1.2-7.5-4.2-7.5-9V6.5l7.5-3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "crown",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 14.5l.8-4.5 2.7 2 2.7-2 .8 4.5h-7Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "gift",
    "pascal": "Gift",
    "label": "Gift",
    "tags": [
      "gift",
      "present",
      "reward",
      "bonus",
      "promo"
    ],
    "motionDesc": "Gift lid pops upward with ribbon bow",
    "sound": {
      "preset": "sparkle",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "box",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "ribbon",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "box",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 10,
              "width": "16",
              "height": 10,
              "rx": 1.5
            }
          ],
          [
            "path",
            {
              "d": "M12 10v10"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "ribbon",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 7,
              "width": "17",
              "height": 3,
              "rx": 1
            }
          ],
          [
            "path",
            {
              "d": "M12 7c-2.5 0-4-1.2-4-2.5S9.5 3 12 7Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 7c2.5 0 4-1.2 4-2.5S14.5 3 12 7Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "handshake",
    "pascal": "Handshake",
    "label": "Handshake",
    "tags": [
      "commerce",
      "deal",
      "partner",
      "agreement",
      "b2b",
      "trust"
    ],
    "motionDesc": "Clasped hands pulse together to seal the deal",
    "sound": {
      "preset": "thump",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "hands",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cuffs",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "hands",
        "stroke": [
          [
            "path",
            {
              "d": "M7 11.5l3.5-3.5a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L11.5 15a2.2 2.2 0 0 1-3.1 0L7 13.6"
            }
          ],
          [
            "path",
            {
              "d": "M11 15.5l2 1.5a1.5 1.5 0 0 0 2.2-.3l2.3-2.7"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cuffs",
        "stroke": [
          [
            "path",
            {
              "d": "M3 10.5l3.5-3 2.5 2.5-3.5 3L3 10.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M21 10.5l-3.5-3-2.5 2.5 3.5 3 2.5-2.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "invoice",
    "pascal": "Invoice",
    "label": "Invoice",
    "tags": [
      "invoice",
      "billing",
      "statement",
      "finance"
    ],
    "motionDesc": "Invoice document stamps paid",
    "sound": {
      "preset": "keyclick",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "doc",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rows",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "doc",
        "stroke": [
          [
            "rect",
            {
              "x": 5,
              "y": 3.5,
              "width": "14",
              "height": 17,
              "rx": 2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "rows",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 8.5h4"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 12.5h7"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 16h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "line-chart",
    "pascal": "LineChart",
    "label": "Line Chart",
    "tags": [
      "finance",
      "analytics",
      "metrics",
      "growth",
      "revenue",
      "graph"
    ],
    "motionDesc": "Revenue trend line pings upward across the chart",
    "sound": {
      "preset": "ping",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "axes",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "line",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "axes",
        "stroke": [
          [
            "path",
            {
              "d": "M4 4v16h16"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "line",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 15.5l3.8-4.2 3.2 2.2 5-6"
            }
          ],
          [
            "circle",
            {
              "cx": 18.5,
              "cy": 7.5,
              "r": 1.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "loyalty-card",
    "pascal": "LoyaltyCard",
    "label": "Loyalty Card",
    "tags": [
      "commerce",
      "rewards",
      "member",
      "points",
      "card",
      "perks"
    ],
    "motionDesc": "Rewards card snaps neatly into focus",
    "sound": {
      "preset": "snap",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "card",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "star",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "card",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 5.5,
              "width": "18",
              "height": 13,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M3 10h18"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "star",
        "stroke": [
          [
            "path",
            {
              "d": "M15.5 12.2l.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.8-1.6.8.3-1.8-1.3-1.2 1.8-.3.8-1.6Z"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 15h4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "money-bag",
    "pascal": "MoneyBag",
    "label": "Money Bag",
    "tags": [
      "finance",
      "wealth",
      "savings",
      "fund",
      "sack",
      "money"
    ],
    "motionDesc": "Heavy money sack bounces with clinking coins",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "sack",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tie",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sack",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 7.5h7c2.8 2 4.5 5 4.5 8 0 3.2-2.8 5.2-8 5.2s-8-2-8-5.2c0-3 1.7-6 4.5-8Z"
            }
          ],
          [
            "path",
            {
              "d": "M12 11v6"
            }
          ],
          [
            "path",
            {
              "d": "M10 12.5h4"
            }
          ],
          [
            "path",
            {
              "d": "M10 15.5h4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tie",
        "stroke": [
          [
            "path",
            {
              "d": "M9 7.5L7.5 4h9L15 7.5"
            }
          ],
          [
            "path",
            {
              "d": "M8 7.5h8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "percent",
    "pascal": "Percent",
    "label": "Percent",
    "tags": [
      "percent",
      "discount",
      "promo",
      "rate",
      "tax"
    ],
    "motionDesc": "Percentage circles pop around diagonal slash",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "slash",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dots",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "slash",
        "stroke": [
          [
            "path",
            {
              "d": "M18.5 5.5l-13 13"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dots",
        "stroke": [
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 7.5,
              "r": 2.2
            }
          ],
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 16.5,
              "r": 2.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "pie-chart",
    "pascal": "PieChart",
    "label": "Pie Chart",
    "tags": [
      "analytics",
      "chart",
      "share",
      "breakdown"
    ],
    "motionDesc": "Highlighted pie slice pops slightly outward",
    "sound": {
      "preset": "pop",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "base",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "slice",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "base",
        "stroke": [
          [
            "path",
            {
              "d": "M20 13a8 8 0 1 1-9-9v9h9Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "slice",
        "stroke": [
          [
            "path",
            {
              "d": "M14 4a7 7 0 0 1 6 6h-6V4Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "piggy-bank",
    "pascal": "PiggyBank",
    "label": "Piggy Bank",
    "tags": [
      "savings",
      "piggy bank",
      "finance",
      "deposit"
    ],
    "motionDesc": "Coin drops neatly into piggy bank slot",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "slot",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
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
              "d": "M5 13a6 6 0 0 1 6-6h3a5.5 5.5 0 0 1 5.5 5.5V14l1.5 1-1.5 1.5A5.5 5.5 0 0 1 14 19H9.5A4.5 4.5 0 0 1 5 14.5V13Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "slot",
        "stroke": [
          [
            "path",
            {
              "d": "M11 9.5h3"
            }
          ],
          [
            "circle",
            {
              "cx": 16.2,
              "cy": 12,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "pos-terminal",
    "pascal": "PosTerminal",
    "label": "POS Terminal",
    "tags": [
      "commerce",
      "tap",
      "nfc",
      "payment",
      "card-reader",
      "checkout"
    ],
    "motionDesc": "Contactless POS reader pings on tap to pay",
    "sound": {
      "preset": "ping",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "device",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "waves",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "device",
        "stroke": [
          [
            "rect",
            {
              "x": 6,
              "y": 4,
              "width": "12",
              "height": 16.5,
              "rx": 2
            }
          ],
          [
            "rect",
            {
              "x": 8.5,
              "y": 6.5,
              "width": "7",
              "height": 4.5,
              "rx": 0.6
            }
          ],
          [
            "circle",
            {
              "cx": 9,
              "cy": 14,
              "r": 0.7
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 14,
              "r": 0.7
            }
          ],
          [
            "circle",
            {
              "cx": 15,
              "cy": 14,
              "r": 0.7
            }
          ],
          [
            "circle",
            {
              "cx": 9,
              "cy": 17,
              "r": 0.7
            }
          ],
          [
            "circle",
            {
              "cx": 12,
              "cy": 17,
              "r": 0.7
            }
          ],
          [
            "circle",
            {
              "cx": 15,
              "cy": 17,
              "r": 0.7
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "waves",
        "stroke": [
          [
            "path",
            {
              "d": "M20 7.5a3.5 3.5 0 0 1 0 5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "pound-sign",
    "pascal": "PoundSign",
    "label": "Pound Sign",
    "tags": [
      "finance",
      "currency",
      "gbp",
      "sterling",
      "money",
      "price"
    ],
    "motionDesc": "Sterling pound symbol rings cleanly",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "stem",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bar",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M16.5 7.5A4 4 0 0 0 9 9.5V19h8.5"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 19h11"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bar",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 13h8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "qr-code",
    "pascal": "QrCode",
    "label": "QR Code",
    "tags": [
      "qr",
      "scan",
      "pay",
      "gcash",
      "maya"
    ],
    "motionDesc": "QR finder squares lock on with a quick ping",
    "sound": {
      "preset": "ping",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "finders",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "data",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "finders",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "6",
              "height": 6,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 14,
              "y": 4,
              "width": "6",
              "height": 6,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 4,
              "y": 14,
              "width": "6",
              "height": 6,
              "rx": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "data",
        "stroke": [
          [
            "path",
            {
              "d": "M14 14h2.5v2.5H14"
            }
          ],
          [
            "path",
            {
              "d": "M19 14v5h-3"
            }
          ],
          [
            "path",
            {
              "d": "M14 19h1"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "receipt",
    "pascal": "Receipt",
    "label": "Receipt",
    "tags": [
      "receipt",
      "bill",
      "order",
      "invoice"
    ],
    "motionDesc": "Printed receipt feeds cleanly upward",
    "sound": {
      "preset": "keyclick",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "paper",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lines",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "paper",
        "stroke": [
          [
            "path",
            {
              "d": "M6 3.5h12v17l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5v-17Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lines",
        "stroke": [
          [
            "path",
            {
              "d": "M9 8.5h6"
            }
          ],
          [
            "path",
            {
              "d": "M9 12h6"
            }
          ],
          [
            "path",
            {
              "d": "M9 15.5h3.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "safe-vault",
    "pascal": "SafeVault",
    "label": "Safe Vault",
    "tags": [
      "finance",
      "security",
      "vault",
      "bank",
      "savings",
      "lock"
    ],
    "motionDesc": "Vault dial spins and latches shut securely",
    "sound": {
      "preset": "lock",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "vault",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "dial",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "vault",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 4,
              "width": "17",
              "height": 15.5,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M6.5 19.5V21"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 19.5V21"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "dial",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 11.75,
              "r": 3.5
            }
          ],
          [
            "path",
            {
              "d": "M12 8.25v2"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 11.75h-2"
            }
          ],
          [
            "path",
            {
              "d": "M12 15.25v-2"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 11.75h2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "scale-balance",
    "pascal": "ScaleBalance",
    "label": "Balance Scale",
    "tags": [
      "finance",
      "accounting",
      "ledger",
      "justice",
      "balance",
      "weight"
    ],
    "motionDesc": "Accounting balance beam rocks gently into equilibrium",
    "sound": {
      "preset": "tick",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "post",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pans",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "post",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4v16"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 20h9"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 7.5h15"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pans",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 7.5L3.5 13a2.5 2.5 0 0 0 5 0l-2-5.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M18.5 7.5L16.5 13a2.5 2.5 0 0 0 5 0l-2-5.5Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "shopping-bag",
    "pascal": "ShoppingBag",
    "label": "Shopping Bag",
    "tags": [
      "bag",
      "retail",
      "store",
      "purchase"
    ],
    "motionDesc": "Shopping bag bounces lightly from its handles",
    "sound": {
      "preset": "pop",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "bag",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "handle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bag",
        "stroke": [
          [
            "path",
            {
              "d": "M5 8h14l-1 12H6L5 8Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "handle",
        "stroke": [
          [
            "path",
            {
              "d": "M9 8V6.5a3 3 0 0 1 6 0V8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "storefront",
    "pascal": "Storefront",
    "label": "Storefront",
    "tags": [
      "shop",
      "store",
      "retail",
      "merchant"
    ],
    "motionDesc": "Shop door bell chimes as awning bounces",
    "sound": {
      "preset": "bell",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "shop",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "awning",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "shop",
        "stroke": [
          [
            "path",
            {
              "d": "M4.5 9.5h15v10h-15v-10Z"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 19.5v-5.5h5v5.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "awning",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 9.5l1.5-5h14l1.5 5h-17Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "tag",
    "pascal": "Tag",
    "label": "Price Tag",
    "tags": [
      "tag",
      "price",
      "label",
      "sale",
      "discount"
    ],
    "motionDesc": "Price tag swings gently from its eyelet",
    "sound": {
      "preset": "snap",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "tag",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "hole",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tag",
        "stroke": [
          [
            "path",
            {
              "d": "M4 11.5V5.5A1.5 1.5 0 0 1 5.5 4h6l8 8-6.5 6.5-9-7Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "hole",
        "stroke": [
          [
            "circle",
            {
              "cx": 8.2,
              "cy": 8.2,
              "r": 1.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "trending-down",
    "pascal": "TrendingDown",
    "label": "Trending Down",
    "tags": [
      "decline",
      "loss",
      "chart",
      "down"
    ],
    "motionDesc": "Trend line slopes down to lower right",
    "sound": {
      "preset": "zip",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "line",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "line",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 7.5l5.5 5.5 3.5-3.5 7.5 7.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M15 17h5v-5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "trending-up",
    "pascal": "TrendingUp",
    "label": "Trending Up",
    "tags": [
      "growth",
      "chart",
      "profit",
      "stocks",
      "up"
    ],
    "motionDesc": "Growth line climbs briskly to upper right",
    "sound": {
      "preset": "chime",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "line",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "head",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "line",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 16.5l5.5-5.5 3.5 3.5 7.5-7.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "head",
        "stroke": [
          [
            "path",
            {
              "d": "M15 7h5v5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "truck-delivery",
    "pascal": "TruckDelivery",
    "label": "Delivery Truck",
    "tags": [
      "shipping",
      "delivery",
      "truck",
      "logistics"
    ],
    "motionDesc": "Delivery truck rolls forward with soft bounce",
    "sound": {
      "preset": "honk",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "cargo",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "wheels",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cargo",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 6.5,
              "width": "11.5",
              "height": 9.5,
              "rx": 1.5
            }
          ],
          [
            "path",
            {
              "d": "M14.5 9.5h4l2.5 3v3.5h-6.5v-6.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "wheels",
        "stroke": [
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 17.5,
              "r": 2
            }
          ],
          [
            "circle",
            {
              "cx": 17.5,
              "cy": 17.5,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "wallet",
    "pascal": "Wallet",
    "label": "Wallet",
    "tags": [
      "wallet",
      "cash",
      "money",
      "finance"
    ],
    "motionDesc": "Wallet clasp opens slightly with coin clink",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "body",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "clasp",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "body",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 5.5,
              "width": "17",
              "height": 13,
              "rx": 2.5
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "clasp",
        "stroke": [
          [
            "path",
            {
              "d": "M15 10h5.5v4H15a2 2 0 0 1 0-4Z"
            }
          ],
          [
            "circle",
            {
              "cx": 16.8,
              "cy": 12,
              "r": 0.8
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "commerce-finance",
    "name": "yen-sign",
    "pascal": "YenSign",
    "label": "Yen Sign",
    "tags": [
      "finance",
      "currency",
      "jpy",
      "yen",
      "money",
      "price"
    ],
    "motionDesc": "Yen currency mark clinks cleanly",
    "sound": {
      "preset": "coin",
      "family": "commerce-finance"
    },
    "motions": [
      {
        "part": "stem",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bars",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "stem",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 4.5L12 11.5l5.5-7"
            }
          ],
          [
            "path",
            {
              "d": "M12 11.5V20"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bars",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 13.5h9"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 16.5h9"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "abacus",
    "pascal": "Abacus",
    "label": "Abacus",
    "tags": [
      "education",
      "math",
      "counting",
      "school",
      "numbers",
      "learn"
    ],
    "motionDesc": "Wooden abacus beads slide across the rods",
    "sound": {
      "preset": "wood",
      "family": "education"
    },
    "motions": [
      {
        "part": "frame",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "beads",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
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
              "y": 4,
              "width": "17",
              "height": 16,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M3.5 9.5h17"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 14.5h17"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "beads",
        "stroke": [
          [
            "circle",
            {
              "cx": 8,
              "cy": 9.5,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 13,
              "cy": 9.5,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 10.5,
              "cy": 14.5,
              "r": 1.4
            }
          ],
          [
            "circle",
            {
              "cx": 16,
              "cy": 14.5,
              "r": 1.4
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "atom",
    "pascal": "Atom",
    "label": "Atom",
    "tags": [
      "education",
      "science",
      "physics",
      "chemistry",
      "stem",
      "orbit"
    ],
    "motionDesc": "Electron orbits spin briskly around the nucleus",
    "sound": {
      "preset": "sparkle",
      "family": "education"
    },
    "motions": [
      {
        "part": "orbits",
        "kind": "spin",
        "amount": 360,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "nucleus",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "orbits",
        "stroke": [
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 12,
              "rx": 9,
              "ry": 3.8,
              "transform": "rotate(45 12 12)"
            }
          ],
          [
            "ellipse",
            {
              "cx": 12,
              "cy": 12,
              "rx": 9,
              "ry": 3.8,
              "transform": "rotate(-45 12 12)"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "nucleus",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 12,
              "r": 2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "backpack",
    "pascal": "Backpack",
    "label": "Backpack",
    "tags": [
      "education",
      "school",
      "student",
      "bag",
      "study",
      "campus"
    ],
    "motionDesc": "School backpack zips shut ready for class",
    "sound": {
      "preset": "zip",
      "family": "education"
    },
    "motions": [
      {
        "part": "bag",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pocket",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bag",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 11a6.5 6.5 0 0 1 13 0v8a1.8 1.8 0 0 1-1.8 1.8H7.3a1.8 1.8 0 0 1-1.8-1.8v-8Z"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 5.2a2.5 2.2 0 0 1 5 0"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pocket",
        "stroke": [
          [
            "rect",
            {
              "x": 8,
              "y": 13.5,
              "width": "8",
              "height": 4.8,
              "rx": 1.2
            }
          ],
          [
            "path",
            {
              "d": "M9.5 15.8h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "book-open",
    "pascal": "BookOpen",
    "label": "Open Book",
    "tags": [
      "education",
      "reading",
      "study",
      "textbook",
      "library",
      "learn"
    ],
    "motionDesc": "Textbook pages open softly with a paper rustle",
    "sound": {
      "preset": "crumple",
      "family": "education"
    },
    "motions": [
      {
        "part": "pages",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "spine",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pages",
        "stroke": [
          [
            "path",
            {
              "d": "M3 6.5a2 2 0 0 1 2-2h4.5A2.5 2.5 0 0 1 12 7v12.5a2 2 0 0 0-2-2H5a2 2 0 0 1-2-2v-9Z"
            }
          ],
          [
            "path",
            {
              "d": "M21 6.5a2 2 0 0 0-2-2h-4.5A2.5 2.5 0 0 0 12 7v12.5a2 2 0 0 1 2-2h5a2 2 0 0 0 2-2v-9Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "spine",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7v12.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "certificate",
    "pascal": "Certificate",
    "label": "Certificate",
    "tags": [
      "education",
      "diploma",
      "degree",
      "award",
      "achievement",
      "course"
    ],
    "motionDesc": "Awarded certificate gleams with a celebratory chime",
    "sound": {
      "preset": "chime",
      "family": "education"
    },
    "motions": [
      {
        "part": "sheet",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "seal",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "sheet",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 4.5,
              "width": "18",
              "height": 13,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M6.5 9h7"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 12.5h4.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "seal",
        "stroke": [
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 14,
              "r": 2.5
            }
          ],
          [
            "path",
            {
              "d": "M15 16v4.5l1.5-1 1.5 1V16"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "chalkboard",
    "pascal": "Chalkboard",
    "label": "Chalkboard",
    "tags": [
      "education",
      "classroom",
      "teacher",
      "lecture",
      "lesson",
      "board"
    ],
    "motionDesc": "Classroom chalkboard taps neatly on the frame",
    "sound": {
      "preset": "wood",
      "family": "education"
    },
    "motions": [
      {
        "part": "board",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "writing",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "board",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 4.5,
              "width": "18",
              "height": 13,
              "rx": 1.6
            }
          ],
          [
            "path",
            {
              "d": "M2.5 19.5h19"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "writing",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 9h5"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 12.5h8"
            }
          ],
          [
            "path",
            {
              "d": "M15 15.5h3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "compass-drafting",
    "pascal": "CompassDrafting",
    "label": "Drafting Compass",
    "tags": [
      "education",
      "geometry",
      "math",
      "architecture",
      "draw",
      "design"
    ],
    "motionDesc": "Drafting compass pivots cleanly to draw an arc",
    "sound": {
      "preset": "tick",
      "family": "education"
    },
    "motions": [
      {
        "part": "legs",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "arc",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "legs",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 6.2,
              "r": 2
            }
          ],
          [
            "path",
            {
              "d": "M12 3v1.2"
            }
          ],
          [
            "path",
            {
              "d": "M10.8 8L6 20.5"
            }
          ],
          [
            "path",
            {
              "d": "M13.2 8L18 20.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "arc",
        "stroke": [
          [
            "path",
            {
              "d": "M5.5 15.5a11 11 0 0 0 13 0"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "graduation-cap",
    "pascal": "GraduationCap",
    "label": "Graduation Cap",
    "tags": [
      "education",
      "graduate",
      "university",
      "college",
      "degree",
      "scholar"
    ],
    "motionDesc": "Graduation mortarboard lifts upward with a chime",
    "sound": {
      "preset": "chime",
      "family": "education"
    },
    "motions": [
      {
        "part": "cap",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tassel",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cap",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4.5L2.5 9.5 12 14.5l9.5-5L12 4.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 11.8v4.5c0 1.8 2.5 3.2 5.5 3.2s5.5-1.4 5.5-3.2v-4.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tassel",
        "stroke": [
          [
            "path",
            {
              "d": "M20.5 10v6"
            }
          ],
          [
            "circle",
            {
              "cx": 20.5,
              "cy": 17,
              "r": 1
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "highlighter",
    "pascal": "Highlighter",
    "label": "Highlighter",
    "tags": [
      "education",
      "study",
      "notes",
      "marker",
      "highlight",
      "annotate"
    ],
    "motionDesc": "Study highlighter flicks across a key passage",
    "sound": {
      "preset": "flick",
      "family": "education"
    },
    "motions": [
      {
        "part": "pen",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "stroke",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "pen",
        "stroke": [
          [
            "path",
            {
              "d": "M14.5 4L19.5 9l-8.8 8.8-5.5 1.2 1.2-5.5L14.5 4Z"
            }
          ],
          [
            "path",
            {
              "d": "M11.8 6.7l5 5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "stroke",
        "stroke": [
          [
            "path",
            {
              "d": "M4 20.5h15"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "library-books",
    "pascal": "LibraryBooks",
    "label": "Library Books",
    "tags": [
      "education",
      "books",
      "shelf",
      "reading",
      "knowledge",
      "study"
    ],
    "motionDesc": "Leaning library book tilts cleanly against the stack",
    "sound": {
      "preset": "wood",
      "family": "education"
    },
    "motions": [
      {
        "part": "standing",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "leaning",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "standing",
        "stroke": [
          [
            "rect",
            {
              "x": 3.5,
              "y": 4,
              "width": "4.2",
              "height": 16,
              "rx": 0.8
            }
          ],
          [
            "rect",
            {
              "x": 8.8,
              "y": 6,
              "width": "4.2",
              "height": 14,
              "rx": 0.8
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "leaning",
        "stroke": [
          [
            "path",
            {
              "d": "M14.2 5.2l4-1 2.4 14.8-4 1-2.4-14.8Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "microscope",
    "pascal": "Microscope",
    "label": "Microscope",
    "tags": [
      "education",
      "science",
      "biology",
      "lab",
      "research",
      "stem"
    ],
    "motionDesc": "Lab microscope lens snaps sharply into focus",
    "sound": {
      "preset": "snap",
      "family": "education"
    },
    "motions": [
      {
        "part": "tube",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "base",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tube",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 4h3.5v8.5H9.5V4Z",
              "transform": "rotate(20 11 8)"
            }
          ],
          [
            "path",
            {
              "d": "M14 9.5a5.5 5.5 0 0 1 1.5 10.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "base",
        "stroke": [
          [
            "path",
            {
              "d": "M5 16h9"
            }
          ],
          [
            "path",
            {
              "d": "M4.5 20.5h15"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "notebook",
    "pascal": "Notebook",
    "label": "Study Notebook",
    "tags": [
      "education",
      "notes",
      "journal",
      "spiral",
      "study",
      "write"
    ],
    "motionDesc": "Spiral notebook page turns with a soft rustle",
    "sound": {
      "preset": "crumple",
      "family": "education"
    },
    "motions": [
      {
        "part": "cover",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rings",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cover",
        "stroke": [
          [
            "rect",
            {
              "x": 5.5,
              "y": 3.5,
              "width": "14",
              "height": 17,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M9.5 8.5h6.5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 12h6.5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 15.5h4.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "rings",
        "stroke": [
          [
            "path",
            {
              "d": "M3.5 7h3.5"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 12h3.5"
            }
          ],
          [
            "path",
            {
              "d": "M3.5 17h3.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "pencil",
    "pascal": "Pencil",
    "label": "Pencil",
    "tags": [
      "education",
      "write",
      "draw",
      "sketch",
      "school",
      "edit"
    ],
    "motionDesc": "Sharpened wooden pencil tilts ready to write",
    "sound": {
      "preset": "wood",
      "family": "education"
    },
    "motions": [
      {
        "part": "barrel",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tip",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "barrel",
        "stroke": [
          [
            "path",
            {
              "d": "M15.8 4.2l4 4L9 19l-5 1.2L5.2 15.2 15.8 4.2Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tip",
        "stroke": [
          [
            "path",
            {
              "d": "M13.5 6.5l4 4"
            }
          ],
          [
            "path",
            {
              "d": "M5.2 15.2l3.8 3.8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "ruler",
    "pascal": "Ruler",
    "label": "Ruler",
    "tags": [
      "education",
      "measure",
      "geometry",
      "scale",
      "math",
      "tool"
    ],
    "motionDesc": "Straightedge ruler ticks neatly across measurements",
    "sound": {
      "preset": "tick",
      "family": "education"
    },
    "motions": [
      {
        "part": "bar",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "ticks",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bar",
        "stroke": [
          [
            "path",
            {
              "d": "M16.2 3.8l4 4L7.8 20.2l-4-4L16.2 3.8Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "ticks",
        "stroke": [
          [
            "path",
            {
              "d": "M13.5 6.5l2 2"
            }
          ],
          [
            "path",
            {
              "d": "M10.5 9.5l2 2"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 12.5l2 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "education",
    "name": "school-building",
    "pascal": "SchoolBuilding",
    "label": "School Building",
    "tags": [
      "education",
      "school",
      "academy",
      "campus",
      "building",
      "bell"
    ],
    "motionDesc": "Schoolhouse bell rings for the start of class",
    "sound": {
      "preset": "bell",
      "family": "education"
    },
    "motions": [
      {
        "part": "building",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bell",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "building",
        "stroke": [
          [
            "path",
            {
              "d": "M3 12l9-7 9 7"
            }
          ],
          [
            "path",
            {
              "d": "M5 10.5L12 5l7 5.5V20H5v-9.5Z"
            }
          ],
          [
            "path",
            {
              "d": "M10 20v-5h4v5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bell",
        "stroke": [
          [
            "circle",
            {
              "cx": 12,
              "cy": 10.5,
              "r": 1.4
            }
          ],
          [
            "path",
            {
              "d": "M12 3v2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "ambulance",
    "pascal": "Ambulance",
    "label": "Ambulance",
    "tags": [
      "health",
      "emergency",
      "medical",
      "ems",
      "rescue",
      "vehicle"
    ],
    "motionDesc": "Emergency ambulance rolls swiftly forward",
    "sound": {
      "preset": "honk",
      "family": "health"
    },
    "motions": [
      {
        "part": "van",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cross",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "van",
        "stroke": [
          [
            "path",
            {
              "d": "M3 7.5A1.5 1.5 0 0 1 4.5 6H14l3 4h2.5A1.5 1.5 0 0 1 21 11.5v5a1 1 0 0 1-1 1h-1.5m-11 0H4a1 1 0 0 1-1-1v-9Z"
            }
          ],
          [
            "circle",
            {
              "cx": 7.5,
              "cy": 17.5,
              "r": 2.2
            }
          ],
          [
            "circle",
            {
              "cx": 16.5,
              "cy": 17.5,
              "r": 2.2
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 9.5v4"
            }
          ],
          [
            "path",
            {
              "d": "M6.5 11.5h4"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 4h2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "apple-healthy",
    "pascal": "AppleHealthy",
    "label": "Healthy Apple",
    "tags": [
      "health",
      "nutrition",
      "fruit",
      "diet",
      "wellness",
      "food"
    ],
    "motionDesc": "Crisp apple bounces with fresh nutrition",
    "sound": {
      "preset": "pop",
      "family": "health"
    },
    "motions": [
      {
        "part": "fruit",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "leaf",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "fruit",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7.5c-1.5-1.2-4-1.2-5.5.5C4.5 10.2 5 15 7.5 18.5c1.2 1.8 2.8 2 4.5 1 1.7 1 3.3.8 4.5-1 2.5-3.5 3-8.3 1-10.5-1.5-1.7-4-1.7-5.5-.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "leaf",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7.5c0-2 .8-3.5 2.5-4.2"
            }
          ],
          [
            "path",
            {
              "d": "M12.5 5.2c1.8-1.5 4-1.2 4.8.2-1.8 1.4-3.8 1.2-4.8-.2Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "bandage",
    "pascal": "Bandage",
    "label": "Bandage",
    "tags": [
      "health",
      "first-aid",
      "care",
      "heal",
      "medical",
      "plaster"
    ],
    "motionDesc": "Adhesive bandage snaps gently into place",
    "sound": {
      "preset": "snap",
      "family": "health"
    },
    "motions": [
      {
        "part": "strip",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "pad",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "strip",
        "stroke": [
          [
            "path",
            {
              "d": "M14.8 4.5a3.5 3.5 0 0 1 4.7 4.7l-10.3 10.3a3.5 3.5 0 0 1-4.7-4.7L14.8 4.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "pad",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 9.8l4.7 4.7"
            }
          ],
          [
            "path",
            {
              "d": "M11.8 7.5l4.7 4.7"
            }
          ],
          [
            "circle",
            {
              "cx": 11.5,
              "cy": 11.5,
              "r": 0.6
            }
          ],
          [
            "circle",
            {
              "cx": 12.5,
              "cy": 12.5,
              "r": 0.6
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "blood-drop",
    "pascal": "BloodDrop",
    "label": "Blood Drop",
    "tags": [
      "health",
      "donate",
      "blood",
      "medical",
      "clinic",
      "drop"
    ],
    "motionDesc": "Medical blood droplet pulses softly",
    "sound": {
      "preset": "water",
      "family": "health"
    },
    "motions": [
      {
        "part": "drop",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cross",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "drop",
        "stroke": [
          [
            "path",
            {
              "d": "M12 3.5C9 7.8 5.5 11.2 5.5 14.8a6.5 6.5 0 0 0 13 0c0-3.6-3.5-7-6.5-11.3Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M12 12v4.5"
            }
          ],
          [
            "path",
            {
              "d": "M9.75 14.25h4.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "brain",
    "pascal": "Brain",
    "label": "Brain",
    "tags": [
      "health",
      "mind",
      "mental",
      "neurology",
      "cognition",
      "think"
    ],
    "motionDesc": "Brain hemispheres shimmer with neural activity",
    "sound": {
      "preset": "sparkle",
      "family": "health"
    },
    "motions": [
      {
        "part": "left-lobe",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "right-lobe",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "left-lobe",
        "stroke": [
          [
            "path",
            {
              "d": "M12 5.5A3.2 3.2 0 0 0 6.2 7a3 3 0 0 0-2 5 3 3 0 0 0 1.8 5.5A3.2 3.2 0 0 0 12 18.5v-13Z"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 9.5a2 2 0 0 1-2 2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "right-lobe",
        "stroke": [
          [
            "path",
            {
              "d": "M12 5.5A3.2 3.2 0 0 1 17.8 7a3 3 0 0 1 2 5 3 3 0 0 1-1.8 5.5A3.2 3.2 0 0 1 12 18.5v-13Z"
            }
          ],
          [
            "path",
            {
              "d": "M15.5 9.5a2 2 0 0 0 2 2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "dna-helix",
    "pascal": "DnaHelix",
    "label": "DNA Helix",
    "tags": [
      "health",
      "genetics",
      "biology",
      "genome",
      "science",
      "dna"
    ],
    "motionDesc": "Double helix strands shimmer gently",
    "sound": {
      "preset": "sparkle",
      "family": "health"
    },
    "motions": [
      {
        "part": "strands",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "rungs",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "strands",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 3.5c0 4.5 11 4.5 11 9s-11 4.5-11 8"
            }
          ],
          [
            "path",
            {
              "d": "M17.5 3.5c0 4.5-11 4.5-11 9s11 4.5 11 8"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "rungs",
        "stroke": [
          [
            "path",
            {
              "d": "M8 6.5h8"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 12h5"
            }
          ],
          [
            "path",
            {
              "d": "M8 17.5h8"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "dumbbell",
    "pascal": "Dumbbell",
    "label": "Dumbbell",
    "tags": [
      "health",
      "fitness",
      "gym",
      "workout",
      "strength",
      "exercise"
    ],
    "motionDesc": "Fitness dumbbell lifts with a solid thump",
    "sound": {
      "preset": "thump",
      "family": "health"
    },
    "motions": [
      {
        "part": "plates",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bar",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "plates",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 8,
              "width": "3",
              "height": 8,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 6,
              "y": 6,
              "width": "2.8",
              "height": 12,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 15.2,
              "y": 6,
              "width": "2.8",
              "height": 12,
              "rx": 1
            }
          ],
          [
            "rect",
            {
              "x": 18,
              "y": 8,
              "width": "3",
              "height": 8,
              "rx": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bar",
        "stroke": [
          [
            "path",
            {
              "d": "M8.8 12h6.4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "face-mask",
    "pascal": "FaceMask",
    "label": "Face Mask",
    "tags": [
      "health",
      "medical",
      "hygiene",
      "protection",
      "clinic",
      "safety"
    ],
    "motionDesc": "Surgical mask breathes softly",
    "sound": {
      "preset": "whoosh",
      "family": "health"
    },
    "motions": [
      {
        "part": "mask",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "loops",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "mask",
        "stroke": [
          [
            "rect",
            {
              "x": 6,
              "y": 7,
              "width": "12",
              "height": 10,
              "rx": 2.5
            }
          ],
          [
            "path",
            {
              "d": "M8.5 10.5h7"
            }
          ],
          [
            "path",
            {
              "d": "M8.5 13.5h7"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "loops",
        "stroke": [
          [
            "path",
            {
              "d": "M6 9H4.2A1.7 1.7 0 0 0 2.5 10.7v2.6A1.7 1.7 0 0 0 4.2 15H6"
            }
          ],
          [
            "path",
            {
              "d": "M18 9h1.8a1.7 1.7 0 0 1 1.7 1.7v2.6a1.7 1.7 0 0 1-1.7 1.7H18"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "first-aid",
    "pascal": "FirstAid",
    "label": "First Aid Kit",
    "tags": [
      "health",
      "medical",
      "kit",
      "emergency",
      "care",
      "box"
    ],
    "motionDesc": "First aid kit snaps open ready to help",
    "sound": {
      "preset": "snap",
      "family": "health"
    },
    "motions": [
      {
        "part": "case",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cross",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "case",
        "stroke": [
          [
            "rect",
            {
              "x": 3,
              "y": 7.5,
              "width": "18",
              "height": 13,
              "rx": 2.2
            }
          ],
          [
            "path",
            {
              "d": "M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M12 11v6"
            }
          ],
          [
            "path",
            {
              "d": "M9 14h6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "heart-pulse",
    "pascal": "HeartPulse",
    "label": "Heart Pulse",
    "tags": [
      "health",
      "cardio",
      "ecg",
      "vitals",
      "heartbeat",
      "medical"
    ],
    "motionDesc": "Heart beats with a steady double pulse",
    "sound": {
      "preset": "thump",
      "family": "health"
    },
    "motions": [
      {
        "part": "heart",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "ecg",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "heart",
        "stroke": [
          [
            "path",
            {
              "d": "M12 20.2C7.5 16.8 3.5 13.5 3.5 9.2A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8.5 2.4c0 4.3-4 7.6-8.5 11Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "ecg",
        "stroke": [
          [
            "path",
            {
              "d": "M6.5 12h2.5l1.5-2.8 2.2 5.2 1.8-2.4h3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "hospital",
    "pascal": "Hospital",
    "label": "Hospital",
    "tags": [
      "health",
      "clinic",
      "medical",
      "doctor",
      "care",
      "tugora"
    ],
    "motionDesc": "Hospital clinic chimes warmly on check in",
    "sound": {
      "preset": "bell",
      "family": "health"
    },
    "motions": [
      {
        "part": "building",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "cross",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "building",
        "stroke": [
          [
            "rect",
            {
              "x": 4,
              "y": 4,
              "width": "16",
              "height": 16.5,
              "rx": 1.8
            }
          ],
          [
            "path",
            {
              "d": "M9.5 20.5v-4.5h5v4.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "cross",
        "stroke": [
          [
            "path",
            {
              "d": "M12 7.5v5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 10h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "iv-drip",
    "pascal": "IvDrip",
    "label": "IV Drip",
    "tags": [
      "health",
      "hospital",
      "saline",
      "infusion",
      "medical",
      "care"
    ],
    "motionDesc": "Saline IV bag drips steadily",
    "sound": {
      "preset": "water",
      "family": "health"
    },
    "motions": [
      {
        "part": "bag",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "tube",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "bag",
        "stroke": [
          [
            "rect",
            {
              "x": 7,
              "y": 4.5,
              "width": "10",
              "height": 11,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M10.5 3h3"
            }
          ],
          [
            "path",
            {
              "d": "M12 7.5v4"
            }
          ],
          [
            "path",
            {
              "d": "M10 9.5h4"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "tube",
        "stroke": [
          [
            "path",
            {
              "d": "M12 15.5V19a2 2 0 0 0 2 2h3"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "lungs",
    "pascal": "Lungs",
    "label": "Lungs",
    "tags": [
      "health",
      "breathing",
      "respiratory",
      "oxygen",
      "wellness",
      "air"
    ],
    "motionDesc": "Lungs expand gently with a calm breath",
    "sound": {
      "preset": "whoosh",
      "family": "health"
    },
    "motions": [
      {
        "part": "trachea",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "lobes",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "trachea",
        "stroke": [
          [
            "path",
            {
              "d": "M12 4v8"
            }
          ],
          [
            "path",
            {
              "d": "M12 9.5L8.5 12"
            }
          ],
          [
            "path",
            {
              "d": "M12 9.5l3.5 2.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "lobes",
        "stroke": [
          [
            "path",
            {
              "d": "M9.5 8.5C6.5 8.5 3.5 12 3.5 16.5c0 2 1.2 3.2 3 3.2 2 0 3.2-1 3.2-3V9.5c0-.6-.1-1-.2-1Z"
            }
          ],
          [
            "path",
            {
              "d": "M14.5 8.5c3 0 6 3.5 6 8 0 2-1.2 3.2-3 3.2-2 0-3.2-1-3.2-3V9.5c0-.6.1-1 .2-1Z"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "medical-thermometer",
    "pascal": "MedicalThermometer",
    "label": "Clinical Thermometer",
    "tags": [
      "health",
      "fever",
      "temperature",
      "vitals",
      "medical",
      "checkup"
    ],
    "motionDesc": "Clinical thermometer pings when reading is ready",
    "sound": {
      "preset": "ping",
      "family": "health"
    },
    "motions": [
      {
        "part": "tube",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "scale",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tube",
        "stroke": [
          [
            "path",
            {
              "d": "M15.8 4.2a2.5 2.5 0 0 1 3.5 3.5l-8.5 8.5a3.5 3.5 0 1 1-3.5-3.5l8.5-8.5Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "scale",
        "stroke": [
          [
            "circle",
            {
              "cx": 7.8,
              "cy": 16.2,
              "r": 1.3
            }
          ],
          [
            "path",
            {
              "d": "M9 15l5-5"
            }
          ],
          [
            "path",
            {
              "d": "M13 7l1.5 1.5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "medicine-bottle",
    "pascal": "MedicineBottle",
    "label": "Medicine Bottle",
    "tags": [
      "health",
      "pharmacy",
      "prescription",
      "rx",
      "pills",
      "medicine"
    ],
    "motionDesc": "Prescription bottle shakes with rattling tablets",
    "sound": {
      "preset": "pop",
      "family": "health"
    },
    "motions": [
      {
        "part": "cap",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bottle",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "cap",
        "stroke": [
          [
            "rect",
            {
              "x": 7,
              "y": 3.5,
              "width": "10",
              "height": 3.2,
              "rx": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bottle",
        "stroke": [
          [
            "rect",
            {
              "x": 5.5,
              "y": 6.7,
              "width": "13",
              "height": 13.8,
              "rx": 2
            }
          ],
          [
            "path",
            {
              "d": "M12 11v5"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 13.5h5"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "pill-capsule",
    "pascal": "PillCapsule",
    "label": "Pill Capsule",
    "tags": [
      "health",
      "medicine",
      "pharmacy",
      "capsule",
      "dose",
      "vitamin"
    ],
    "motionDesc": "Two tone pill capsule shakes briskly",
    "sound": {
      "preset": "pop",
      "family": "health"
    },
    "motions": [
      {
        "part": "capsule",
        "kind": "tilt",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "seam",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "capsule",
        "stroke": [
          [
            "path",
            {
              "d": "M13.5 4.8a4.2 4.2 0 0 1 6 6l-8.7 8.7a4.2 4.2 0 0 1-6-6l8.7-8.7Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "seam",
        "stroke": [
          [
            "path",
            {
              "d": "M9.2 9.2l6 6"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "stethoscope",
    "pascal": "Stethoscope",
    "label": "Stethoscope",
    "tags": [
      "health",
      "doctor",
      "checkup",
      "clinic",
      "heartbeat",
      "medical"
    ],
    "motionDesc": "Doctor stethoscope listens with a soft heartbeat",
    "sound": {
      "preset": "thump",
      "family": "health"
    },
    "motions": [
      {
        "part": "tube",
        "kind": "heartbeat",
        "amount": 1.16,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "bell",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tube",
        "stroke": [
          [
            "path",
            {
              "d": "M5 4v5a4.5 4.5 0 0 0 9 0V4"
            }
          ],
          [
            "path",
            {
              "d": "M4 4h2"
            }
          ],
          [
            "path",
            {
              "d": "M13 4h2"
            }
          ],
          [
            "path",
            {
              "d": "M9.5 13.5V16a4.5 4.5 0 0 0 9 0v-3"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "bell",
        "stroke": [
          [
            "circle",
            {
              "cx": 18.5,
              "cy": 10.8,
              "r": 2.2
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "syringe",
    "pascal": "Syringe",
    "label": "Syringe",
    "tags": [
      "health",
      "vaccine",
      "injection",
      "medical",
      "clinic",
      "shot"
    ],
    "motionDesc": "Medical syringe plunger glides down cleanly",
    "sound": {
      "preset": "zip",
      "family": "health"
    },
    "motions": [
      {
        "part": "barrel",
        "kind": "pendulum",
        "amount": 10,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "plunger",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "barrel",
        "stroke": [
          [
            "path",
            {
              "d": "M12.5 7L17 11.5l-7.2 7.2-4.5-4.5L12.5 7Z"
            }
          ],
          [
            "path",
            {
              "d": "M7.5 16.5L4 20"
            }
          ],
          [
            "path",
            {
              "d": "M11 11.5l1.5 1.5"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "plunger",
        "stroke": [
          [
            "path",
            {
              "d": "M14.8 9.2L18.5 5.5"
            }
          ],
          [
            "path",
            {
              "d": "M16.8 3.8l3.4 3.4"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "tooth",
    "pascal": "Tooth",
    "label": "Tooth",
    "tags": [
      "health",
      "dental",
      "dentist",
      "smile",
      "hygiene",
      "care"
    ],
    "motionDesc": "Clean molar tooth gleams with a crisp chime",
    "sound": {
      "preset": "chime",
      "family": "health"
    },
    "motions": [
      {
        "part": "tooth",
        "kind": "scalePulse",
        "amount": 1.12,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "shine",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "tooth",
        "stroke": [
          [
            "path",
            {
              "d": "M7.5 4.5c2 0 3.2.8 4.5.8s2.5-.8 4.5-.8c2.2 0 3.8 2 3.5 4.8-.3 2.5-1.2 4.5-1.5 7.5-.3 2.2-1.5 3.2-2.5 3.2-1.2 0-2-1.8-2.5-3.5-.4-1.2-1-1.5-1.5-1.5s-1.1.3-1.5 1.5c-.5 1.7-1.3 3.5-2.5 3.5-1 0-2.2-1-2.5-3.2-.3-3-1.2-5-1.5-7.5-.3-2.8 1.3-4.8 3.5-4.8Z"
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "shine",
        "stroke": [
          [
            "path",
            {
              "d": "M8.5 8.2c.6-.8 1.5-1.2 2.5-1.2"
            }
          ]
        ],
        "fill": []
      }
    ]
  },
  {
    "category": "health",
    "name": "wheelchair",
    "pascal": "Wheelchair",
    "label": "Wheelchair",
    "tags": [
      "health",
      "accessibility",
      "a11y",
      "mobility",
      "care",
      "inclusion"
    ],
    "motionDesc": "Accessible wheelchair rolls forward smoothly",
    "sound": {
      "preset": "tick",
      "family": "health"
    },
    "motions": [
      {
        "part": "wheel",
        "kind": "translateX",
        "amount": 2.2,
        "duration": 380,
        "spring": {
          "stiffness": 360,
          "damping": 16
        }
      },
      {
        "part": "frame",
        "kind": "translateY",
        "amount": -1.4,
        "duration": 340,
        "delay": 30,
        "spring": {
          "stiffness": 380,
          "damping": 15
        }
      }
    ],
    "parts": [
      {
        "part": "wheel",
        "stroke": [
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 15.5,
              "r": 4.5
            }
          ],
          [
            "circle",
            {
              "cx": 9.5,
              "cy": 15.5,
              "r": 1
            }
          ]
        ],
        "fill": []
      },
      {
        "part": "frame",
        "stroke": [
          [
            "circle",
            {
              "cx": 11.5,
              "cy": 5.2,
              "r": 1.6
            }
          ],
          [
            "path",
            {
              "d": "M11 8.5v4.5h5.5l2 5.5"
            }
          ],
          [
            "path",
            {
              "d": "M11 10.5h4"
            }
          ]
        ],
        "fill": []
      }
    ]
  }
];

export const ICON_BY_NAME: Record<string, IconDefinition> = Object.fromEntries(
  ICON_DEFINITIONS.map((d) => [d.name, d])
);
