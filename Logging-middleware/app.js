const axios = require("axios");

// for registration
async function register() {
    const Rurl = "http://20.244.56.144/evaluation-service/register";

    const Rdata = {
        email: "aiml202212@global.org.in",
        name: "Priyanshu Mandal",
        mobileNo: "9752612007",
        githubUsername: "mandal09",
        rollNo: "0246Al221047",
        accessCode: "Mxvfxa"
    };

    try {
        const res = await axios.post(Rurl, Rdata);
        console.log(" Register Done");
        console.log(res.data);

        return {
            clientID: res.data.clientID,
            clientSecret: res.data.clientSecret
        };

    } catch (err) {
        console.error(" Registration failed:", err.response?.data || err.message);
        throw err;
    }
}

// Function Call
register()
    .then(res => console.log("Client info:", res))
    .catch(err => console.error("Error in registration"));