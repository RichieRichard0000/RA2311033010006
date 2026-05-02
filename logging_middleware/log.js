const axios = require("axios");
require("dotenv").config();

const Log = async (stack, level, pkg, message, token) => {
  try {
    await axios.post(
      `${process.env.BASE_URL}/logs`,
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (err) {
    console.log("Logging failed");
  }
};

module.exports = Log;