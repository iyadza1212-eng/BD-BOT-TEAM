const axios = require("axios");

const baseApiUrl = async () => {
  const base = await axios.get(
    "https://raw.githubusercontent.com/Mostakim0978/D1PT0/refs/heads/main/baseApiUrl.json"
  );
  return base.data.api;
};

module.exports.config = {
  name: "ss",
  version: "1.0",
  credits: "Dipto",
  role: 0,
  hasPermssion: 0,
  usePrefix: true,
  prefix: true,
  description: "Take a screenshot of a website",
  commandCategory: "utility",
  category: "utility",
  guide: { en: "screenshot [URL]" },
  coolDowns: 5,
};

module.exports.run = async function ({ api, event, args }) {
  const inputUrl = args.join(" ").trim();
  if (!inputUrl) {
    return api.sendMessage("Please provide a URL.", event.threadID, event.messageID);
  }

  const formattedUrl = /^https?:\/\//i.test(inputUrl) ? inputUrl : `https://${inputUrl}`;

  try {
    const apiBase = await baseApiUrl();
    const res = await axios.get(`${apiBase}/ss`, {
      params: { url: formattedUrl },
      responseType: "stream",
    });

    return api.sendMessage(
      { body: "Screenshot Saved <😽", attachment: res.data },
      event.threadID,
      event.messageID
    );
  } catch (error) {
    console.error("Error taking screenshot:", error);
    return api.sendMessage("Failed to take a screenshot.", event.threadID, event.messageID);
  }
};
