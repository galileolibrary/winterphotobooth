// ============================================================
//  WINTER PHOTO BOOTH SETTINGS
//  Everything you'd want to change lives in this one file.
// ============================================================

const SETTINGS = {
  // Big title and the line under it
  title: "Winter Photo Booth",
  tagline: "Pick a scene, put your face in the snow, and snap a picture!",

  // Text on the strip along the bottom of every photo
  // (put your site's address here so shared photos advertise the site)
  bannerText: "❄ Winter Photo Booth ❄",
  bannerColor: "#1d3b5c",
  bannerTextColor: "#ffffff",

  // Page colors
  pageColor: "#eaf4fb",
  accentColor: "#2b6cb0",

  // What the saved file is called, and the text that goes with a share
  downloadName: "winter-photo-booth.jpg",
  shareText: "Made at the Winter Photo Booth ❄",

  // How close the camera zooms in on faces (1 = whole camera picture).
  // Visitors can also change this with the slider.
  zoom: 1.8,

  // ----------------------------------------------------------
  //  SCENES
  //  To add a scene: put the picture in the images/ folder, then copy
  //  one block below and change it. Use face-finder.html to get the
  //  face numbers (x, y = middle of the oval, rx, ry = half its width
  //  and height, all in the picture's own pixels).
  //
  //  "camera" says which part of the camera picture goes in that oval:
  //    "center" – one person in the middle
  //    "left"   – the person on the left of the screen
  //    "right"  – the person on the right of the screen
  //  "tint" (optional) washes a color over the face, e.g.
  //    "rgba(255,255,255,0.15)" for a frosty look.
  // ----------------------------------------------------------
  scenes: [
    {
      name: "Mittens (2 people)",
      image: "images/mittens.jpg",
      faces: [
        { x: 208, y: 247, rx: 66, ry: 88, camera: "left" },
        { x: 366, y: 257, rx: 66, ry: 88, camera: "right" },
      ],
    },
    {
      name: "Snow lady",
      image: "images/snowman-1.jpg",
      faces: [
        { x: 352, y: 352, rx: 108, ry: 128, camera: "center", tint: "rgba(255,255,255,0.08)" },
      ],
    },
    {
      name: "Snowman",
      image: "images/snowman-2.jpg",
      faces: [
        { x: 590, y: 520, rx: 92, ry: 82, camera: "center", tint: "rgba(255,255,255,0.08)" },
      ],
    },
    {
      name: "Sledding couple (2 people)",
      image: "images/sled.jpg",
      faces: [
        { x: 572, y: 278, rx: 56, ry: 68, camera: "left" },
        { x: 737, y: 292, rx: 54, ry: 66, camera: "right" },
      ],
    },
    {
      name: "Cocoa mugs (2 people)",
      image: "images/cocoa.jpg",
      faces: [
        { x: 410, y: 510, rx: 130, ry: 150, camera: "left", tint: "rgba(120,90,80,0.12)" },
        { x: 870, y: 660, rx: 140, ry: 160, camera: "right", tint: "rgba(120,90,80,0.12)" },
      ],
    },
    {
      name: "Polar bear",
      image: "images/polar-bear.jpg",
      faces: [{ x: 795, y: 470, rx: 235, ry: 275, camera: "center" }],
    },
    {
      name: "Snow globe",
      image: "images/snow-globe.jpg",
      faces: [{ x: 415, y: 383, rx: 80, ry: 95, camera: "center", tint: "rgba(255,170,90,0.18)" }],
    },
    {
      name: "Snowplow",
      image: "images/snowplow.jpg",
      faces: [{ x: 572, y: 212, rx: 72, ry: 82, camera: "center" }],
    },
    {
      name: "Snowy cabin",
      image: "images/cabin.jpg",
      faces: [{ x: 450, y: 248, rx: 62, ry: 78, camera: "center" }],
    },
    {
      name: "Ice skater",
      image: "images/skater-woman.jpg",
      faces: [{ x: 418, y: 263, rx: 60, ry: 78, camera: "center" }],
    },
    {
      name: "Ice skater 2",
      image: "images/skater-man.jpg",
      faces: [{ x: 194, y: 146, rx: 58, ry: 72, camera: "center" }],
    },
    {
      name: "Gingerbread chef",
      image: "images/gingerbread-plush.jpg",
      faces: [{ x: 276, y: 303, rx: 78, ry: 70, camera: "center", tint: "rgba(214,150,90,0.12)" }],
    },
    {
      name: "Gingerbread cookie",
      image: "images/gingerbread-cookie.jpg",
      faces: [{ x: 236, y: 248, rx: 70, ry: 68, camera: "center", tint: "rgba(200,130,60,0.15)" }],
    },
    {
      name: "Gingerbread",
      image: "images/gingerbread.jpg",
      faces: [{ x: 500, y: 390, rx: 112, ry: 125, camera: "center", tint: "rgba(184,108,52,0.12)" }],
    },
    {
      name: "Gingerbread pair (2 people)",
      image: "images/gingerbread-pair.jpg",
      faces: [
        { x: 440, y: 381, rx: 102, ry: 114, camera: "left", tint: "rgba(184,108,52,0.12)" },
        { x: 1060, y: 381, rx: 102, ry: 114, camera: "right", tint: "rgba(184,108,52,0.12)" },
      ],
    },
    { name: "Star snowflake", image: "images/snowflake-stellar.jpg", faces: [{ x: 600, y: 600, rx: 135, ry: 160, camera: "center", tint: "rgba(200,230,255,0.15)" }] },
    { name: "Plate snowflake", image: "images/snowflake-sectored.jpg", faces: [{ x: 600, y: 600, rx: 135, ry: 160, camera: "center", tint: "rgba(200,230,255,0.15)" }] },
    { name: "Fern snowflake", image: "images/snowflake-fern.jpg", faces: [{ x: 600, y: 600, rx: 135, ry: 160, camera: "center", tint: "rgba(200,230,255,0.15)" }] },
    { name: "Hexagon snowflake", image: "images/snowflake-plate.jpg", faces: [{ x: 600, y: 600, rx: 150, ry: 175, camera: "center", tint: "rgba(200,230,255,0.15)" }] },
  ],
};
