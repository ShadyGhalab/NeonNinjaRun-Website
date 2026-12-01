import { readdirSync, readFileSync } from "node:fs";
import { resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "@astrojs/compiler";
import { transform as transpile } from "esbuild";

const root = fileURLToPath(new URL("../",import.meta.url));
function walk(dir) {
  return readdirSync(dir,{withFileTypes:true}).flatMap(entry => {
    const path = resolve(dir,entry.name);
    return entry.isDirectory() ? walk(path) : entry.name.endsWith(".astro") ? [path] : [];
  });
}
let failed = 0;
for(const path of walk(resolve(root,"src"))) {
  const name = relative(root,path);
  try {
    const result = await transform(readFileSync(path,"utf8"),{filename:path});
    try {
      await transpile(result.code,{loader:"ts",sourcefile:name});
    } catch(error) {
      const location = error.errors?.[0]?.location;
      if(location?.line) {
        const lines = result.code.split("\n");
        const from = Math.max(0,location.line-3);
        const to = Math.min(lines.length,location.line+2);
        console.error("Generated code near the parser error:");
        for(let i=from;i<to;i++) console.error((i+1)+": "+lines[i].slice(0,400));
      }
      throw error;
    }
    const errors = (result.diagnostics || []).filter(item => item.severity === 1);
    if(errors.length) throw new Error(JSON.stringify(errors));
    console.log("PASS Astro template",name);
  } catch(error) {
    failed++;
    console.error("FAIL Astro template",name,error.message);
  }
}
if(failed) process.exitCode = 1;
