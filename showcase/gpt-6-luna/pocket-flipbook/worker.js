import html from "./index.html";

const icon="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"8\" fill=\"#eee9df\"/><circle cx=\"16\" cy=\"16\" r=\"9\" fill=\"none\" stroke=\"#316353\" stroke-width=\"2\"/><path d=\"M4 20c5-7 8 6 13 0s7 1 11-2\" fill=\"none\" stroke=\"#c64e38\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>";
const base="/showcase/gpt-6-luna/pocket-flipbook";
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
