// logFrontend.js
import axios from "axios";

const STACKS = ["backend", "frontend"];
const LEVELS = ["debug", "info", "warn", "error", "fatal"];
const PACKAGES = ["cache", "controller", "cron_job", "db", "domain", "handler", "repository"];

/**
 * Frontend logging function
 * @param {string} level - debug/info/warn/error/fatal
 * @param {string} packageName - use "handler" or "controller"
 * @param {string} message - descriptive message
 */
export async function Log(level, packageName, message) {
  try {
    const stack = "frontend";

    // Validate inputs
    if (!STACKS.includes(stack)) throw new Error(`Invalid stack: ${stack}`);
    if (!LEVELS.includes(level)) throw new Error(`Invalid level: ${level}`);
    if (!PACKAGES.includes(packageName)) throw new Error(`Invalid package: ${packageName}`);
    if (!message) throw new Error("Message cannot be empty");

    // Call the logging API
    const res = await axios.post(
      "http://20.244.56.144/evaluation-service/logs",
      { stack, level, package: packageName, message },
      {
        headers: {
          "Content-Type": "application/json",
          // If protected route, include token:
           Authorization: `Bearer ${process.env.LOG_API_TOKE}`
        }
      }
    );

    console.log(` Frontend Log: [${level}] [${packageName}] - ${message}`);
    return res.data;

  } catch (err) {
    console.error(" Failed to log frontend:", err.response?.data || err.message);
  }
}