const sharp = require("sharp");

sharp("public/landscape.jpg")
  .resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 60, mozjpeg: true })
  .toFile("public/landscape-share.jpg")
  .then((info) => console.log("Done", info))
  .catch((err) => console.error(err));