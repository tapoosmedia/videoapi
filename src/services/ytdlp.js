const { spawn } = require("child_process");

module.exports = (url) => {
  return new Promise((resolve, reject) => {
    const args = ["-J", "--no-playlist"];

    if (process.env.YTDLP_PROXY) {
      args.push("--proxy", process.env.YTDLP_PROXY);
    }

    args.push(url);

    const ytdlp = spawn("yt-dlp", args);

    let output = "";

    ytdlp.stdout.on("data", data => {
      output += data.toString();
    });

    ytdlp.on("close", code => {
      if (code !== 0) return reject("yt-dlp failed");

      const json = JSON.parse(output);

      const formats = json.formats
        .filter(f => f.url)
        .map(f => ({
          quality: f.format_note || f.resolution,
          ext: f.ext,
          size: f.filesize || null,
          direct_url: f.url
        }));

      resolve({
        title: json.title,
        thumbnail: json.thumbnail,
        duration: json.duration,
        platform: json.extractor_key,
        formats
      });
    });
  });
};
