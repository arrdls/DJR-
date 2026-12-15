var APP_DATA = {
  "scenes": [
    {
      "id": "0-perspective",
      "name": "Perspective",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5047359687300883,
          "pitch": 0.3411891344244644,
          "rotation": 0,
          "target": "1-gate"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-gate",
      "name": "Gate",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.3316923121373687,
          "pitch": 0.0594473786678158,
          "rotation": 3.141592653589793,
          "target": "0-perspective"
        },
        {
          "yaw": -0.06880976501657443,
          "pitch": 0.17333669691377196,
          "rotation": 0,
          "target": "2-front-yard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-front-yard",
      "name": "Front Yard",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5677410266234997,
          "pitch": 0.2836894006627766,
          "rotation": 0,
          "target": "1-gate"
        },
        {
          "yaw": -0.3678146486973084,
          "pitch": -0.04459611758636228,
          "rotation": 4.71238898038469,
          "target": "3-main-door"
        },
        {
          "yaw": -1.5633069640098576,
          "pitch": 0.024315130781129568,
          "rotation": 0,
          "target": "9-lanai"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-main-door",
      "name": "Main Door",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.2468109236776197,
          "pitch": 0.26089612185025324,
          "rotation": 0,
          "target": "4-foyer"
        },
        {
          "yaw": -0.7762237873132065,
          "pitch": 0.35808639340676507,
          "rotation": 4.71238898038469,
          "target": "1-gate"
        },
        {
          "yaw": -0.45937284875324913,
          "pitch": 0.3251363568841885,
          "rotation": 3.141592653589793,
          "target": "2-front-yard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-foyer",
      "name": "Foyer",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6126310684226564,
          "pitch": 0.17196764810268128,
          "rotation": 0,
          "target": "3-main-door"
        },
        {
          "yaw": 0.052047693346004564,
          "pitch": 0.35630851370526884,
          "rotation": 3.141592653589793,
          "target": "5-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-living",
      "name": "Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.8004006628568074,
          "pitch": 0.12525283954434485,
          "rotation": 9.42477796076938,
          "target": "4-foyer"
        },
        {
          "yaw": -1.4704033269564185,
          "pitch": 0.045425073854961084,
          "rotation": 3.141592653589793,
          "target": "6-dining"
        },
        {
          "yaw": -1.9227101147223546,
          "pitch": -0.041674184958539584,
          "rotation": 0,
          "target": "13-2f-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-dining",
      "name": "Dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.10951440379247046,
        "pitch": -0.000824986779447201,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.025968179741825637,
          "pitch": 0.06482221976661151,
          "rotation": 3.141592653589793,
          "target": "5-living"
        },
        {
          "yaw": 0.6679110318556134,
          "pitch": -0.18683896044319326,
          "rotation": 0,
          "target": "13-2f-hallway"
        },
        {
          "yaw": -2.2107755786624885,
          "pitch": 0.09912740189657399,
          "rotation": 0,
          "target": "7-kitchen"
        },
        {
          "yaw": 3.0361946779803866,
          "pitch": 0.2012197492619734,
          "rotation": 0,
          "target": "12-guest-room"
        },
        {
          "yaw": 1.834007386818353,
          "pitch": 0.10531157423057635,
          "rotation": 0,
          "target": "9-lanai"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.2271702943059761,
          "pitch": 0.007885315236613621,
          "rotation": 0,
          "target": "6-dining"
        },
        {
          "yaw": 1.4947221206242318,
          "pitch": 0.08095271067026033,
          "rotation": 0,
          "target": "11-service-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-maids-room",
      "name": "Maids Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.374027713591282,
          "pitch": 0.24818204097637064,
          "rotation": 0,
          "target": "10-rear"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-lanai",
      "name": "Lanai",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.0766679918267155,
          "pitch": 0.05755083163329999,
          "rotation": 0,
          "target": "6-dining"
        },
        {
          "yaw": 1.5409043609123856,
          "pitch": 0.04239189581765146,
          "rotation": 1.5707963267948966,
          "target": "10-rear"
        },
        {
          "yaw": -1.4984399177076355,
          "pitch": 0.11273657518581004,
          "rotation": 0,
          "target": "2-front-yard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-rear",
      "name": "Rear",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.3330929773867606,
          "pitch": 0.08155820739300523,
          "rotation": 1.5707963267948966,
          "target": "8-maids-room"
        },
        {
          "yaw": -0.03728544100444964,
          "pitch": 0.04870803015009528,
          "rotation": 6.283185307179586,
          "target": "11-service-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-service-kitchen",
      "name": "Service Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5238094196558905,
          "pitch": 0.06859726955668322,
          "rotation": 1.5707963267948966,
          "target": "7-kitchen"
        },
        {
          "yaw": 0.6189313629543847,
          "pitch": 0.16547247201233972,
          "rotation": 4.71238898038469,
          "target": "8-maids-room"
        },
        {
          "yaw": 0.9141579752621851,
          "pitch": 0.12322605221481098,
          "rotation": 0,
          "target": "10-rear"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-guest-room",
      "name": "Guest Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.650765979695132,
          "pitch": 0.285340025141819,
          "rotation": 0,
          "target": "6-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-2f-hallway",
      "name": "2F Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.23917104119739818,
          "pitch": 0.6865739260431827,
          "rotation": 3.141592653589793,
          "target": "6-dining"
        },
        {
          "yaw": -1.8677874124303564,
          "pitch": 0.531624735321202,
          "rotation": 3.141592653589793,
          "target": "5-living"
        },
        {
          "yaw": 0.7411718944232035,
          "pitch": 0.2246112781211309,
          "rotation": 0,
          "target": "14-master-bedroom"
        },
        {
          "yaw": -2.9691112897375067,
          "pitch": 0.2315871396045459,
          "rotation": 0,
          "target": "16-study-area"
        },
        {
          "yaw": -1.1327847992588875,
          "pitch": -0.23756467232853673,
          "rotation": 0,
          "target": "17-3rd-floor-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-master-bedroom",
      "name": "Master Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.2500359199252884,
          "pitch": 0.06939366867882057,
          "rotation": 0,
          "target": "13-2f-hallway"
        },
        {
          "yaw": -0.5732929060822975,
          "pitch": 0.10329002942983223,
          "rotation": 0,
          "target": "15-walk-in-closet"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-walk-in-closet",
      "name": "Walk in Closet",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.3233434753932851,
          "pitch": 0.3585731486824155,
          "rotation": 0,
          "target": "14-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-study-area",
      "name": "Study Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4061092998156326,
          "pitch": 0.20566887782648813,
          "rotation": 0,
          "target": "13-2f-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-3rd-floor-hallway",
      "name": "3rd Floor Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.060503758258318996,
          "pitch": 0.14576132793546925,
          "rotation": 0,
          "target": "18-bedroom-2"
        },
        {
          "yaw": 1.7756807758828685,
          "pitch": 0.3599342739982827,
          "rotation": 0,
          "target": "19-family-area"
        },
        {
          "yaw": -1.330090799643859,
          "pitch": 0.6589845613007554,
          "rotation": 3.141592653589793,
          "target": "13-2f-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-bedroom-2",
      "name": "Bedroom 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.4055372414073997,
          "pitch": 0.5124331078265385,
          "rotation": 0,
          "target": "17-3rd-floor-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-family-area",
      "name": "Family Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5701154640365402,
          "pitch": 0.11344130672199348,
          "rotation": 0,
          "target": "17-3rd-floor-hallway"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "DJR1215",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
