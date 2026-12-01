import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const dist = resolve(root,"dist");
const game = JSON.parse(readFileSync(resolve(root,"src/data/game.json"),"utf8"));
let revision = process.env.GITHUB_SHA;
if (revision && !/^[a-f0-9]{40}$/i.test(revision)) throw new Error("Invalid GITHUB_SHA");
if (!revision) {
  try { revision = "local-" + execFileSync("git",["rev-parse","HEAD"],{cwd:root,encoding:"utf8",stdio:["ignore","pipe","ignore"]}).trim(); }
  catch { revision = "local-untracked"; }
}
if (!/^(?:local-(?:untracked|[a-f0-9]{40})|[a-f0-9]{40})$/i.test(revision)) throw new Error("Invalid revision");
const marker = '<meta name="site-revision" content="' + revision + '">';
function stamp(dir) {
  for (const entry of readdirSync(dir,{withFileTypes:true})) {
    const path = join(dir,entry.name);
    if (entry.isDirectory()) stamp(path);
    else if (entry.isFile() && path.endsWith(".html")) {
      const html = readFileSync(path,"utf8");
      if (!/<\/head\s*>/i.test(html)) throw new Error("HTML has no closing head: "+path);
      writeFileSync(path,html.replace(/<meta\s+name=["']site-revision["'][^>]*>/gi,"").replace(/<\/head\s*>/i,marker+"\n</head>"));
    }
  }
}
stamp(dist);
writeFileSync(join(dist,"site-release.json"),JSON.stringify({revision,appVersion:game.release.version,site:game.site,builtAt:new Date().toISOString()},null,2)+"\n");
console.log("Stamped website revision",revision);
