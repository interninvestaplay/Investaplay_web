// Local preview of the exported files.
const {createServer}=require('node:http');
const send=require('next/dist/compiled/send');
createServer((req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  send(req,path,{root:'out',index:['index.html']})
    .on('directory',()=>{
      res.writeHead(308,{Location:path+'/'+new URL(req.url,'http://localhost').search});
      res.end();
    })
    .on('error',()=>{res.writeHead(404);res.end('Not found');})
    .pipe(res);
}).listen(3000,process.env.PREVIEW_HOST || '127.0.0.1');
