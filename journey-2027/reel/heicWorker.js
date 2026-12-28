importScripts('decoder.js')
onmessage=async({data})=>{
 try{
  const api=typeof libheif==="function"?await libheif():libheif
  const decoder=new api.HeifDecoder()
  const [photo]=decoder.decode(new Uint8Array(await data.arrayBuffer()))
  const w=photo.get_width(),h=photo.get_height()
  const pixels=new ImageData(w,h)
  await new Promise((ok,fail)=>photo.display(pixels,out=>out?ok():fail()))
  const c=new OffscreenCanvas(w,h)
  c.getContext('2d').putImageData(pixels,0,0)
  postMessage(await c.convertToBlob({type:'image/jpeg',quality:.9}))
 }catch{postMessage(null)}
}
