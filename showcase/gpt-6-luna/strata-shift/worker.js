import html from "./index.html";
import favicon from "./favicon.svg";

const icon=favicon;
const base="/showcase/gpt-6-luna/strata-shift";
export default {
  fetch(request) {
    const url=new URL(request.url);
    if(url.pathname===base){url.pathname+="/";return Response.redirect(url.toString(),308)}
    if(url.pathname===base+"/index.html"){url.pathname=base+"/";return Response.redirect(url.toString(),308)}
    if(url.pathname===base+"/"||url.pathname===base+"/favicon.svg"||url.pathname==="/favicon.ico"){
      const isIcon=url.pathname.endsWith("favicon.svg")||url.pathname==="/favicon.ico";
      return new Response(isIcon?icon:html,{headers:{"content-type":isIcon?"image/svg+xml; charset=utf-8":"text/html; charset=utf-8","cache-control":"public, max-age=300","x-content-type-options":"nosniff"}})
    }
    return new Response("Not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8","x-content-type-options":"nosniff"}})
  }
};
