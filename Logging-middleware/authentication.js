const axios=require("axios")

// authentication
const url="http://20.244.56.144/evaluation-service/auth";


const credential={
    email: "aiml202212@global.org.in",
    name: "Priyanshu Mandal",
    rollNo: "0246Al221047",
    accessCode: "Mxvfxa",
    clientId:"5db917da-e378-4efd-af2d-b0f99a60b63b",
    clientSecret:"GbWwjgaKYaeavACQ"
};

axios.post(url,credential)
.then(response=>{
    console.log("auth done");
    console.log("Full Response:", JSON.stringify(response.data, null, 2));
    console.log("Token Type:", response.data.token_type);
    console.log("Expires In:", response.data.expires_in);
    console.log("access token:",response.data.access_token);
});