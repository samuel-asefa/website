import type { Project } from './types';
import { figure, photo, render, screenshot } from './media';
import { MENTORS } from './mentors';

/**
 * Projects, in no particular order (pages sort them).
 *
 * To add a project: append one entry, put its images in public/images,
 * run `npm run media`, and it appears on projects.html. The homepage picks its
 * projects in src/render/pages/home.ts. See README → "Adding a project".
 */
export const projects: Project[] = [
  // ───────────────────────────── Hardware ─────────────────────────────
  {
    slug: 'push-back-robot',
    title: 'VEX Robot: Push Back',
    line: 'Our VEX team, 750W, built this robot for the 2025-26 season, and as Build Lead I ran the build, CAD, and testing through more than ten major design iterations.',
    category: 'hardware',
    field: 'yellow',
    cutout: {
      src: '/images/cutouts/cutout-robot-push-back.webp',
      alt: 'Team 750W’s Push Back robot: an aluminum VEX frame with red and green sprockets, red pneumatic cylinders, and a curved arm over the top.',
      scale: 0.9,
    },
    tags: ['Robotics', 'CAD', 'VEX V5'],
    depth: 'case-study',
    dates: '2025–26 season',
    start: '2025-06',
    status: 'Competed in the 2025–26 season',
    summary:
      'VEX comes out with a new game every spring, so every year our team starts over and designs, builds, and programs a new robot for it. The game for 2025–26 was Push Back, and I became 750W’s Build Lead that June, which made me responsible for building our competition robot, designing it in CAD, and testing it all season.',
    role: 'Build Lead for Team 750W and Workshop Lead for all six of our school’s teams',
    team: 'Team 750W, South Brunswick High School Robotics Club',
    cover: photo(
      '/images/projects/push-back-robot/push-back-robot.jpeg',
      '750W’s Push Back robot photographed from floor level against a dark background: an aluminum VEX frame with red and green sprockets, red pneumatic cylinders, and a curved arm arching over the top.',
      {
        caption:
          'Our Push Back robot from the 2025–26 season.',
        focus: '50% 40%',
        ratio: '4 / 5',
      },
    ),
    facts: [
      { value: '25–10', label: 'record in qualification matches', condition: 'a 71.4% win rate for the 2025–26 season' },
      { value: '10+', label: 'major design iterations', condition: 'since I became Build Lead in June 2025' },
      { value: '2', label: 'Amaze Awards', condition: 'at the SBHS and Pirate Popoff Push Back tournaments' },
    ],
    recognition: [
      { title: 'Amaze Award, SBHS Push Back Tournament', scope: 'team' },
      { title: 'Amaze Award, Pirate Popoff Push Back Tournament', scope: 'team' },
    ],
    sections: {
      context: {
        title: 'My role on the team',
        blocks: [
          {
            type: 'steps',
            steps: [
              { label: 'Builder and Programmer', date: '2023–24', html: 'I joined 750W in 9th grade as a builder and programmer, and the game that season was Over Under.' },
              { label: 'CAD Lead', date: '2024–25', html: 'I led the CAD for our <a href="/projects/high-stakes-robot.html">High Stakes</a> robot, which won the Excellence Award at the CCHS tournament out of 36 teams.' },
              { label: 'Build Lead and Workshop Lead', date: '2025–present', html: 'I lead the build, CAD, and testing for our competition robot, and I also teach workshops for builders from all six of our school’s teams.' },
            ],
          },
          {
            type: 'text',
            html: 'We program the robot in C++ with a custom PID library. The awards on this page were won by the whole team, and my part in them was leading the build and the design changes behind the robot.',
          },
        ],
      },
      design: {
        title: 'Concepts in CAD',
        blocks: [
          {
            type: 'text',
            html: 'These are some of the designs we worked through in CAD during the season, including an earlier concept, a later one that we checked against a goal, and another robot called BasketBot.',
          },
          {
            type: 'figures',
            media: [
              figure('/images/projects/push-back-robot/OldPushBackConcept.png', 'CAD model of a 750W robot holding a stack of red and blue Push Back blocks inside its frame, with a spiked intake roller at the front.', {
                caption: 'An earlier concept that holds red and blue blocks inside the frame.',
              }),
              figure('/images/projects/push-back-robot/PushBackConcept.png', 'CAD model of a later 750W concept: a tall aluminum frame with a row of flex-wheel rollers on an angled intake at the front and an air tank along the side.', {
                caption: 'A later concept with a flex-wheel intake on an angled arm.',
              }),
            ],
          },
          {
            type: 'figure',
            media: figure('/images/projects/push-back-robot/PushBackConceptInAction.png', 'The later concept in CAD, tilted against an orange long goal on the field, with a red block at the top of the intake.', {
              caption: 'The later concept lined up against a goal in CAD, with a block at the top of its intake.',
            }),
          },
          {
            type: 'figures',
            media: [
              figure('/images/projects/push-back-robot/BasketBot.png', 'CAD model of BasketBot: a 750W robot with a large mesh basket on top and a stack of spoked roller intakes carrying a column of red blocks.', {
                caption: 'BasketBot, which has a mesh basket on top of a column of roller intakes.',
              }),
              figure('/images/projects/push-back-robot/BasketBotInAction.png', 'BasketBot in CAD on the field, loaded with red blocks in its intake and blue blocks in its basket.', {
                caption: 'BasketBot on the field in CAD, loaded up with red and blue blocks.',
              }),
            ],
          },
        ],
      },
      process: {
        title: 'Building version 2',
        blocks: [
          {
            type: 'figure',
            media: photo('/images/projects/push-back-robot/V2PushBack.png', 'Version 2 of the Push Back robot on a carpeted floor, with a curved chain-mesh hood over red sprockets, an aluminum frame, and red and blue blocks scattered around it.', {
              caption: 'Version 2 of the robot after we built it, with Push Back blocks around it on the floor.',
            }),
          },
        ],
      },
      evidence: {
        title: 'Results',
        blocks: [
          {
            type: 'list',
            items: [
              'We finished the 2025–26 season with a 25–10 record in qualification matches, which is a 71.4% win rate.',
              'We won two Amaze Awards that season, at the SBHS and Pirate Popoff Push Back tournaments. If you count the season before, our three judged awards came at tournaments with 36, 56, and 65 teams.',
              '750W has also qualified for the state championship three times.',
            ],
          },
        ],
      },
    },
    technologies: ['VEX V5', 'C++', 'PID control', 'CAD'],
    links: [
      { label: 'Team 750W site', href: 'https://750w.github.io/', kind: 'site' },
      { label: '750W on GitHub', href: 'https://github.com/750W', kind: 'code' },
      { label: 'My CAD tutorial series', href: 'https://www.youtube.com/@samuel-asefa', kind: 'video', note: 'seven parts on YouTube' },
    ],
    related: ['high-stakes-robot', 'roboroute', 'adaptive-sensor-fusion'],
  },
  {
    slug: 'high-stakes-robot',
    title: 'VEX Robot: High Stakes',
    line: 'We designed this robot for the 2024-25 VEX season, when I was 750W’s CAD Lead and we won the Excellence Award at the CCHS tournament.',
    category: 'hardware',
    field: 'sky',
    cutout: {
      src: '/images/cutouts/cutout-banquetbot.webp',
      alt: 'CAD model of BanquetBot, the High Stakes robot, with two red pneumatic tanks and a chain-driven intake up the middle.',
      scale: 0.9,
    },
    tags: ['Robotics', 'CAD', 'VEX V5'],
    depth: 'overview',
    dates: '2024–25 season',
    start: '2024-05',
    status: 'Competed in the 2024–25 season',
    summary:
      'High Stakes was the VEX V5 Robotics Competition game for 2024–25, where teams score rings on stakes and mobile goals. I was 750W’s CAD Lead that season, and BanquetBot, the robot in these pictures, is one of the designs we made for it. The robot we competed with won the Excellence Award at the CCHS High Stakes Tournament out of 36 teams.',
    role: 'CAD Lead, Team 750W',
    team: 'Team 750W, South Brunswick High School Robotics Club',
    cover: render('/images/projects/high-stakes-robot/BanquetBotInAction.png', 'CAD model of BanquetBot on a High Stakes field next to the ladder, with red and blue rings and orange and blue mobile-goal stakes around it.', {
      caption: 'BanquetBot on a High Stakes field in CAD, next to the ladder with rings and mobile goals around it.',
    }),
    recognition: [
      { title: 'Excellence Award, CCHS High Stakes Tournament', scope: 'team', detail: 'Out of 36 teams' },
    ],
    sections: {
      design: {
        title: 'BanquetBot in CAD',
        blocks: [
          {
            type: 'figure',
            media: figure('/images/projects/high-stakes-robot/BanquetBot.png', 'CAD model of a VEX robot with a tall chain-driven conveyor in the middle, two red pneumatic air tanks, omni-wheel drive, and two clamp arms on top.', {
              caption: 'BanquetBot has a chain-driven conveyor up the middle, two air tanks, and clamp arms on top.',
            }),
          },
        ],
      },
    },
    technologies: ['VEX V5', 'CAD'],
    links: [
      { label: 'Team 750W site', href: 'https://750w.github.io/', kind: 'site' },
      { label: 'My CAD tutorial series', href: 'https://www.youtube.com/@samuel-asefa', kind: 'video', note: 'seven parts on YouTube' },
    ],
    related: ['push-back-robot', 'roboroute'],
  },
  {
    slug: 'robot-tour',
    title: 'Robot Tour',
    line: 'We programmed this small self-driving robot for Robot Tour, a Science Olympiad build event where it has to drive itself to a target point.',
    category: 'hardware',
    field: 'orange',
    cutout: {
      src: '/images/cutouts/cutout-robot-tour-bot.webp',
      alt: 'A small round Pololu 3pi+ robot seen from above, with its circuit board and a blue status light.',
      scale: 0.7,
    },
    tags: ['Robotics', 'Science Olympiad', 'Arduino'],
    depth: 'overview',
    dates: '2025–26 season',
    start: '2025-09',
    team: 'SBHS Science Olympiad',
    summary:
      'Robot Tour is a Science Olympiad build event where teams design, build, and program a robot that drives itself along a track to a target point and tries to finish as close as possible to a set time. Ours is built on a Pololu 3pi+ 32U4 and programmed in Arduino, and the clips below are from when we were testing it in February 2026.',
    cover: photo('/images/projects/robot-tour/robot-tour.jpg', 'A small round Pololu 3pi+ robot with a blue status light sitting on a beige foam mat, with a hand holding a pencil beside it.', {
      caption: 'Marking the robot’s starting position before a test run.',
    }),
    sections: {
      process: {
        title: 'Testing the robot',
        blocks: [
          {
            type: 'videos',
            videos: [
              {
                src: '/media/video/robot-tour-imu-test.mp4',
                poster: '/media/video/robot-tour-imu-test-poster.jpg',
                width: 720,
                height: 1280,
                label: 'A hand turns the round robot beside a laptop running the Arduino IDE, whose serial monitor scrolls accelerometer, magnetometer, and gyroscope readings.',
                caption: 'Turning the robot by hand to check its motion sensors while the accelerometer, magnetometer, and gyroscope readings scroll by on the laptop (10 seconds).',
              },
              {
                src: '/media/video/robot-tour-test-run.mp4',
                poster: '/media/video/robot-tour-test-run-poster.jpg',
                width: 720,
                height: 1280,
                label: 'A hand marks the robot’s start position on a foam mat with a pencil, then the robot drives itself away across the mat.',
                caption: 'A test run where we mark the starting position and then the robot drives itself across the mat (17 seconds).',
              },
              {
                src: '/media/video/robot-tour-short-run.mp4',
                poster: '/media/video/robot-tour-short-run-poster.jpg',
                width: 720,
                height: 1280,
                label: 'The robot drives across the foam mat as someone walks alongside it.',
                caption: 'A shorter run across the mat (2 seconds).',
              },
            ],
          },
        ],
      },
    },
    technologies: ['C++', 'Arduino', 'Pololu 3pi+ 32U4'],
    related: ['push-back-robot', 'sciolytics'],
  },
  {
    slug: 'ndvi-payload',
    title: 'NDVI Mapping Payload',
    line: 'Our aerospace club built this vegetation-mapping payload for NASA TechRise to fly on a high-altitude balloon, and I designed its circuitry and wrote the code that logs its data.',
    category: 'hardware',
    field: 'navy',
    cutout: {
      src: '/images/cutouts/cutout-payload.webp',
      alt: 'The NASA TechRise payload in its clear case, with an engraved South Brunswick Aerospace plate, a Metro M4 board, and colored wires.',
      scale: 0.9,
    },
    tags: ['Aerospace', 'Embedded', 'Sensors'],
    depth: 'case-study',
    dates: '2026',
    start: '2026-01',
    status: 'Payload hardware and logging code built',
    summary:
      'Our aerospace club proposed a payload that would map NDVI, an index of how healthy vegetation is, with the help of machine learning. NASA picked it as a TechRise Student Challenge winner in the high-altitude balloon category and gave us $1,500 to build it. As Electronics Lead, I designed the payload’s circuitry and onboard data collection, and I wrote the code that saves flight telemetry and readings from four sensors to an SD card once per second.',
    role: 'Electronics Lead',
    team: 'South Brunswick High School Aerospace Club',
    cover: photo(
      '/images/projects/ndvi-payload/nasapayload.jpeg',
      'The payload: a tall clear acrylic enclosure on a lab table, packed with sensor boards and colored jumper wires, with a cable leaving through the white top plate.',
      {
        caption: 'The payload after we put it together in its clear enclosure.',
        focus: '50% 55%',
        ratio: '3 / 4',
      },
    ),
    facts: [
      { value: '$1,500', label: 'from NASA TechRise', condition: 'to build the payload our team proposed' },
      { value: '39', label: 'values in every log row', condition: 'saved to an SD card once per second' },
      { value: '5', label: 'data sources', condition: 'the flight telemetry and four I²C sensors' },
    ],
    recognition: [
      {
        title: 'NASA TechRise Student Challenge winner',
        scope: 'team',
        detail: 'High-altitude balloon category, with $1,500 to build the payload',
        date: 'Jan 2026',
      },
    ],
    sections: {
      context: {
        title: 'What NDVI measures',
        blocks: [
          {
            type: 'text',
            html: 'NDVI stands for Normalized Difference Vegetation Index, and it compares how much near-infrared and red light a surface reflects, using <span class="math">NDVI = (NIR − Red) / (NIR + Red)</span>. Healthy vegetation reflects a lot of near-infrared light, so it scores high. During the flight our payload records the raw spectral channels, including near-infrared, along with its position and orientation, so the index can be calculated and mapped after we get it back.',
          },
        ],
      },
      design: {
        title: 'How it collects data',
        blocks: [
          { type: 'diagram', id: 'ndvi-dataflow', caption: 'How data moves through the payload, from the sensors to the SD card.' },
          {
            type: 'list',
            items: [
              'The WorldView flight module sends GPS position, altitude, speed, heading, vertical velocity, pressure, temperature, and flight status.',
              'An AS7343 spectral sensor reads 11 channels, covering eight visible bands (F1–F8) and near-infrared, and we can adjust its gain and integration time.',
              'A TSL2591 light sensor measures lux along with infrared, visible, and full-spectrum intensity.',
              'A BME280 records temperature, humidity, and pressure, and gives us an altitude estimate.',
              'An MPU6050 records acceleration and rotation on all three axes.',
            ],
          },
          {
            type: 'text',
            html: 'The firmware checks every sensor when it starts up, and if one of them fails it writes <code>N/A</code> in that sensor’s columns and keeps running so we still get the rest of the data. A Neopixel shows which phase the flight is in (initializing, launching, floating, or terminating), and the GO LED blinks in a pattern that tells us whether telemetry is coming through.',
          },
        ],
      },
      evidence: {
        title: 'Building the payload',
        blocks: [
          {
            type: 'figures',
            media: [
              photo('/images/projects/ndvi-payload/nasa-techrise-soldering.JPG', 'A student in a black hoodie solders at a bench under a desk lamp, with a laptop open on a video call to the left and an orange tool case to the right.', {
                caption: 'Soldering parts for the payload.',
                focus: '45% 50%',
              }),
              photo('/images/projects/ndvi-payload/techrise.webp', 'Nine students stand in a row in a school lab around a woman holding a NASA TechRise certificate.', {
                caption: 'Our TechRise team with the winner’s certificate.',
                focus: '50% 45%',
              }),
            ],
          },
          {
            type: 'figures',
            media: [
              photo('/images/projects/ndvi-payload/TechRise1.jpg', 'The payload in its clear enclosure, set into pink foam, with a 3D-printed plate reading South Brunswick Aerospace, NASA TechRise and an Adafruit Metro M4 Express board inside.', {
                caption: 'The finished payload in its foam case, with our 3D-printed South Brunswick Aerospace and NASA TechRise plate on it and the Adafruit Metro M4 Express board inside.',
              }),
              photo('/images/projects/ndvi-payload/TechRise2.jpg', 'A livestream frame of a high-altitude balloon rising into a blue sky with a gondola and parachute below it, with an overlay listing launch stages and Liftoff highlighted.', {
                caption: 'The TechRise balloon lifting off on World View’s launch livestream.',
              }),
            ],
          },
        ],
      },
    },
    technologies: ['Python', 'Adafruit Metro M4 Express', 'I²C sensors', 'SD logging', 'Soldering'],
    links: [
      { label: 'Payload firmware', href: 'https://github.com/SBAerospace/NDVI-Mapping', kind: 'code' },
      { label: 'SBHS Aerospace Club', href: 'https://sbaerospace.vercel.app/', kind: 'site' },
    ],
    related: ['rocketry-airbrakes', 'circuitspace'],
  },
  {
    slug: 'rocketry-airbrakes',
    title: 'Competition Rockets & Airbrakes',
    line: 'Our aerospace club flies these rockets in the American Rocketry Challenge, and one of them has an airbrake system I built that predicts how high the rocket will go and slows it down to hit its target.',
    category: 'hardware',
    field: 'sky',
    cutout: {
      src: '/images/cutouts/cutout-rocket.webp',
      alt: 'The 2026–27 competition rocket, red with a white nose cone, a gold band, and gold fins.',
      scale: 0.92,
    },
    tags: ['Aerospace', 'CAD', 'Embedded'],
    depth: 'case-study',
    dates: '2024 – present',
    start: '2024-09',
    status: 'Ongoing in the 2026–27 season',
    summary:
      'Our aerospace club designs, builds, and flies rockets for the American Rocketry Challenge (ARC), and in 2025 we made it to the national finals and placed 50th out of 100 teams. For the 2025–26 rocket, I built and programmed an airbrake system, which is a 3D-printed module with a servo that pushes flaps out through the body tube. Its flight code uses barometer and accelerometer readings to predict the rocket’s apogee, or peak height, and then opens the flaps to aim for a 750 ft target.',
    role: 'Design Lead and Electronics Lead (2025–26); Co-Vice President (2026–27)',
    team: 'South Brunswick High School Aerospace Club',
    cover: photo(
      '/images/projects/rocketry-airbrakes/LastYearRocketUpClose.png',
      'A gray rocket with a blue band and blue fins leaving the launch rail over a snowy field, with a purple-white motor flame at the base.',
      {
        caption: 'Our 2025–26 rocket leaving the launch rail at a winter launch.',
        focus: '50% 45%',
        ratio: '3 / 4',
      },
    ),
    facts: [
      { value: '50th of 100', label: 'at the 2025 ARC national finals', condition: 'after qualifying in the top 100 of 1,001 entries' },
      { value: '750 ft', label: 'target height for the airbrakes', condition: '228.6 m in the 2025–26 flight code' },
      { value: '20+', label: 'rocket parts I designed and 3D-printed', condition: 'including fin cans, transitions, and airbrakes' },
    ],
    recognition: [
      {
        title: 'American Rocketry Challenge 2025, national finalist',
        scope: 'team',
        detail: 'Top 100 of 1,001 entries, then 50th at the national finals in Virginia',
        date: 'Apr 2025',
      },
    ],
    sections: {
      context: {
        title: 'The competition',
        blocks: [
          {
            type: 'text',
            html: 'The American Rocketry Challenge is a national student competition where your score depends on how close your rocket gets to a target altitude and flight time, and our club builds a new rocket for it every season. I joined as a member in 2024–25, became Design Lead and Electronics Lead the year after, and I’m the club’s Co-Vice President this year.',
          },
          {
            type: 'figure',
            media: photo('/images/projects/rocketry-airbrakes/arc.jpg', 'Nine members of the aerospace team in matching navy shirts and lanyards stand in front of the American Rocketry Challenge backdrop.', {
              caption: 'Our team at the 2025 ARC national finals in Virginia, where we placed 50th out of 100.',
            }),
          },
        ],
      },
      design: {
        title: 'The airbrake',
        blocks: [
          {
            type: 'text',
            html: 'To get closer to the target altitude, our 2025–26 rocket carries airbrakes, which are flaps that extend from the body tube partway through the climb to add drag. I 3D-printed the module, and a servo in its lower bay drives the flaps.',
          },
          {
            type: 'figure',
            media: figure('/images/projects/rocketry-airbrakes/Airbrakes.png', 'Section view of the airbrake module in CAD: a servo in the lower bay, a linkage above it, and thin flaps sticking out through slots on both sides of the body tube, with bolts holding the bulkheads together.', {
              caption: 'A section view of the airbrake module in CAD, where you can see the servo (lower middle) that drives the flaps out through slots in the body tube.',
            }),
          },
          {
            type: 'text',
            html: 'The flight code (<a href="https://github.com/samuel-asefa/RocketPlus">Rocket++</a>) runs on an Arduino-compatible board with a BME280 barometer and an MPU6050 accelerometer connected over I²C, and it goes through the same steps during the whole climb.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'It gets the rocket’s altitude from barometric pressure and its vertical velocity from integrating the accelerometer.',
              'On every loop, it simulates the rest of the climb with gravity and quadratic drag in 0.01 s steps to predict the apogee with and without the brakes open.',
              'When the predicted apogee with the brakes open comes down to the 228.6 m (750 ft) target, it turns the servo from 0° to 90° to open them.',
            ],
          },
          {
            type: 'video',
            video: {
              src: '/media/video/airbrakes-bench-test.mp4',
              poster: '/media/video/airbrakes-bench-test-poster.jpg',
              width: 720,
              height: 1280,
              label: 'Bench test: a printed airbrake section on a desk; the servo turns and the flaps slide out through slots in the tube.',
              caption: 'Testing the printed airbrake section on a desk, where the servo turns and the flaps slide out through the body tube (4 seconds).',
            },
            beside: photo('/images/projects/rocketry-airbrakes/OriginalAirbrakesCircuit.jpeg', 'A breadboard on a white table with a small purple microcontroller board, an MPU-6050 sensor board, a second purple sensor board, and many colored jumper wires, connected by a blue USB cable.', {
              caption: 'The first airbrake circuit on a breadboard, with a microcontroller, an MPU-6050 (right), and a second sensor board. For the flight version I moved everything to custom wiring and a printed circuit board.',
            }),
          },
        ],
      },
      process: {
        title: 'Three seasons of rockets',
        blocks: [
          {
            type: 'steps',
            steps: [
              { label: 'National finals', date: '2024–25', html: 'We qualified for the ARC national finals as one of the top 100 teams out of 1,001 entries, and then placed 50th in Virginia.' },
              { label: 'Airbrake rocket', date: '2025–26', html: 'We built a new rocket with the airbrake module inside and flew it at launches on grass and in the snow.' },
              { label: 'This year’s rocket', date: '2026–27', html: 'This season’s rocket is red and tan, and we modeled the whole thing in CAD before putting it together.' },
            ],
          },
          {
            type: 'figure',
            media: figure('/images/projects/rocketry-airbrakes/LastYearRocketCAD.png', 'Side view CAD of the 2025–26 rocket: a blue nose cone, a gray body tube with a mechanism bay in the middle where small flaps stick out, and blue fins at the tail.', {
              caption: 'The 2025–26 rocket in CAD, with the airbrake bay in the middle of the body tube.',
            }),
          },
          {
            type: 'video',
            video: {
              src: '/media/video/rocket-launch-2025-26.mp4',
              poster: '/media/video/rocket-launch-2025-26-poster.jpg',
              width: 720,
              height: 1280,
              label: 'A rocket on a launch rail in a grassy field lifts off with a smoke trail and climbs out of frame.',
              caption: 'Launching the 2025–26 rocket from a grassy field (6 seconds).',
            },
          },
          {
            type: 'figure',
            media: figure('/images/projects/rocketry-airbrakes/ThisYearRocketCAD.png', 'Side view CAD of the 2026–27 rocket: a gold nose cone, a copper-colored body with a mechanism bay in the middle, and gold fins at the tail.', {
              caption: 'This year’s rocket, for the 2026–27 season, in CAD.',
            }),
          },
          {
            type: 'figures',
            media: [
              photo('/images/projects/rocketry-airbrakes/ThisYearRocket.png', 'A tall red rocket with tan nose cone, coupler, and fins standing upright in a room, next to a desk with a monitor and a cordless drill.', {
                caption: 'This year’s rocket after we put it together.',
                focus: '50% 40%',
              }),
              photo('/images/projects/rocketry-airbrakes/aerospace-team-2026.jpg', 'Nine students stand behind a table with a South Brunswick Aerospace Club banner in a park, with a red rocket and two white model rockets standing on the table.', {
                caption: 'Some of this year’s club members with the new rocket.',
                focus: '50% 40%',
              }),
            ],
          },
        ],
      },
      evidence: {
        title: 'The parts I printed',
        blocks: [
          {
            type: 'text',
            html: 'I’ve designed and 3D-printed more than 20 parts for our rockets, including fin cans, transition pieces, and the airbrakes, and I used finite element analysis (FEA) and computational fluid dynamics (CFD) to refine the designs.',
          },
          {
            type: 'figures',
            media: [
              figure('/images/projects/rocketry-airbrakes/FinCan.png', 'CAD render of a blue fin can: a short tube with four swept fins, cutouts in the wall, and a threaded ring inside.', {
                caption: 'One of the fin cans in CAD.',
              }),
              photo('/images/projects/rocketry-airbrakes/Prints.png', '3D-printed blue parts laid out on a quilt: two body-tube sections, a finned section, two slotted discs, four small flaps, a grid plate, a square frame, and two cross-shaped brackets.', {
                caption: 'Printed rocket parts laid out before we put them together.',
              }),
            ],
          },
        ],
      },
      reflection: {
        title: 'What’s next for the flight code',
        blocks: [
          {
            type: 'list',
            items: [
              'I want to add a Kalman filter for a smoother velocity estimate, since the code currently gets velocity from the accelerometer alone.',
              'Flights should log to flash memory, because right now the data only goes out over serial.',
              'It also needs an override switch and fallback thresholds so the airbrakes can be deployed manually.',
            ],
          },
          {
            type: 'text',
            html: 'If you want to use the public code, the drag and mass constants in it are placeholders, so you’ll need to set them for your own rocket.',
          },
        ],
      },
    },
    technologies: ['C++', 'Arduino', 'BME280', 'MPU6050', 'CAD', '3D printing', 'FEA and CFD'],
    links: [
      { label: 'Airbrake flight code (Rocket++)', href: 'https://github.com/samuel-asefa/RocketPlus', kind: 'code' },
      { label: 'SBHS Aerospace Club', href: 'https://sbaerospace.vercel.app/', kind: 'site' },
    ],
    related: ['ndvi-payload', 'circuitspace'],
  },
  {
    slug: 'dexarm',
    title: 'DexArm',
    line: 'We’re building this low-cost prosthetic arm at VividSense to help people grip, lift, and let go of everyday objects.',
    category: 'hardware',
    field: 'red',
    cutout: {
      src: '/images/cutouts/cutout-prosthetic-arm.webp',
      alt: 'The black DexArm prosthetic arm, standing upright with an open palm.',
      scale: 0.94,
    },
    tags: ['Assistive tech', 'Arduino'],
    depth: 'overview',
    dates: '2025–26',
    start: '2025-10',
    status: 'In development',
    summary:
      'DexArm is a low-cost, modular prosthetic arm that’s meant to give people back everyday functions like gripping, lifting, and releasing objects. I helped build it as VividSense’s Head of Engineering, and in April 2026 it won first place at LaunchSB out of 39 teams.',
    role: 'Head of Engineering, VividSense',
    team: 'VividSense',
    cover: photo(
      '/images/projects/dexarm/dexarm.png',
      'The DexArm prosthetic arm in black, standing upright with its palm open and fingers raised, against a dark gray backdrop.',
      { caption: 'DexArm, the prosthetic arm we’re building at VividSense.' },
    ),
    gallery: [
      photo(
        '/images/projects/dexarm/dexarm.jpg',
        'An early DexArm prototype against a dark blue backdrop: cardboard fingers and palm, with small servos and wiring held in the palm with blue tape and a power cable leading out the side.',
        { caption: 'An early DexArm prototype with cardboard fingers and the servos and wiring taped into the palm.' },
      ),
    ],
    recognition: [
      { title: 'LaunchSB, 1st place', scope: 'team', detail: 'Out of 39 teams', date: 'Apr 2026' },
    ],
    technologies: ['C++', 'Arduino', 'Servo control'],
    links: [
      { label: 'DexArm on VividSense', href: 'https://vividsense.vercel.app/product/dexarm', kind: 'site' },
      { label: 'Source', href: 'https://github.com/samuel-asefa/Dexarm', kind: 'code' },
    ],
    related: ['surroundscanner'],
  },
  {
    slug: 'surroundscanner',
    title: 'SurroundScanner',
    line: 'These glasses use ultrasonic sensors to notice nearby obstacles and warn people with visual impairments through sound.',
    category: 'hardware',
    field: 'navy',
    tags: ['Assistive tech', 'Arduino', '3D printing'],
    depth: 'overview',
    dates: '2024–25',
    start: '2024-12',
    summary:
      'SurroundScanner is a pair of glasses with ultrasonic sensors that detect nearby obstacles and alert the wearer through audio, so people with visual impairments have a low-cost way to navigate. I helped build it at VividSense, and it placed second at LaunchSB in April 2025 out of 42 teams.',
    role: 'Head of Engineering, VividSense',
    team: 'VividSense',
    cover: photo(
      '/images/projects/surroundscanner/surroundscanner.png',
      'A pair of glasses with two round ultrasonic sensors mounted on the bridge, lit blue and photographed low over a grid of glowing dots.',
      {
        caption: 'The SurroundScanner glasses, with two ultrasonic sensors mounted at the bridge.',
        focus: '50% 40%',
        ratio: '16 / 9',
      },
    ),
    recognition: [
      { title: 'LaunchSB, 2nd place', scope: 'team', detail: 'Out of 42 teams', date: 'Apr 2025' },
    ],
    technologies: ['C++', 'Arduino', 'Ultrasonic sensing', '3D printing'],
    links: [
      { label: 'SurroundScanner on VividSense', href: 'https://vividsense.vercel.app/product/surrounding-scanner', kind: 'site' },
      { label: 'Source', href: 'https://github.com/samuel-asefa/SurroundScanner', kind: 'code' },
    ],
    related: ['dexarm'],
  },

  // ───────────────────────────── Software ─────────────────────────────
  {
    slug: 'roboroute',
    title: 'RoboRoute',
    line: 'I made this web app for planning a VEX robot’s autonomous route. You lay it out on a 3D field, watch a simulation of your robot drive it, and copy the code into your program.',
    category: 'software',
    field: 'green',
    tags: ['Robotics', 'Web app'],
    depth: 'case-study',
    dates: 'Dec 2024 – present',
    start: '2024-12',
    status: 'Live, version 4.1',
    summary:
      'A VEX match starts with 15 seconds where the robot has to drive itself, so every team has to turn its strategy into exact positions and headings on the field, and then turn those into code. I made RoboRoute so you can do all of that in the browser. You build the route step by step on a 3D model of the field, a simulation of your own robot drives it, and once you like it you copy the code for <a href="https://github.com/LemLib/LemLib">LemLib</a>, <a href="https://github.com/EZ-Robotics/EZ-Template">EZ-Template</a>, or <a href="https://github.com/JacksonAreaRobotics/JAR-Template">JAR-Template</a>. It’s free to use, and you don’t need an account.',
    role: 'Designer and Developer',
    team: 'Solo',
    cover: screenshot(
      '/images/projects/roboroute/roboroute-v4-home.png',
      'The RoboRoute home page, with the headline “Plan your VEX auton in 3D” beside a 3D Override field where a robot is driving along a green route.',
      { caption: 'The RoboRoute home page, where the robot drives an example route on this season’s field.' },
    ),
    facts: [
      { value: '8', label: 'field layouts', condition: 'match and skills for four VEX seasons' },
      { value: '5 ms', label: 'simulation step', condition: 'using your robot’s motors, gearing, weight, and tire grip' },
      { value: '3', label: 'libraries it writes code for', condition: 'LemLib, EZ-Template, and JAR-Template' },
    ],
    sections: {
      design: {
        title: 'How it works',
        blocks: [
          {
            type: 'text',
            html: 'RoboRoute uses the same coordinates as LemLib, which are in inches from the center of the field with headings measured clockwise from the +y direction, so the numbers on the screen are the same ones that end up in your code. It has the match and skills layouts for Override, Push Back, High Stakes, and Over Under with all of the starting game pieces in place, and you can also start with an empty field or upload your own picture.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/roboroute/roboroute-v4-planner.png',
              'RoboRoute’s planner with a 3D Override field in the middle, the list of route steps on the left, the route’s time, distance, top speed, and points on the right, and a timeline of the robot’s speed along the bottom.',
              {
                caption: 'Version 4.1 with an example Override route open, which takes 12.6 of the 15 seconds and scores 45 points in the simulation.',
                narrow: {
                  src: '/images/projects/roboroute/roboroute-v4-phone.png',
                  alt: 'RoboRoute on a phone, with the 3D Override field and timeline above the list of route steps.',
                },
              },
            ),
          },
          {
            type: 'text',
            html: 'A route is a list of steps. The robot can drive straight to a point, drive to a pose, follow a Bézier curve, turn, swing, face a point, or wait, and it can run a mechanism like the intake while it’s still moving. When you’re done, you can mirror the route or move it to the other alliance instead of building it again.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/roboroute/roboroute-v4-code.png',
              'RoboRoute with its code panel open, showing tabs for LemLib, EZ-Template, and JAR-Template and the LemLib function for the example route beside the 3D field.',
              {
                caption: 'The code panel with the LemLib version of the example route. It writes the drive commands and the code for each mechanism, and the notes on your steps become comments.',
              },
            ),
          },
          {
            type: 'list',
            items: [
              'You can load the odometry log from a real run, and RoboRoute draws where the robot actually went over the plan so you can see where it drifted, when, and by how much.',
              'If your alliance partner has a route too, you can play both of them at once and it warns you if the two robots would collide.',
              'A share link holds the whole route, so your teammates can open their own copy of it, and there’s a page you can print for your engineering notebook.',
              'You can draw arrows, boxes, and labels on the field to explain a strategy, and type exact numbers for where they go.',
              'After your first visit it opens without internet, which helps at competitions, and it also works on phones and tablets and has a dark mode.',
            ],
          },
        ],
      },
      process: {
        title: 'Simulating the robot',
        blocks: [
          {
            type: 'text',
            html: 'Version 3 could draw a path, but it couldn’t tell you whether your robot would actually follow it. Now you enter your robot’s size, weight, motors, gearing, wheels, and PID gains, and it works out the motion every 5 ms using the torque a V5 motor can really give and how much the tires can grip. The steering comes from LemLib’s own motion algorithms running every 10 ms, so tuning matters on the screen like it does on the field. For example, if you take the D term out of the default turning gains, a 90° turn goes about 20° too far before it settles.',
          },
          {
            type: 'text',
            html: 'It also checks every route for a wall or goal in the way, crossing the autonomous line, an illegal starting position, going over the time limit, and steps that time out or stop in the wrong place. For Override, it counts your points and keeps track of the three tasks for the autonomous win point.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/roboroute/roboroute-v4-checks.png',
              'RoboRoute’s checks panel listing 45 points, a finished autonomous win point, and a red warning that the robot hits the left neutral goal, with that part of the path drawn in red on the 3D field.',
              {
                caption: 'This is the same route with one point moved over by 6 inches. RoboRoute found that the robot would now hit the left neutral goal at 9.0 seconds, and it drew that part of the path in red.',
              },
            ),
          },
        ],
      },
      evidence: {
        title: 'How it got to version 4',
        blocks: [
          {
            type: 'text',
            html: 'The first version, from December 2024, was a small simulator where you typed in commands and watched the robot drive. For version 2.0 in May 2025, I made it so you could click a path onto the field, set the headings, and get LemLib code from it.',
          },
          {
            type: 'text',
            html: 'I redesigned the editor for version 3.0 in May 2026. The code updated next to the field as you placed each waypoint, you could pan and zoom around the field, and there was a sketchpad for drawing out a strategy. It also added the fields for Override.',
          },
          {
            type: 'figures',
            media: [
              screenshot(
                '/images/projects/roboroute/roboroute.png',
                'Version 2 of RoboRoute, with a row of plain buttons above a flat High Stakes skills field and numbered points joined by thin green lines.',
                { caption: 'Version 2.0, with a route for High Stakes skills.' },
              ),
              screenshot(
                '/images/projects/roboroute/roboroute-editor.png',
                'Version 3 of RoboRoute, with seven waypoints on a top-down Override field beside panels with the LemLib code and the list of waypoints.',
                { caption: 'Version 3.0, with the Override match field.' },
              ),
            ],
          },
          {
            type: 'text',
            html: 'In December 2026, two years after the first version, I rebuilt all of it for version 4. That’s when it got the 3D field, the simulation, the route checks, and code for EZ-Template and JAR-Template, along with a <a href="https://roboroute.vercel.app/guide/">guide to planning an autonomous route</a> and pages with the coordinates for each season’s field. Files from version 3 still open in it, and links to the old site take you to the new one.',
          },
        ],
      },
      reflection: {
        title: 'Limits',
        blocks: [
          {
            type: 'list',
            items: [
              'The simulation doesn’t know about things like a worn wheel, a low battery, or another robot pushing yours, so you still have to test every route on a real field.',
              'It drives with LemLib’s algorithms, and EZ-Template and JAR-Template settle a little differently at the end of a move.',
              'It only counts points for Override. Push Back, High Stakes, and Over Under get the time, wall, and collision checks.',
            ],
          },
        ],
      },
    },
    technologies: ['JavaScript', 'Three.js', 'HTML', 'CSS', 'LemLib', 'EZ-Template', 'JAR-Template'],
    links: [
      { label: 'Open RoboRoute', href: 'https://roboroute.vercel.app/', kind: 'demo' },
      { label: 'Source', href: 'https://github.com/samuel-asefa/RoboRoute', kind: 'code' },
    ],
    related: ['push-back-robot'],
  },
  {
    slug: 'sciolytics',
    title: 'Sciolytics',
    line: 'Sciolytics is a Science Olympiad practice platform with more than 26,500 questions and an illustrated guide for each of the 33 events.',
    category: 'software',
    field: 'sky',
    tags: ['Web app', 'Education'],
    depth: 'overview',
    dates: 'Apr 2025 – 2026',
    start: '2025-04',
    status: 'Live',
    summary:
      'Sciolytics is a practice platform for Science Olympiad competitors and coaches, with more than 26,500 questions across all 33 events in Divisions B and C. Every event has an illustrated guide you can highlight and annotate, and there are more than 1,850 flashcards, a study planner that works back from your tournament date, and accuracy breakdowns by event and subtopic. Teams can assign tests to their members, and an importer built on Gemini turns study notes into draft questions. I built it while I was competing in Science Olympiad and captaining our build events.',
    role: 'Designer and Developer',
    team: 'Solo',
    cover: screenshot(
      '/images/projects/sciolytics/sciolytics-home.png',
      'The Sciolytics home page, with clouds behind the headline “Science Olympiad practice your whole team will use” and a sample Dynamic Planet question about plate boundaries beside it.',
      { caption: 'The Sciolytics home page, with a sample question you can answer right there.' },
    ),
    facts: [
      { value: '26,500+', label: 'practice questions', condition: 'with at least 670 for each event' },
      { value: '33', label: 'event guides', condition: 'one for every event in Divisions B and C' },
      { value: '1,850+', label: 'flashcards', condition: 'reviewed with spaced repetition' },
    ],
    sections: {
      design: {
        title: 'Inside the app',
        blocks: [
          {
            type: 'text',
            html: 'I rebuilt Sciolytics in December 2026 for the 2027 season. Each event now has a full guide with drawings, videos, and worked examples, and you can turn any guide into a cheat sheet to bring to your event.',
          },
          {
            type: 'figure',
            media: screenshot(
              '/images/projects/sciolytics/sciolytics-event-guides.png',
              'The Sciolytics event wiki: a grid of colorful illustrated cards for events like Anatomy & Physiology, Botany, Designer Genes, and Astronomy, each showing its division, reading time, and number of flashcards.',
              { caption: 'The event guides, with the reading time and number of flashcards for each one.' },
            ),
          },
          {
            type: 'text',
            html: 'When you practice, you can filter questions by event, subtopic, difficulty, and type, cross out choices, and mark questions to come back to. If you miss one, an AI tutor named Bunsen can explain it to you.',
          },
        ],
      },
    },
    technologies: ['TypeScript', 'React', 'Firebase', 'Gemini API'],
    links: [
      { label: 'Open Sciolytics', href: 'https://sciolytics.vercel.app', kind: 'demo' },
      { label: 'Source', href: 'https://github.com/samuel-asefa/Sciolytics', kind: 'code' },
    ],
  },
  {
    slug: 'circuitspace',
    title: 'CircuitSpace',
    line: 'I made this web app for designing a model rocket’s electronics. You build the circuit in 3D while it checks your wiring for mistakes, and then you can put it inside a rocket and simulate the launch.',
    category: 'software',
    field: 'orange',
    tags: ['Aerospace', 'Web app'],
    depth: 'case-study',
    dates: 'Jun 2025 – present',
    start: '2025-06',
    status: 'Live, version 2.0',
    summary:
      'The electronics in a model rocket have to fit inside a narrow tube, run off one small battery, and stay light enough for the rocket to reach its target altitude. CircuitSpace lets you work all of that out before you build anything. You place real parts on a 3D board, it connects and checks the wiring, and then you can fit the board inside your rocket and simulate the flight. I made it for student teams in the <a href="https://rocketrychallenge.org/">American Rocketry Challenge</a> (ARC), so it also checks your design against the 2027 contest rules. It’s free to use.',
    role: 'Designer and Developer',
    team: 'Solo',
    cover: screenshot(
      '/images/projects/circuitspace/circuitspace-v2-home.png',
      'The CircuitSpace home page, with the headline “Design and test your rocket’s electronics in 3D” beside a model rocket pulled apart to show the eggs, circuit, and parachute inside.',
      { caption: 'The CircuitSpace home page, with a rocket opened up to show the eggs, electronics, and parachute inside.' },
    ),
    facts: [
      { value: '73', label: 'parts in the library', condition: 'all drawn in 3D at their real size' },
      { value: '43', label: 'automatic checks', condition: 'for the circuit, the rocket, and the 2027 ARC rules' },
      { value: '43', label: 'motors you can fly', condition: 'all approved for ARC 2027' },
    ],
    sections: {
      design: {
        title: 'How it works',
        blocks: [
          {
            type: 'text',
            html: 'You start with an empty board or one of eight templates, like a flight recorder, a GPS tracker, or an airbrake. When you add a part, CircuitSpace connects its power, ground, and data wires for you, and you can move or redraw any of them. Then you can turn on the power to see what runs, how much current each part uses, and how long the battery will last.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/circuitspace/circuitspace-v2-build.png',
              'CircuitSpace with a wired flight recorder on a wooden board in the middle and two eggs behind it, the parts library on the left, and the battery life and current for each part on the right.',
              { caption: 'Version 2.0 with the flight recorder template open and its power turned on. It weighs 36.1 g, and the battery would last about 5.8 hours.' },
            ),
          },
          {
            type: 'text',
            html: 'It also draws a standard schematic while you build. The schematic and the 3D view are the same design, so you can edit either one and the other one updates.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/circuitspace/circuitspace-v2-schematic.png',
              'The schematic view in CircuitSpace, with a battery, switch, and regulator wired to a microcontroller, a barometer, a motion sensor, and a microSD logger, and a list of 36 passed checks on the right.',
              { caption: 'The schematic for the same flight recorder, which passes all 36 of the checks that apply to it.' },
            ),
          },
          {
            type: 'text',
            html: 'The checks look for things like missing connections, short circuits, two parts with the same I²C address, overloaded regulators, and a battery that won’t last long enough. Each one explains what’s wrong in plain language and shows you the part, and it can often fix the problem with one click.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/circuitspace/circuitspace-v2-checks.png',
              'The flight recorder in CircuitSpace with five problems listed in red on the right, and the two eggs behind the board looking worried.',
              { caption: 'The same circuit without the wire that comes out of the regulator. CircuitSpace found that the microcontroller, both sensors, and the microSD logger had all lost power, and even the eggs look worried.' },
            ),
          },
        ],
      },
      process: {
        title: 'From the board to the launch',
        blocks: [
          {
            type: 'text',
            html: 'In ARC, your rocket has to carry eggs and bring them back without a crack, and your score depends on how close you get to a target altitude and flight time. That’s why the eggs are in there. Once the circuit works, you can set the size of the tubes, nose cone, and fins around it and watch the mass, center of gravity, center of pressure, and stability change.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/circuitspace/circuitspace-v2-rocket.png',
              'A see-through rocket in CircuitSpace with two eggs, the electronics, and a parachute inside, next to its mass and stability.',
              { caption: 'The flight recorder inside a rocket, which comes to 616 g at liftoff and is 34 g under the limit.' },
            ),
          },
          {
            type: 'text',
            html: 'The flight simulator uses the motor, drag, wind, temperature, and field elevation you choose. It can also find the ballast, ejection delay, and parachute size that get you closest to your target, and it can fly all 43 motors in your rocket to rank them.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/circuitspace/circuitspace-v2-flight.png',
              'A simulated rocket coming down under an orange and white parachute over a green field, with its predicted score, altitude, and flight time on the right.',
              { caption: 'A simulated flight that reaches 800 ft and lands after 38.3 seconds, which would be a perfect score.' },
            ),
          },
          {
            type: 'list',
            items: [
              'Your team can share designs, leave notes on parts, and edit the same design at the same time.',
              'You can send someone a link to a design, and they can open it, turn it on, and fly it without an account.',
              'You can export a PDF to bring to the workshop, with the schematic, a list of wires to cut, the parts, and a launch checklist.',
              'There are three guided tutorials for people who’ve never built a circuit, and the first one starts with just a battery, a switch, and an LED.',
            ],
          },
        ],
      },
      evidence: {
        title: 'How it got to version 2',
        blocks: [
          {
            type: 'text',
            html: 'The first CircuitSpace, from June 2025, was a single web page with six parts. You dragged them onto a canvas and connected the pins, and it added up the mass and told you which pins you’d missed.',
          },
          {
            type: 'text',
            html: 'In August 2026 I rebuilt it in TypeScript and React as a full schematic editor. That version grew to 57 parts and 30 electrical checks, and it kept track of power, battery life, and mass while you worked.',
          },
          {
            type: 'figures',
            media: [
              screenshot(
                '/images/projects/circuitspace/circuitspace-2025.png',
                'The 2025 version of CircuitSpace, with a battery, a switch, an altimeter, and a servo connected by straight wires on a dark canvas.',
                { caption: 'The 2025 version, with four of its six parts wired together.' },
              ),
              screenshot(
                '/images/projects/circuitspace/circuitspace-workspace.png',
                'Version 1 of CircuitSpace, with the parts library on the left, an empty schematic grid in the center, and the project summary on the right.',
                { caption: 'Version 1, with a new project open.' },
              ),
            ],
          },
          {
            type: 'text',
            html: 'A schematic can’t tell you if the parts will fit in the rocket or how their weight will change the flight, so in December 2026 I rebuilt it again in 3D. Version 2.0 added the rocket, the flight simulator, the ARC rules, accounts, and teams.',
          },
        ],
      },
      reflection: {
        title: 'Limits',
        blocks: [
          {
            type: 'list',
            items: [
              'The circuit math is for when everything is running steadily, so it doesn’t include electrical noise or what happens in the moment you switch it on.',
              'Some of the numbers are estimates, like the mass of an empty motor casing, and each part says whether its numbers came from the manufacturer. You should still weigh your own parts.',
              'The flight simulation is two-dimensional, and it helps you plan a launch but doesn’t replace test flights.',
              'I left out igniters and ejection charges on purpose to keep it safe for students, so the altimeters in it only record the flight.',
            ],
          },
        ],
      },
    },
    technologies: ['TypeScript', 'React', 'Three.js', 'Firebase', 'Zustand'],
    links: [{ label: 'Open CircuitSpace', href: 'https://circuitspace.vercel.app', kind: 'demo' }],
    related: ['rocketry-airbrakes', 'ndvi-payload'],
  },
  {
    slug: 'amharicquest',
    title: 'AmharicQuest',
    line: 'I made this app for learning to read and speak Amharic. It starts with the letters and builds up to sentences and whole conversations.',
    category: 'software',
    field: 'green',
    tags: ['Web app', 'Language'],
    depth: 'case-study',
    dates: 'Jan 2025 – present',
    start: '2025-01',
    status: 'Live, version 2.1',
    summary:
      'AmharicQuest is a free app that teaches Amharic from the very first letter. Its alphabet, the Fidel, has 34 letter families with seven vowel forms each, which comes to 238 letters, and you can learn them in short sets and write every one by hand. Then there are 25 lessons with 299 words and 100 sentences, 10 conversations you play a part in, and 14 guides to things like grammar, manners, coffee, and the Ethiopian clock.',
    role: 'Designer and Developer',
    team: 'Solo',
    cover: screenshot(
      '/images/projects/amharicquest/amharicquest-landing.webp',
      'The AmharicQuest home page, with the headline “Learn to read and speak Amharic” over green highlands and a red sun. A card beside it shows the letter ቡ, bu, with its vowel mark in red and the seven forms of the letter underneath.',
      {
        caption: 'The AmharicQuest home page. The red part of the letter is its vowel.',
        narrow: {
          src: '/images/projects/amharicquest/amharicquest-phone-landing.webp',
          alt: 'The AmharicQuest home page on a phone, with the headline “Learn to read and speak Amharic,” Start learning and Read the guide buttons, and the letter ቡ with its vowel mark in red.',
          focus: '50% 0%',
        },
      },
    ),
    facts: [
      { value: '299', label: 'words across 25 lessons', condition: 'with 100 sentences to build' },
      { value: '238', label: 'letters you can write by hand', condition: 'in 34 families with seven forms each' },
      { value: '10', label: 'conversations to play through', condition: 'from meeting someone to seeing a doctor' },
    ],
    technologies: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'Firebase', 'Python'],
    links: [
      { label: 'Open AmharicQuest', href: 'https://amharicquest.vercel.app/', kind: 'demo' },
      { label: 'Source', href: 'https://github.com/amharicquest/AmharicQuest', kind: 'code' },
    ],
    sections: {
      design: {
        title: 'A tour of the app',
        blocks: [
          {
            type: 'text',
            html: 'Every Amharic letter is a consonant with a vowel built in, so once you know a letter’s basic shape, you can learn the small change that each of the seven vowels makes to it. AmharicQuest shows that change in color. You can open any letter to see its seven forms and some words that use it, and then practice writing it yourself.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
                '/images/projects/amharicquest/amharicquest-letter-b.webp',
                'The letter b in AmharicQuest. The form ቡ, bu, is large on a green card with its vowel mark in yellow, above its seven forms and the words for coffee, train, and Wednesday. On the right, the same letter is partly written by hand on a pad that says 60% filled in.',
                { caption: 'Writing the letter ቡ, which is the first letter in the word for coffee. The app checks how much of the shape you’ve filled in and how much went outside of it.' },
              ),
          },
          {
            type: 'text',
            html: 'There are seven short sets of letters, and I put them in an order that lets you read real words as early as possible. After the first four families you can already read ሰላም, which means hello. You don’t have to finish the alphabet before you start the lessons either, because every word is also written in English letters.',
          },
          {
            type: 'figures',
            media: [
              screenshot(
                '/images/projects/amharicquest/amharicquest-letter-sets.webp',
                'The Letters page, with two of seven sets finished. Cards below show the letters in each set, starting with Enough for hello and Mother and father.',
                { caption: 'The letter sets, which each tell you how many words you’ll be able to read.', narrow: { src: '/images/projects/amharicquest/amharicquest-phone-letters.webp', alt: 'The Letters page on a phone, with two of seven sets finished and the first set, Enough for hello, marked done.', focus: 'top' }, ratio: '16 / 10', focus: 'top' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-today.webp',
                'The home screen for someone partway through the course. It greets them in Amharic with the Ethiopian date, and shows lesson 6, Food and coffee, next to a daily goal and eight days in a row.',
                { caption: 'Once you’ve started, the home screen shows your next lesson, your daily goal, and the date in Ethiopia.', narrow: { src: '/images/projects/amharicquest/amharicquest-phone-today.webp', alt: 'The home screen on a phone, with a good evening greeting in Amharic and lesson 6, Food and coffee, ready to start.', focus: 'top' }, ratio: '16 / 10', focus: 'top' },
              ),
            ],
          },
          {
            type: 'text',
            html: 'The 25 lessons are grouped into six units, from greeting people to saying what hurts. Each one gives you a tip about how the language works and about a dozen new words, and then it asks you about them in a few different ways until you’re building whole sentences. If you miss something, it shows you the word letter by letter, and you get that question once more before the lesson ends.',
          },
          {
            type: 'figures',
            media: [
              screenshot(
                '/images/projects/amharicquest/amharicquest-lessons.webp',
                'The Lessons page, with 5 of 25 lessons finished. The first unit, First words, lists Say hello, Ask anything, People, and Family, which are all checked off.',
                { caption: 'The lessons, which you can take in order or skip around in.', ratio: '16 / 10', focus: 'top' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-word-card.webp',
                'The back of a word card in the food and coffee lesson. It says Coffee, with the letters ቡ, bu, and ና, na, underneath.',
                { caption: 'The back of a word card, with the sound of each letter.' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-mistake.webp',
                'A question asking what እንጀራ, injera, means. Tea is marked wrong in red and Injera is marked right in green, and a panel below spells the word letter by letter and says it’s the soft, sour flatbread that is plate, spoon and meal.',
                { caption: 'After a wrong answer, you see the word broken down and a note about it.' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-sentence.webp',
                'A question that says Build the sentence, I want coffee. The Amharic word for coffee is in place, and three other word tiles are left to choose from.',
                { caption: 'Building “I want coffee” out of Amharic words.' },
              ),
            ],
          },
          {
            type: 'text',
            html: 'In the conversations, someone says a line and you pick what to say back, like when you’re ordering coffee, stopping a taxi, or getting a seller to bring their price down. Amharic changes depending on whether you’re speaking to a man or a woman, so you can switch which one you are, and the words that change are underlined in red.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
                '/images/projects/amharicquest/amharicquest-conversation.webp',
                'A conversation at the market. The seller asks what you want, you ask for tomatoes, and she asks how many kilos. Below it says Say “Two kilos. What’s the price?” with three Amharic replies to pick from.',
                { caption: 'Buying tomatoes at the market.', narrow: { src: '/images/projects/amharicquest/amharicquest-phone-conversation.webp', alt: 'The market conversation on a phone. The seller asks how many kilos, and there are three Amharic replies to pick from.' } },
              ),
          },
          {
            type: 'text',
            html: 'The guides are for everything a lesson can’t fit. In Ethiopia the day starts counting at sunrise, so noon is six o’clock, and the year has twelve months of 30 days plus a short thirteenth one at the end. You can turn the clock, look up your birthday on the Ethiopian calendar, or type in any number to see how it’s said and how it’s written in the old Ge’ez numerals.',
          },
          {
            type: 'figures',
            media: [
              screenshot(
                '/images/projects/amharicquest/amharicquest-clock.webp',
                'The guide to telling time. A yellow clock with Ethiopian hours around a smaller regular clock is set to 12:00 p.m., and it says that in Ethiopia it is 6 o’clock.',
                { caption: 'The clock, set to noon.' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-calendar.webp',
                'The guide to the calendar. It shows today as ታኅሣሥ 23, 2019, with thirteen small tiles for the months and a place to type in a birthday.',
                { caption: 'January 1, 2027 is in the year 2019 on the Ethiopian calendar.' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-popped-sounds.webp',
                'The guide to the popped sounds, with a table of five plain consonants, the popped version of each one, and a word that uses it.',
                { caption: 'Five sounds that English doesn’t have, next to the ones they’re closest to.' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-numbers.webp',
                'The guide to numbers, with 125 split into its three Amharic words, meto, haya, and amist, and written in Ge’ez numerals below.',
                { caption: 'The number 125 in words and in Ge’ez numerals.' },
              ),
            ],
          },
          {
            type: 'text',
            html: 'To help you remember words, the app brings them back after one day, then three, then a week, and a word you get wrong comes back the next day. You can also practice by reading, spelling, matching letters to their sounds, or racing the clock for a minute, and there’s a list of all 299 words that you can search in English, in Amharic, or by how they sound.',
          },
          {
            type: 'figures',
            media: [
              screenshot(
                '/images/projects/amharicquest/amharicquest-practice.webp',
                'The Practice page, with a yellow card that says 12 words to review and a Review now button.',
                { caption: 'The practice page, with the words that are due for review today.', ratio: '16 / 10', focus: 'top' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-games.webp',
                'The five practice games on colored cards: Read it, Say it, Spell it, Letters, and Speed round, each with a small example.',
                { caption: 'The practice games.' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-word-list.webp',
                'The word list, with a search box, buttons for topics like greetings, food, and animals, and cards for each word.',
                { caption: 'The word list, sorted by topic.', ratio: '16 / 10', focus: 'top' },
              ),
              screenshot(
                '/images/projects/amharicquest/amharicquest-progress.webp',
                'The progress page for a learner at level 5, with eight days in a row, 61 of 299 words, 5 of 25 lessons, 12 letters written, and a bar chart of the last two weeks.',
                { caption: 'The progress page.', ratio: '16 / 10', focus: 'top' },
              ),
            ],
          },
        ],
      },
      process: {
        title: 'How I built it',
        blocks: [
          {
            type: 'text',
            html: 'My previous version had 12 lessons and 67 words, and it was mostly flashcards and quizzes. For version 2, I rebuilt the course and the design around getting to real sentences and conversations, and I used green, yellow, and red for the whole app. The logo is a compass shaped like a Q.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
                '/images/projects/amharicquest/amharicquest-landing-dark.webp',
                'The AmharicQuest home page in dark mode, with dark red highlands under an orange sun and the letter ቡ in white with its vowel mark in red.',
                { caption: 'The home page in dark mode.' },
              ),
          },
          {
            type: 'text',
            html: 'The red vowel marks took the most figuring out, because the letters in a font don’t come in separate pieces. I wrote a Python script that lays each form over the plain version of its letter to find what was added. Some letters change shape in other ways, like growing a longer leg or getting a ring, so for those a separate list tells the script where to look. It stops if any letter is left without a mark.',
          },
          {
            type: 'text',
            html: 'Since a mistake in a language app would teach people the wrong thing, I also wrote a check that goes through the whole course before I publish it. It makes sure every letter is one the alphabet chart explains, that no word is missing a translation or left out of the lessons, and that the calendar is right for every day from 1990 through 2059.',
          },
        ],
      },
    },
  },
  {
    slug: 'mathify',
    title: 'Mathify',
    line: 'This is a practice site for the New Jersey Math League, where you answer timed questions and get an explanation for each one.',
    category: 'software',
    field: 'red',
    tags: ['Web app', 'Education'],
    depth: 'entry',
    dates: 'Mar 2025 – 2026',
    start: '2025-03',
    team: 'Solo',
    cover: screenshot('/images/projects/mathify/mathify-question.png', 'Mathify’s practice screen: a timer at 04:56, a hard geometry question about the volume of a cylinder, five answer choices with 54π picked, and a button that opens a scratchpad.'),
    technologies: ['JavaScript', 'Firebase'],
    links: [
      { label: 'Open Mathify', href: 'https://math-ify.vercel.app/', kind: 'demo' },
      { label: 'Source', href: 'https://github.com/samuel-asefa/Mathify', kind: 'code' },
    ],
  },
  {
    slug: 'studently',
    title: 'Studently',
    line: 'Studently turns your deadlines into a daily plan, with a focus timer and cloud sync.',
    category: 'software',
    field: 'mist',
    tags: ['Web app', 'Productivity'],
    depth: 'overview',
    dates: 'Dec 2024 – 2026',
    start: '2024-12',
    status: 'Live',
    summary:
      'Studently is a study planner for students. You add what’s due and about how many hours it will take, and it splits the work into daily study blocks that fit a study budget you set, with the most urgent work first. A focus timer logs each session back to its deadline, so the plan updates as you go. You can sign in with email or Google to sync through Firebase, or use it as a guest.',
    role: 'Designer and Developer',
    team: 'Solo',
    cover: screenshot(
      '/images/projects/studently/studently-home.png',
      'The Studently landing page in dark mode. The headline reads “Turn every deadline into a daily study plan.” Beside it, a preview of the app shows “Chem midterm next fri 8h !!!” typed into quick add and read as an 8-hour critical exam due Friday, Jan 8, above today’s plan with three study blocks and a focus timer at 18:42.',
      { caption: 'The landing page, with a preview of a deadline typed in plain English, the plan it lands in, and a focus session in progress.' },
    ),
    facts: [
      { value: '14', label: 'plan templates', condition: 'with 81 built-in milestones' },
      { value: '16', label: 'study techniques', condition: 'each paired with a timer preset' },
      { value: '30', label: 'achievements', condition: 'in bronze, silver, and gold tiers' },
    ],
    technologies: ['Svelte', 'SvelteKit', 'JavaScript', 'Firebase'],
    links: [
      { label: 'Open Studently', href: 'https://studentlyy.vercel.app/', kind: 'demo' },
      { label: 'Source', href: 'https://github.com/samuel-asefa/Studently', kind: 'code' },
    ],
    sections: {
      design: {
        title: 'How it works',
        blocks: [
          {
            type: 'text',
            html: 'The Today view is where you start. It shows how much you’ve focused against what you planned, your open tasks, your streak, and the next deadline, with today’s study blocks underneath. Each block has a Start button that opens the focus timer for that deadline.',
          },
          {
            type: 'figure',
            media: screenshot(
              '/images/projects/studently/studently-today-view.png',
              'The Today view in light mode for Monday, December 28. Cards show 50 minutes of focus out of 3h 50m planned, 4 of 10 tasks done, a 7-day streak, and the next deadline, Calc II problem set 7, in 1 day 3 hours. Below them, today’s plan lists three study blocks with Start buttons, beside a task list and a chart of focus time this week.',
              { caption: 'The Today view with a sample semester loaded, showing today’s study blocks, open tasks, and focus time this week.' },
            ),
          },
          {
            type: 'text',
            html: 'The planner works in 15-minute blocks. It spreads each deadline’s remaining hours over the days left, most urgent first, without going over your daily budget. Work that doesn’t fit moves into free time on earlier days, and if a deadline still won’t fit, Studently warns you and offers a fix. Focus time you’ve already put in today comes out of today’s budget.',
          },
          {
            type: 'text',
            html: 'You can add a deadline in plain English. Typing <code>Chem midterm next fri 8h !!!</code> creates an exam due next Friday that needs 8 hours, at critical priority. Bigger projects can start from one of 14 templates, like a research paper, a lab report, AP or SAT prep, or college applications. You set the final due date and how heavy the workload is, and every step gets its own date in the plan.',
          },
          {
            type: 'text',
            html: 'The focus timer has six presets, from a standard Pomodoro to a 52/17 split, and keeps running if you switch views or reload the page. A library of 16 study techniques, such as active recall and spaced repetition, explains how to use each one and pairs it with a timer preset. The Insights view tracks your on-time rate, how close your time estimates were, and the hour you focus best, along with a 26-week activity heatmap. Each of the 30 achievements shows how close you are to earning it.',
          },
        ],
      },
      process: {
        title: 'How it grew',
        blocks: [
          {
            type: 'steps',
            steps: [
              {
                label: 'A task list',
                date: 'Dec 2024',
                html: 'The first version was a to-do list with color-coded categories, written in plain HTML, CSS, and JavaScript.',
              },
              {
                label: 'Rewritten in Svelte',
                date: 'Jun 2025',
                html: 'I rewrote the whole app in Svelte instead of plain JavaScript.',
              },
              {
                label: 'Accounts and sync',
                date: 'Dec 2025 – Jan 2026',
                html: 'I added Firebase accounts so your tasks follow you between devices, along with a first tool for planning around deadlines.',
              },
              {
                label: 'A full study planner',
                date: 'Nov 2026',
                html: 'I redesigned the app around the planner, the focus timer, and a command palette, then added templates, Insights, and achievements.',
              },
              {
                label: 'A new look',
                date: 'Dec 2026',
                html: 'I went back over the whole design and changed the type, colors, and layout so every view matches.',
              },
            ],
          },
        ],
      },
    },
  },

  // ───────────────────────────── Research ─────────────────────────────
  {
    slug: 'adaptive-sensor-fusion',
    title: 'Adaptive Sensor Fusion for Autonomous Robots',
    line: 'I trained a small neural network to decide how much a robot should trust each of its sensors. In the hardest simulated test, its position was off by 4.6 cm on average, compared with 10.6 cm for a standard Kalman filter.',
    category: 'research',
    field: 'sky',
    tags: ['Robotics', 'Machine learning', 'Simulation'],
    depth: 'case-study',
    dates: 'May 2026 – present',
    start: '2026-05',
    status: 'Preprint and live 3D demo',
    summary:
      'Low-cost robots figure out where they are using sensors that fail in pretty ordinary ways, like a wheel slipping or a camera losing its view. I paired an Extended Kalman Filter (EKF) with a small neural network that decides how much to trust each sensor at every step, and I built a <a href="https://samuel-asefa.github.io/Adaptive-Sensor-Fusion-Using-Machine-Learning-for-Robust-Localization-in-Low-Cost-Autonomous-Robots/">3D version that runs in your browser</a>, where you can break the sensors yourself and see how lost the robot gets. This version continues the original project from my résumé and college applications, and the <a href="#context">next section</a> explains what changed.',
    role: 'First Author (I wrote the simulation, training, and figure code)',
    team: 'With Rohan Kunala',
    mentor: MENTORS.arav,
    commitment: '2–4 hours a week',
    collaborators: ['Rohan Kunala', 'Arav Pyati'],
    cover: render(
      '/images/projects/adaptive-sensor-fusion/sensor-fusion-robot.png',
      'A small two-wheeled robot on a green gridded floor in the project’s 3D lab. An orange line follows the robot’s real path closely, a blue line drifts to one side and ends at a see-through blue robot, and a gray line leads to a see-through gray robot more than a meter away.',
      {
        focus: '0% 50%',
        caption:
          'The robot in the 3D lab after 20 seconds of slipping wheels and a drifting gyro. The blue robot is where a standard Kalman filter thinks it is, the gray one goes by the wheels and gyro alone, and the orange line is the new network, which is off by less than 1 cm here.',
      },
    ),
    facts: [
      { value: '57%', label: 'lower error than a standard Kalman filter', condition: 'in the hardest simulated test (10.6 → 4.6 cm)' },
      { value: '3,500', label: 'simulated test runs', condition: '500 in each of seven tests, all kept out of training' },
      { value: '4', label: 'sensors it weighs', condition: 'the wheel encoders, gyro, sonar, and camera' },
    ],
    publications: [
      {
        title: 'Adaptive Sensor Fusion Using Machine Learning for Robust Localization in Low-Cost Autonomous Robots',
        status: 'preprint',
        statusNote: 'Working paper, version 1, which covers the original version of the project.',
        venue: 'Cambridge Open Engage',
        date: '31 Aug 2026',
        authors: ['Samuel Asefa', 'Rohan Kunala', 'Arav Pyati'],
        href: 'https://doi.org/10.33774/coe-2026-n3z2n',
        doi: '10.33774/coe-2026-n3z2n',
      },
    ],
    sections: {
      context: {
        title: 'How this continues the original project',
        blocks: [
          {
            type: 'text',
            html: 'If you came here from my résumé or from the Additional Information section of my college application, the project described there is the original version of this one. I started it in May 2026 with Rohan Kunala and our mentor, Arav Pyati. I built a network that scored the encoder, IMU, ultrasonic, and camera readings inside an EKF, and compared it with dead reckoning, a fixed EKF, and an adaptive EKF. It reported 66.2% lower error than the fixed EKF under severe noise, and the preprint above is about that version.',
          },
          {
            type: 'text',
            html: 'In October I went back through all of the code and found mistakes in how the filters used the wheel, gyro, and sonar readings. They had made every filter look much worse than it really was, so the 66.2% and the other numbers from that version don’t hold up anymore. Once I fixed them and ran everything again, the fixed EKF was off by 10.3 cm in the severe test instead of 743.6 cm, and my original network did worse than it at 15.5 cm.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: figure(
              '/images/projects/adaptive-sensor-fusion/sensor-fusion-corrected-original.png',
              'Bar chart titled Average Localization Error by Scenario, in centimeters. Under normal, moderate, and severe conditions, dead reckoning is off by 14.6, 28.7, and 46.9, the standard EKF by 1.7, 3.9, and 10.3, the adaptive EKF by 1.8, 5.3, and 13.4, and the original network by 1.8, 5.1, and 15.5.',
              {
                caption: 'The original comparison after I fixed the code. “ML Adaptive Fusion” is my original network, and the standard EKF did better than it in all three tests.',
              },
            ),
          },
          {
            type: 'text',
            html: 'The current version picks up from there. It has the same four sensors and the same idea of letting a network decide how much to trust each one, but I changed how the network learns, and now it does beat the EKF. I also wrote up <a href="https://github.com/samuel-asefa/Adaptive-Sensor-Fusion-Using-Machine-Learning-for-Robust-Localization-in-Low-Cost-Autonomous-Robots/blob/main/RESEARCH_CORRECTIONS.md">every mistake and how I fixed it</a>.',
          },
        ],
      },
      design: {
        title: 'How it works',
        blocks: [
          {
            type: 'text',
            html: 'The robot has wheel encoders, a gyro, a sonar sensor, and a camera, and all of them are a little wrong. The EKF mixes their readings into one position 20 times a second, but it has to know how much to trust each sensor, and a standard one uses fixed settings. When a wheel starts slipping or the lights go out, it keeps trusting that sensor as much as it did before.',
          },
          {
            type: 'text',
            html: 'The network reads 12 numbers from the sensors and the filter at every step and changes those settings as the robot drives. My original network learned by scoring each reading on its own. The new one has the same layer sizes, but I trained it on whole drives by sending the position error back through all 250 steps of the filter in PyTorch, so it learns from what its choices do later on.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/adaptive-sensor-fusion/sensor-fusion-lab.png',
              'The 3D lab, with switches for slipping wheels, gyro drift, bad echoes, and lights on the left, the robot driving a loop in a walled room in the middle, and each method’s error on the right.',
              {
                caption: 'The <a href="https://samuel-asefa.github.io/Adaptive-Sensor-Fusion-Using-Machine-Learning-for-Robust-Localization-in-Low-Cost-Autonomous-Robots/lab/">3D lab</a>, where you can break each sensor and watch how far off every method gets. In this run the wheels are slipping and the gyro is drifting, and the standard Kalman filter is off by 16 cm while the new network is off by 0.6 cm.',
              },
            ),
          },
        ],
      },
      evidence: {
        title: 'Results in simulation',
        blocks: [
          {
            type: 'text',
            html: 'I tested every method on the same sensor readings in seven situations, with 500 runs each that I didn’t use for training or tuning. In the hardest one, the wheels slip, the gyro drifts, and then the camera goes blind. The new network was off by 4.6 cm on average there, compared with 10.6 cm for the standard Kalman filter and 16.1 cm for my original network, and it had the lowest error in six of the seven tests.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/adaptive-sensor-fusion/sensor-fusion-results.png',
              'Bar chart of average error in the hardest test. Wheels and gyro 48.1 cm, Kalman filter 10.6, self-adjusting filter 13.7, old network 16.1, filter with camera rule 12.0, tuned Kalman filter 5.9, and new network 4.6.',
              {
                caption: 'Average error for each method in the hardest test. The new network was closer than the standard Kalman filter in 98% of the runs.',
              },
            ),
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot(
              '/images/projects/adaptive-sensor-fusion/sensor-fusion-500-runs.png',
              'Four robots on a dark floor, each surrounded by 500 colored dots. The gray dots for wheels and gyro are spread out the most, the blue and yellow ones are in long streaks, and the orange ones for the new network are packed tightly around the robot.',
              {
                caption: 'The hardest test run 500 times. Each dot is where one run thought the robot was, and the orange ones belong to the new network.',
              },
            ),
          },
          {
            type: 'text',
            html: 'Most of the difference comes from the gyro. Each gyro reading is only slightly wrong, so my original network kept using it, but over a whole drive those small errors turn the robot the wrong way. The new network learned to mostly ignore it. It also worked out how much worse the camera gets when it can see fewer markers, and I never gave it the formula for that.',
          },
          {
            type: 'figure',
            media: figure(
              '/images/projects/adaptive-sensor-fusion/sensor-fusion-camera.png',
              'Line chart of camera error against how many points the camera can see. The new network’s line stays close to the dotted line for the real formula, while the old network’s line is too low when few points are visible.',
              {
                caption: 'How much camera error each network expects, next to the simulator’s real formula. The new network stays within about a centimeter of it.',
              },
            ),
          },
          {
            type: 'text',
            html: 'I also let each method steer the robot around a loop for two minutes while the gyro drifted, so a bad guess would take it off course. The robot hit a wall in 183 of 200 drives with the standard Kalman filter and in 14 with the new network.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: figure(
              '/images/projects/adaptive-sensor-fusion/sensor-fusion-steering.png',
              'Six grids of 200 squares, with a filled square for each drive that hit a wall. Wheels and gyro 198, Kalman filter 183, self-adjusting filter 199, old network 197, tuned Kalman filter 102, and new network 14.',
              {
                caption: 'Each square is one drive with a drifting gyro, and the filled ones hit a wall.',
              },
            ),
          },
        ],
      },
      reflection: {
        title: 'Limits',
        blocks: [
          {
            type: 'list',
            items: [
              'All of these results come from simulation, and I haven’t run this on a physical robot yet.',
              'A good part of the improvement comes from better settings. Tuning four fixed numbers the same way, without a network, already gets the Kalman filter down to 5.9 cm in the hardest test.',
              'When the camera is the only thing that fails, no method clearly wins.',
              'None of the filters I compared estimate the gyro’s drift, which is the usual fix and would be harder to beat.',
              'The network only knows this robot’s sensors, so I’d have to train it again for a robot with a better gyro.',
            ],
          },
        ],
      },
    },
    technologies: ['Python', 'PyTorch', 'NumPy', 'Extended Kalman filter', 'JavaScript', 'Three.js'],
    links: [
      { label: 'Interactive 3D version', href: 'https://samuel-asefa.github.io/Adaptive-Sensor-Fusion-Using-Machine-Learning-for-Robust-Localization-in-Low-Cost-Autonomous-Robots/', kind: 'demo' },
      { label: 'Preprint on the original version', href: 'https://doi.org/10.33774/coe-2026-n3z2n', kind: 'paper', note: 'working paper' },
      { label: 'Simulation and training code', href: 'https://github.com/samuel-asefa/Adaptive-Sensor-Fusion-Using-Machine-Learning-for-Robust-Localization-in-Low-Cost-Autonomous-Robots', kind: 'code' },
    ],
    related: ['push-back-robot', 'hybrid-flow-reconstruction'],
  },
  {
    slug: 'cookstove-thermoelectric-regeneration',
    title: 'Cookstove Filter That Runs on Stove Heat',
    line: 'I designed a filter that catches formaldehyde from wood smoke and uses the stove’s own heat to run its fan and bake itself clean. In my main simulation, it cuts the formaldehyde a stove adds to a kitchen by about a third.',
    category: 'research',
    field: 'ink',
    cutout: {
      src: '/images/cutouts/cutout-cookstove-filter.webp',
      alt: '3D model of the filter next to a wood stove. Smoke with pink dots for formaldehyde rises from a pot into a yellow hood, and a steel duct carries it down to a yellow drum filled with pellets that sits against the stove.',
      scale: 0.96,
      floats: true,
    },
    tags: ['Energy', 'Chemical engineering', 'Simulation'],
    depth: 'case-study',
    dates: 'Oct 2024 – present',
    start: '2024-10',
    status: 'MIT URTC talk and live 3D demo',
    summary:
      'Wood smoke carries formaldehyde, and silica pellets coated with amines can catch it, but the pellets fill up and need heat before they’ll let it go. Rishabh Jitender and I first studied whether thermoelectric modules on the stove could make enough electricity to supply that heat, which I presented at MIT URTC. They couldn’t, so I redesigned the filter to let the stove bake the pellets directly and have the thermoelectrics only run a fan. You can <a href="https://samuel-asefa.github.io/Thermoelectric-Assisted-Regeneration-of-Aminosilica-Sorbents-for-Cookstove-Aldehyde-Capture/">take it apart in 3D</a> in your browser, and the <a href="#context">next section</a> explains how it continues the original project.',
    role: 'Lead Author (MIT URTC talk); Sole Author (2025 preprint)',
    mentor: MENTORS.rishabh,
    commitment: '2–4 hours a week, 20 weeks a year',
    collaborators: ['Rishabh Jitender'],
    cover: render(
      '/images/projects/cookstove-thermoelectric-regeneration/cookstove-filter-kitchen.png',
      'A 3D kitchen with teal walls. A yellow hood hangs over a pot on a lit wood stove and catches most of the smoke, which has pink dots in it, and a steel duct leads from the hood down to a yellow drum beside the stove.',
      {
        caption:
          'The filter in a small kitchen, from the project’s 3D site. The pink dots are formaldehyde, which you can’t see in real smoke.',
      },
    ),
    facts: [
      { value: '35%', label: 'less formaldehyde added to the kitchen', condition: 'in the main simulation, with a median of 15% when the inputs are random' },
      { value: '157 °C', label: 'hottest the stove bakes the pellets', condition: 'and formaldehyde lets go at around 130 °C' },
      { value: '4.5 W', label: 'from four thermoelectric modules', condition: 'which is enough to run the fan' },
    ],
    recognition: [
      { title: 'MIT URTC lightning talk', scope: 'team', detail: 'MIT Undergraduate Research Technology Conference', date: 'Oct 2026' },
    ],
    publications: [
      {
        title: 'Thermoelectric-Assisted Regeneration of Aminosilica Sorbents for Cookstove Aldehyde Capture',
        status: 'conference-talk',
        statusNote: 'Presented as a lightning talk, with the slides published on Zenodo. It covers the original version of the project.',
        venue: 'MIT Undergraduate Research Technology Conference (URTC)',
        date: '2026',
        authors: ['Samuel Asefa', 'Rishabh Jitender'],
        href: 'https://doi.org/10.5281/zenodo.23328194',
        doi: '10.5281/zenodo.23328194',
      },
      {
        title: 'Thermoelectric Powered Regeneration of Incomplete Combustion Cooking Pollutant Capturing Amines',
        status: 'preprint',
        statusNote: 'Working paper, version 1, based on my first model from 2025.',
        venue: 'Cambridge Open Engage',
        date: '1 Dec 2025',
        authors: ['Samuel Asefa'],
        href: 'https://doi.org/10.33774/coe-2025-mj9mb',
        doi: '10.33774/coe-2025-mj9mb',
      },
    ],
    sections: {
      context: {
        title: 'How this continues the original project',
        blocks: [
          {
            type: 'text',
            html: 'If you came here from my résumé or from my MIT talk, the study described there is the original version of this one. We wanted to know if thermoelectric modules running off a stove’s waste heat could power a small heater that cleans the filter, without any outside electricity. Across 1,500 simulated cases, the filter captured close to 100% of the formaldehyde and acetaldehyde, a single module made between 0.002 and 0.152 W, and we concluded that the energy for cleaning the filter was the main limit.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: figure('/images/projects/cookstove-thermoelectric-regeneration/teg-system-concept-urtc.jpg', 'Four-panel schematic. (a) Stack: cookstove exhaust, TEG module (Bi2Te3), resistive heater, amine-functionalized porous sorbent bed with gas flow. (b) Imine-formation reactions for formaldehyde and acetaldehyde, and thermal regeneration. (c) One-dimensional computational domain with convection and axial dispersion. (d) Cycle timeline: adsorption, heating, desorption, cooling.', {
              caption: 'The original design, with the system (a), the capture and regeneration chemistry (b), the 1D domain we modeled (c), and one full cycle (d).',
              source: 'Figure 1, MIT URTC slides',
            }),
          },
          {
            type: 'text',
            html: 'Since then I went back through the model and found that the limit was much worse than we had reported. Every one of the 1,500 designs was assumed to warm up by 80 °C, but when I checked the energy each one actually had, the best of them could only warm its filter by 7.5 °C. I had also made the smoke about 1,000 times too strong because of a unit mistake, and I had the pellets letting go of formaldehyde at 105 °C when published tests say it takes about 130 °C.',
          },
          {
            type: 'text',
            html: 'That means the capture and cleaning numbers from that version don’t hold up anymore, but its main conclusion, that there isn’t enough electricity to clean the filter, turned out to be even more true than we thought. It’s what led me to the new design, and I wrote up <a href="https://github.com/samuel-asefa/Thermoelectric-Assisted-Regeneration-of-Aminosilica-Sorbents-for-Cookstove-Aldehyde-Capture/blob/main/STUDY.md#what-was-wrong-with-the-first-version">everything that was wrong with the first version</a> too.',
          },
        ],
      },
      design: {
        title: 'How it works',
        blocks: [
          {
            type: 'text',
            html: 'A hood hangs 73 cm above the pot and pulls smoke down a duct into a drum full of pellets. The drum has two halves, so one half catches formaldehyde while the other half sits against the stove and bakes at up to 157 °C. Once a day you give the blue ring half a turn and they swap places, and the vapor that bakes off goes down a copper pipe and back into the fire.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot('/images/projects/cookstove-thermoelectric-regeneration/cookstove-filter-lab.png', 'The 3D lab with the drum opened up next to the lit stove. Sliders for the hood height, pellets, modules, and wood are on the left, and the results are on the right, with 35% less formaldehyde at the top.', {
              caption: 'The <a href="https://samuel-asefa.github.io/Thermoelectric-Assisted-Regeneration-of-Aminosilica-Sorbents-for-Cookstove-Aldehyde-Capture/lab/">3D lab</a>, where you can look inside the drum and change the design. The orange pellets are the half that’s baking, and the pink ones are filling up with formaldehyde.',
            }),
          },
          {
            type: 'text',
            html: 'The thermoelectrics are still there, but they have a much smaller job now. An aluminum bar carries heat from the stove to four modules, which make 4.5 W, and that’s enough to move 37 liters of air every second with a fan. The height of the hood matters a lot too. If it’s too low, the air gets so hot that the pellets can’t hold on to anything, and if it’s too high, most of the smoke goes around it.',
          },
          {
            type: 'text',
            html: 'I wrote the model in Python. It follows the smoke rising off the fire, the balance between the fan and the modules, the formaldehyde and acetaldehyde competing for the same spots on the pellets, and the heat in the half that’s baking, and it repeats 3 hours of catching and 3 hours of baking until the days look the same. I searched through 12,000 designs to pick this one.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: render('/images/projects/cookstove-thermoelectric-regeneration/cookstove-filter-parts.png', 'The filter pulled apart in the air, with the fan, thermoelectric modules, and fan box at the top, the two curved pellet cartridges, divider, and slotted housing in the middle, and the blue turn ring and base at the bottom.', {
              caption: 'Everything in the box. The <a href="https://github.com/samuel-asefa/Thermoelectric-Assisted-Regeneration-of-Aminosilica-Sorbents-for-Cookstove-Aldehyde-Capture/tree/main/hardware">parts list, 3D models, and flat patterns</a> come straight from the simulation.',
            }),
          },
        ],
      },
      process: {
        title: 'How the question changed',
        blocks: [
          {
            type: 'steps',
            steps: [
              {
                label: 'BeniFlow',
                date: 'Apr 2024',
                html: 'My first try at this problem was a device that redirects incomplete-combustion cooking pollutants away from households, and it placed 3rd out of 30 teams at LaunchSB.',
              },
              {
                label: 'First model',
                date: 'Dec 2025',
                html: 'I built a COMSOL Multiphysics model of TEG-powered regeneration for amine sorbents that capture carbon monoxide and VOCs. It used a TEG array across a fixed 220 K temperature difference and reported up to 2.8 W, which is why its numbers can’t be compared with the later ones.',
              },
              {
                label: 'MIT URTC study',
                date: 'Oct 2026',
                html: 'Rishabh Jitender and I narrowed the chemistry down to formaldehyde and acetaldehyde on aminosilica sorbents, modeled a single TEG module, and ran 1,500 random sets of operating parameters. I presented it as a lightning talk at MIT.',
              },
              {
                label: 'New design',
                date: 'Jan 2027',
                html: 'I checked the energy in the MIT version, found that electricity could never clean the filter, and redesigned it so the stove’s heat does it directly.',
              },
            ],
          },
          {
            type: 'figure',
            media: render('/images/projects/cookstove-thermoelectric-regeneration/teg-comsol-temperature-field.png', 'A 3D COMSOL view of a thin layered stack colored by temperature in kelvin: a cooler blue block sits on top, and the layers beneath grade through green and yellow to a red band, with a color bar marked at 473 K.', {
              caption: 'The temperature field from my first model, which I built in COMSOL Multiphysics in December 2025.',
              source: '2025 COMSOL Multiphysics model',
            }),
          },
        ],
      },
      evidence: {
        title: 'Results in simulation',
        blocks: [
          {
            type: 'text',
            html: 'The stove’s heat is what makes cleaning the filter possible. The best of the original designs would have only gotten to about 33 °C, and even the 4.5 W from the new one would only warm the pellets by about 4 °C. With the stove baking them directly they get to 157 °C, which releases 99.9% of what they caught in the main simulation.',
          },
          {
            type: 'figure',
            media: screenshot('/images/projects/cookstove-thermoelectric-regeneration/cookstove-filter-bake-temperature.png', 'Three bars of bake temperature with a line at 130 °C, where formaldehyde lets go. The first version’s best design reaches 33 °C, the new design on electricity 29 °C, and the new design on stove heat 157 °C.', {
              caption: 'How hot the pellets get in each version. They have to get past 130 °C to let go of formaldehyde.',
            }),
          },
          {
            type: 'text',
            html: 'In the main simulation, the formaldehyde that the stove adds to the kitchen goes from 1.5 to 1.0 mg/m³, which is a 35% cut. I don’t know a lot of the inputs exactly, like how hot the stove walls are or how much wood gets burned, so I also ran it 2,000 times with random values for 13 of them. Half of those runs cut it by more than 15%, and 9 in 10 were between 2% and 48%.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot('/images/projects/cookstove-thermoelectric-regeneration/cookstove-filter-2000-runs.png', 'Histogram of how much formaldehyde was cut in each run, from no change to 80%. Half the runs are to the left of a line at 15%, and the bars get shorter all the way to the right.', {
              caption: 'How much formaldehyde the filter cut in each of the 2,000 runs.',
            }),
          },
          {
            type: 'text',
            html: 'Most of that spread comes from how tightly the pellets hold on to formaldehyde when there’s only a little of it in the air. I couldn’t find anyone who has measured it at levels this low, so it’s the first thing to test in a lab. If the grip turns out to be weak, the same box does better just standing in the room without a hood, because the air there is cooler.',
          },
          {
            type: 'figure',
            media: screenshot('/images/projects/cookstove-thermoelectric-regeneration/cookstove-filter-grip-map.png', 'Color map of the formaldehyde cut for every hood height, from 0.4 to 1.3 m above the pot, and every grip from weak to strong. The cut is close to zero on the weak side and highest with a strong grip and a fairly low hood, and a dot marks the main case at 73 cm and 35%.', {
              caption: 'Every combination of hood height and grip, where yellow means a bigger cut. The dot is my main case, and the dashed line is where the cut gets to 20%.',
            }),
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot('/images/projects/cookstove-thermoelectric-regeneration/cookstove-filter-hood-or-room.png', 'Bar chart of the formaldehyde cut with the hood and standing in the room. Weak grip: 4% and 17%. Middle: 35% and 22%. Strong grip: 49% and 22%.', {
              caption: 'The filter with its hood compared with the same box standing in the room.',
            }),
          },
        ],
      },
      reflection: {
        title: 'Limits',
        blocks: [
          {
            type: 'list',
            items: [
              'Nothing has been built yet, so all of these results come from simulation.',
              'It doesn’t make smoke safe. The air would still be far over the World Health Organization’s limit of 0.1 mg/m³, and carbon monoxide and most fine soot go right past it, so a chimney or a cleaner stove is better where that’s possible.',
              'Steam, grease, soot, and pellets wearing out aren’t in the main simulation, and they’d all make it worse. When I checked pellets with only 60% of their capacity left, the cut went from 35% to 25%.',
              'I read some of the published values in search excerpts and still have to check them against the full papers.',
            ],
          },
          {
            type: 'text',
            html: 'The next step is measuring how tightly the pellets hold formaldehyde at 1 to 5 parts per million, because that could rule the whole idea out before anyone spends money on building it.',
          },
        ],
      },
    },
    technologies: ['Python', 'Numerical modeling', 'JavaScript', 'Three.js', 'COMSOL Multiphysics (2025 model)'],
    links: [
      { label: 'Interactive 3D version', href: 'https://samuel-asefa.github.io/Thermoelectric-Assisted-Regeneration-of-Aminosilica-Sorbents-for-Cookstove-Aldehyde-Capture/', kind: 'demo' },
      { label: 'Lightning-talk slides', href: '/images/projects/cookstove-thermoelectric-regeneration/thermoelectric-mit-urtc-presentation.pdf', kind: 'slides', note: 'original version' },
      { label: 'Simulation code and hardware files', href: 'https://github.com/samuel-asefa/Thermoelectric-Assisted-Regeneration-of-Aminosilica-Sorbents-for-Cookstove-Aldehyde-Capture', kind: 'code' },
      { label: 'Slides on Zenodo', href: 'https://doi.org/10.5281/zenodo.23328194', kind: 'slides', note: 'original version' },
      { label: '2025 preprint', href: 'https://doi.org/10.33774/coe-2025-mj9mb', kind: 'paper', note: 'working paper' },
    ],
    related: ['hybrid-flow-reconstruction', 'adaptive-sensor-fusion'],
  },
  {
    slug: 'hybrid-flow-reconstruction',
    title: 'Calm Collar for Towers That Shake in the Wind',
    line: 'I simulated a collar that clamps onto a tower, feels the wind through 12 pressure sensors, and spins two rods to calm the air behind it. A small neural network runs it, and it took away 92% of the shaking in flows it had never seen.',
    category: 'research',
    field: 'navy',
    cutout: {
      src: '/images/cutouts/cutout-calm-collar.webp',
      alt: '3D model of the collar on a piece of pipe, with two dark rods held behind it by orange rings. The air coming off the pipe is drawn as an orange and pale blue ribbon that curls into swirls.',
      scale: 0.96,
      floats: true,
    },
    tags: ['Fluid dynamics', 'Machine learning', 'Simulation'],
    depth: 'case-study',
    dates: 'May 2026 – present',
    start: '2026-05',
    status: 'Preprint and live 3D demo',
    summary:
      'When wind blows past something tall and round, like a rocket or a chimney, swirls of air peel off one side and then the other, and each one tugs it sideways. Two small rods spinning behind the tower can keep those swirls from forming, but only if they’re actually on the sheltered side. I designed a collar that figures out where the wind is coming from using only the pressure on its own skin, and a <a href="https://samuel-asefa.github.io/ParameterizedFlowSurrogate/">3D version that runs in your browser</a> lets you turn the wind and see if it keeps up. It continues a project on reconstructing airflow from a few sensors, and the <a href="#context">next section</a> explains what changed.',
    role: 'Second of three authors on the preprint; I built the current version',
    team: 'With Rohan Kunala',
    mentor: MENTORS.irenov,
    commitment: '2–4 hours a week',
    collaborators: ['Rohan Kunala', 'Irenov Joel'],
    cover: render(
      '/images/projects/hybrid-flow-reconstruction/calm-collar-rocket.png',
      'A white rocket on a launch pad next to a rust-colored service tower, with the collar clamped around it about two thirds of the way up. The air behind it is drawn as an orange and pale blue ribbon that stays nearly straight.',
      {
        caption:
          'The collar on a rocket in the 3D wind lab after it has calmed the air down. The swirls behind it have stretched out into a nearly straight ribbon.',
      },
    ),
    facts: [
      { value: '92%', label: 'less shaking than a bare tower', condition: 'on average, in 18 simulated flows it never trained on' },
      { value: '12', label: 'pressure sensors', condition: 'all on the collar’s own skin' },
      { value: '1.0°', label: 'average error in the wind’s direction', condition: 'from noisy readings in 36 test flows' },
    ],
    publications: [
      {
        title: 'Hybrid DeepONet–SHRED-ROM Framework for Rapid Prediction of Flow Fields Across Geometry Variations',
        status: 'preprint',
        statusNote: 'Working paper, version 2 (v1 posted 20 Jul 2026), which covers the original version of the project.',
        venue: 'Cambridge Open Engage',
        date: '4 Sep 2026',
        authors: ['Rohan Kunala', 'Samuel Asefa', 'Irenov Joel'],
        href: 'https://doi.org/10.33774/coe-2026-6h7gp-v2',
        doi: '10.33774/coe-2026-6h7gp-v2',
      },
    ],
    sections: {
      context: {
        title: 'How this continues the original project',
        blocks: [
          {
            type: 'text',
            html: 'If you came here from my résumé, the project described there is the original version of this one, which I worked on with Rohan Kunala and our mentor, Irenov Joel. Flow simulations take too long to rerun for every small change in shape, so we trained a neural network to fill in a whole 2D flow from 12 velocity sensors. It read the last 30 steps from each sensor with a SHRED-style LSTM, combined that with the shape of the obstacle in a DeepONet, and predicted the velocity and speed at any point.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: figure('/images/projects/hybrid-flow-reconstruction/hybrid_architecture.png', 'Block diagram. Top row: 12 sensors by 30 time steps, position-aware sensor encoder, SHRED-style LSTM encoder, temporal latent z_T. Bottom row: geometry and flow parameters, geometry encoder, geometry latent z_G. Both latents feed a fusion block and DeepONet branch coefficients; query coordinates pass through Fourier features and the DeepONet trunk; outputs are u, v, and s.', {
              caption: 'The original network. The sensor history and the geometry are encoded separately, fused into the DeepONet branch, and evaluated at any point by the trunk.',
              source: 'Figure from the preprint',
            }),
          },
          {
            type: 'text',
            html: 'On 20 shapes it never saw in training, its mean relative L₂ error was 0.047, with a median of 0.045. The problem is where the flows came from. I had written a formula that placed the swirls by hand, and the network was trained and tested on that, so those numbers show how well it learned my formula and don’t say much about real air. Its 12 sensors were also floating in the air behind the obstacle, where you couldn’t mount them on anything.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: figure('/images/projects/hybrid-flow-reconstruction/hybrid_reconstruction_example.png', 'Three heat maps side by side for unseen test geometry 0 at time step 60: target speed field, hybrid prediction, and absolute error, with 12 sensor locations marked as white dots. Relative L2 error 0.0477.', {
              caption: 'One of the original test flows, with the target speed, the network’s prediction, and the error side by side. The white dots are the 12 sensors.',
              source: 'Figure from the preprint',
            }),
          },
          {
            type: 'text',
            html: 'The current version keeps the main idea, which is a network that works out a whole flow from 12 sensors and their recent history. This time I wrote a solver for the real flow equations, checked it against published measurements, and only used sensors you could bolt on. I also gave the network something useful to do with what it senses.',
          },
        ],
      },
      design: {
        title: 'How it works',
        blocks: [
          {
            type: 'text',
            html: 'Those swirls get dangerous when their rhythm matches the way a tower likes to sway, because the motion can build up. It happens to steel chimneys, wind turbine towers, and pipes under the sea, and <a href="https://ntrs.nasa.gov/citations/20100024482">NASA studied it for the Ares I-X rocket</a>, which got a damper at the launch pad.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: render('/images/projects/hybrid-flow-reconstruction/calm-collar-bare-rocket.png', 'The same white rocket on the launch pad without the collar. Separate orange and pale blue swirls trail away behind it, alternating from one side to the other.', {
              caption: 'The same rocket without the collar. The orange swirls spin one way and the pale ones spin the other, and they keep pulling it from side to side.',
            }),
          },
          {
            type: 'text',
            html: 'The collar has 12 small holes around it that measure pressure. An LSTM network in PyTorch reads the last few moments from all 12 and works out three things, which are what the air behind the tower looks like, which way the wind is blowing, and how hard the tower is shaking. A simple rule takes it from there. The collar turns until the rods are behind the tower, spins them faster while it’s still shaking, and slows them down once it’s calm.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot('/images/projects/hybrid-flow-reconstruction/calm-collar-lab.png', 'The wind lab, with the collar on a rocket. Controls for the wind and the collar are on the left, the real air behind the rocket is in the middle with the network’s picture of it floating above as a grid, and the shaking and the collar’s guesses are on the right.', {
              caption: 'The <a href="https://samuel-asefa.github.io/ParameterizedFlowSurrogate/lab/">wind lab</a>, where you can change the wind and break the sensors. The grid floating on top is what the network thinks the air looks like, and the sheet below it is the real flow. Here the wind had turned 30°, and the collar had already worked out that it was 2° away from facing it.',
            }),
          },
          {
            type: 'text',
            html: 'I wrote the flow solver in C with the lattice Boltzmann method. Before using it for anything, I compared how often swirls leave a plain cylinder with measurements that Williamson published in 1989, and the biggest gap was 4.9%.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot('/images/projects/hybrid-flow-reconstruction/calm-collar-solver-check.png', 'Line chart of shedding rate against Reynolds number from 60 to 180. Six orange dots from my solver sit on or just above the curve of measured values.', {
              caption: 'How often swirls leave a plain cylinder. The line is Williamson’s measurements, and the dots are my solver.',
            }),
          },
          {
            type: 'figure',
            size: 'wide',
            media: render('/images/projects/hybrid-flow-reconstruction/calm-collar-parts.png', 'The collar pulled apart around a gray pipe, with orange rings, cream half-shells for the skin, black clamps and gears, and a motor pod.', {
              caption: 'The collar sized for a 3-inch pipe, so it can be printed and tested on a bench. The <a href="https://github.com/samuel-asefa/ParameterizedFlowSurrogate/tree/main/site/stl">printable parts</a> are in the repository.',
            }),
          },
        ],
      },
      evidence: {
        title: 'Results in simulation',
        blocks: [
          {
            type: 'text',
            html: 'I ran the collar in 18 flows it had never seen. Each one started with the collar facing 20 to 45° away from the wind, and then the wind swung another 20 to 40° halfway through. The collar took away 92% of the shaking and 35% of the drag compared with a bare tower, and it used 27% less power than leaving the rods on at full speed.',
          },
          {
            type: 'figure',
            size: 'wide',
            media: screenshot('/images/projects/hybrid-flow-reconstruction/calm-collar-shaking.png', 'Bar chart of shaking. Bare tower 0.347, collar switched off 0.418, rods always on 0.275, and the collar running itself 0.026.', {
              caption: 'Average shaking in the 18 flows, measured as the sideways force on the tower. A collar that’s switched off makes it worse, because the still rods get in the way of the wind.',
            }),
          },
          {
            type: 'text',
            html: 'I tested the sensing by itself on 36 other flows, and gave every method the same noisy readings. The network missed 7.9% of the motion in the air behind the tower, compared with 23.5% for looking up the closest match in the training data and 26.6% for a straight-line fit. I also switched off random sensors during training, so with 3 of the 12 dead it still only misses 16.9%.',
          },
          {
            type: 'figure',
            media: screenshot('/images/projects/hybrid-flow-reconstruction/calm-collar-sensing.png', 'Bar chart of the share of the wake’s motion each method missed. Straight-line fit 26.6%, closest match in memory 23.5%, my network 7.9%, and the best any 24 patterns can do 2.1%.', {
              caption: 'How much of the motion each method missed. The network draws the air with 24 fixed patterns, so 2.1% is the best it could possibly do.',
            }),
          },
        ],
      },
      reflection: {
        title: 'Limits',
        blocks: [
          {
            type: 'list',
            items: [
              'The simulated wind is slow and smooth, with Reynolds numbers from 60 to 200. Real towers are in the millions, where the air is turbulent, and I haven’t tested the collar there.',
              'The solver is 2D, so it’s one flat slice of air at the height of the collar, and the tower is held still in it.',
              'The rods use a lot of power at this speed, and a real collar would also have to estimate the wind speed.',
              'The network does worst on flows that are already calm, and the hardest one missed 46% of the motion.',
              'Nothing has been built yet, and I haven’t printed the parts or checked how strong they are.',
            ],
          },
          {
            type: 'text',
            html: 'The next step is a small version on a pipe in a wind tunnel, with a force sensor under it.',
          },
        ],
      },
    },
    technologies: ['Python', 'PyTorch', 'C', 'LSTM', 'Lattice Boltzmann', 'JavaScript', 'Three.js'],
    links: [
      { label: 'Interactive 3D version', href: 'https://samuel-asefa.github.io/ParameterizedFlowSurrogate/', kind: 'demo' },
      { label: 'Preprint on the original version', href: 'https://doi.org/10.33774/coe-2026-6h7gp-v2', kind: 'paper', note: 'working paper' },
      { label: 'Solver, network, and controller code', href: 'https://github.com/samuel-asefa/ParameterizedFlowSurrogate', kind: 'code' },
    ],
    related: ['adaptive-sensor-fusion', 'rocketry-airbrakes'],
  },
  {
    slug: 'life-expectancy-model',
    title: 'Life Expectancy Prediction Model',
    line: 'This model predicts a country’s life expectancy from economic, educational, and environmental factors.',
    category: 'research',
    field: 'mist',
    tags: ['Data analysis', 'Machine learning'],
    depth: 'entry',
    dates: '2025',
    start: '2025-09',
    team: 'Solo',
    cover: screenshot('/images/projects/life-expectancy-model/life-expectancy-prediction-model.jpg', 'Output from the life expectancy model notebook.'),
    technologies: ['Python', 'pandas', 'scikit-learn'],
    links: [{ label: 'Source', href: 'https://github.com/samuel-asefa/LifeExpectancyModel', kind: 'code' }],
  },
  {
    slug: 'global-trade-model',
    title: 'Global Trade Prediction Model',
    line: 'This model predicts how much two countries trade with each other from economic, geographic, and policy variables.',
    category: 'research',
    field: 'mist',
    tags: ['Data analysis', 'Machine learning'],
    depth: 'entry',
    dates: '2025',
    start: '2025-12',
    team: 'Solo',
    cover: screenshot('/images/projects/global-trade-model/global-trade-prediction-model.png', 'Output from the global trade model.'),
    technologies: ['Python', 'pandas', 'scikit-learn'],
    links: [{ label: 'Source', href: 'https://github.com/samuel-asefa/GlobalTradeModel', kind: 'code' }],
  },
];

export const projectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

/** Projects with their own page. */
export const projectsWithPages = (): Project[] => projects.filter((p) => p.depth !== 'entry');


