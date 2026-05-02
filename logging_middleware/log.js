const axios = require("axios");
const getToken = require("../auth");
require("dotenv").config();

const Log = async (stack, level, pkg, message) => {
  try {
    const token = await getToken();

    // force correct values (safety)
    stack = stack.toLowerCase();
    level = level.toLowerCase();
    pkg = pkg.toLowerCase();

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
    console.log(err.response?.data || err.message); // 👈 important
  }
};

module.exports = Log;