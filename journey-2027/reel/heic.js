export function heicTo({blob}){
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('heicWorker.js',import.meta.url))
  function finish(data){
   clearTimeout(timer);worker.terminate()
   if(data)resolve(data);else reject(Error('HEIC decode failed'))
  }
  const timer=setTimeout(()=>finish(null),45000)
  worker.onmessage=e=>finish(e.data)
  worker.onerror=()=>finish(null)
  worker.postMessage(blob)
 })
}
