import { ImageResponse } from "next/og";
export const alt="Vorexa | AI project delivery studio";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Image() {
 return new ImageResponse(<div style={{height:"100%",width:"100%",background:"linear-gradient(140deg,#0b131e,#143b82)",color:"#f4f8fc",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"60px 70px"}}>
   <div style={{display:"flex",justifyContent:"space-between",width:"100%",borderBottom:"1px solid #687b94",paddingBottom:22}}><div style={{display:"flex",fontSize:32,fontWeight:700}}>VOREXA</div><div style={{display:"flex",fontSize:21,color:"#18d5ff"}}>CAPE TOWN / AI PROJECT DELIVERY</div></div>
   <div style={{display:"flex",fontSize:91,fontWeight:700,lineHeight:1.04,letterSpacing:-4,maxWidth:880}}>Build AI into the way you work.</div>
   <div style={{display:"flex",fontSize:27,color:"#9fb0c7"}}>AI project delivery for organisations running complex operations.</div>
 </div>,size);
}
