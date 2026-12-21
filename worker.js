importScripts('./python/pyodide.js');
(async()=>{
 const py=await loadPyodide({indexURL:new URL('./python/',location.href).href});
 const run=py.runPython(String.raw`
import traceback, contextlib, json
class Output:
    text = ""
    def write(self,s):
        self.text = (self.text+s[-10000:])[-10000:]
        return len(s)
    def flush(self): pass
def run(source):
    stream = Output()
    ok = False
    with contextlib.redirect_stdout(stream), contextlib.redirect_stderr(stream):
        try:
            exec(compile(source,'atelier.py','exec'),{'__name__':'__main__'})
            ok = True
        except BaseException as exc:
            traceback.print_exception(type(exc),exc,exc.__traceback__.tb_next)
    return json.dumps(dict(ok=ok,output=stream.text))
run
`);
 onmessage=({data})=>{
   const start=performance.now();
   try {postMessage({...JSON.parse(run(data)),ms:Math.round(performance.now()-start)})}
   catch(e){postMessage({error:String(e)})}
 };
 postMessage({ready:true});
})().catch(e=>postMessage({error:String(e)}));
