function getChai(kind:string | number){
   if(typeof kind === "string"){
      return `Making ${kind} chai...`;
   }
   return `Chai order: ${kind}`
}

function serveChai(msg? : string){
   if(msg){
      return `serving ${msg}`;
   }
   return `serving default masal chai ${msg }`
}