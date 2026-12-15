/* ==========================================================================
   YOUR PROJECTS — add, edit or reorder them here. The first one shows first.
   --------------------------------------------------------------------------
   Easiest way: open your site with #add-project at the end of the address
   (e.g. https://yourname.github.io/#add-project), fill in the form, press
   "Copy block", and paste it on the line right after  const PROJECTS = [  below.
   Then upload any images into the projects/<id>/ folder. See README.md.

   id        short web name, lowercase-with-hyphens. Its page is #project-<id>
   cover     card drawing if there's no image:
             "wave" | "power" | "chip" | "code" | "robot" | "signal"
   image     optional cover photo, e.g. "projects/<id>/photo.jpg"
   link      optional, must start with https:// (GitHub, video, report)
   specs     big figures at the top of the project page: ["value", "what it is"]
   points    "What I did", one sentence each (can be empty: [])
   sections  the detailed write-up, in order. Four kinds:
     { type: "text",  heading: "Why", body: "Paragraph one.\n\nParagraph two." }
     { type: "steps", heading: "Signal chain", steps: [["Sense", "detail"], ["Filter", "detail"]] }
     { type: "image", heading: "Schematic", src: "projects/<id>/schematic.png", caption: "..." }
                      (plots, schematics, PCB layouts, photos: put the file in projects/<id>/)
     { type: "code",  heading: "ADC interrupt", language: "c", caption: "...", code: `paste code here` }
                      (language: c, cpp, python, matlab, verilog, vhdl, javascript, bash, plaintext.
                       If your code contains a ` or ${ put a \ in front of it.)
   ========================================================================== */
const PROJECTS = [
  {
    id: "audio-capture",
    title: "Real-Time Audio Capture System",
    unit: "ECE2071",
    where: "Monash University",
    team: "Team project",
    year: "2026",
    summary: "A dual-microcontroller audio pipeline that samples, cleans and streams sound to a laptop, then saves it as a recording.",
    cover: "wave",
    image: "",
    link: "",
    specs: [
      ["44.1 kHz", "ADC sample rate"],
      ["12-bit", "sample resolution"],
      ["921,600", "baud serial link"],
      ["2", "STM32 microcontrollers"]
    ],
    points: [],
    sections: [
      { type: "steps", heading: "How it works", steps: [
        ["Capture", "The first STM32 samples audio through its ADC at 44.1 kHz with 12-bit resolution."],
        ["Clean", "The second STM32 rejects outliers and smooths the signal with a moving-average filter."],
        ["Stream", "Processed samples travel to a laptop over serial at 921600 baud."],
        ["Record", "A Python CLI records by hand or on an ultrasonic distance trigger, then exports a WAV file, a waveform plot and a CSV."]
      ] }
    ]
  },
  {
    id: "power-supply",
    title: "Regulated 3.3 V Power Supply Module",
    unit: "ECE2131",
    where: "Monash University",
    team: "Team project",
    year: "2026",
    summary: "A protected LM317 supply that powers an STM32 embedded audio system, taken from simulation to a soldered prototype and a production BOM.",
    cover: "power",
    image: "",
    link: "",
    specs: [
      ["3.3 V", "regulated output"],
      ["LM317", "adjustable linear regulator"],
      ["2", "protections: reverse polarity and overvoltage"],
      ["10,000", "unit production BOM"]
    ],
    points: [],
    sections: [
      { type: "steps", heading: "From design to production", steps: [
        ["Design", "An LM317-based 3.3 V supply for an STM32L432K embedded audio system, with reverse polarity and overvoltage protection."],
        ["Simulate", "Every specification checked in LTspice before building."],
        ["Measure", "The built circuit verified with an oscilloscope and a DMM."],
        ["Build", "Final prototype soldered on veroboard."],
        ["Produce", "A dual-supplier bill of materials for a 10,000-unit production run."]
      ] }
    ]
  }
];
