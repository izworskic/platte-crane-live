export const alt='Nebraska Sandhill Crane migration intelligence card';
import {ImageResponse} from 'next/og';
export const size={width:1200,height:630};export const contentType='image/png';export const runtime='edge';
// The image renderer needs an explicit flex layout on every element with more than one child.
// The card carries no date: a request time is not the time the crane data changed.
export default function Image(){return new ImageResponse(<div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',padding:'68px',color:'white',background:'linear-gradient(160deg,#efb66d 0%,#be664b 40%,#173e57 72%,#082c3d 100%)',fontFamily:'sans-serif'}}><div style={{display:'flex',flexDirection:'column'}}><div style={{fontSize:26,letterSpacing:5,fontWeight:800}}>NEBRASKA · CENTRAL PLATTE</div><div style={{fontSize:82,fontWeight:900,letterSpacing:-3,marginTop:24}}>PLATTE CRANE LIVE</div><div style={{fontSize:38,marginTop:12}}>Migration decision intelligence</div></div><div style={{display:'flex',fontSize:28,maxWidth:900}}>Official surveys + modeled uncertainty + Platte River + weather + public viewing</div></div>,size)}
