import { ImageResponse } from "next/og";

export const alt = "Vorexa | AI project delivery studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{height:"100%",width:"100%",background:"#f6f3eb",color:"#192e25",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"64px 70px"}}>
      <div style={{display:"flex",justifyContent:"space-between",width:"100%",borderBottom:"1px solid #aebcaa",paddingBottom:22}}>
        <div style={{display:"flex",fontSize:32,fontWeight:700}}>VOREXA.</div>
        <div style={{display:"flex",fontSize:23}}>CAPE TOWN / SOUTH AFRICA</div>
      </div>
      <div style={{display:"flex",fontSize:85,fontWeight:700,lineHeight:1.04,letterSpacing:-6,maxWidth:920}}>AI systems built around the work.</div>
      <div style={{display:"flex",fontSize:28,color:"#40534a"}}>AI project delivery for property and operations teams</div>
    </div>, size);
}
