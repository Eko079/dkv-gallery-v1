// validate.js — basic validation helpers
export function isFigmaUrl(url){
  try{
    const u = new URL(url);
    return u.hostname.endsWith("figma.com");
  }catch(e){ return false; }
}
