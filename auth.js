require("dotenv").config();
console.log({
  email: process.env.EMAIL,
  name: process.env.NAME,
  rollNo: process.env.ROLL_NO,
  accessCode: process.env.ACCESS_CODE,
});
const axios = require("axios");
require("dotenv").config();

let cachedToken = null;

const getToken = async () => {
  try {
    if (cachedToken) return cachedToken;

    const res = await axios.post(
      `${process.env.BASE_URL}/auth`,
      {
        email: process.env.EMAIL,
        name: process.env.NAME,
        rollNo: process.env.ROLL_NO,
        accessCode: process.env.ACCESS_CODE,
        clientID: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
      }
    );

    cachedToken = res.data.access_token;
    return cachedToken;
  } catch (err) {
    console.error("Auth failed");
    console.log(err.response?.data);
    throw err;
  }
};

module.exports = getToken;