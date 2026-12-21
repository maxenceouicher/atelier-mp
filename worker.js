importScripts('./python/pyodide.js');
(async()=>{
 const py=await loadPyodide({indexURL:new URL('./python/',location.href).href});
 const run=py.runPython(String.raw`
import ast, traceback, contextlib, json
class Output:
    text = ""
    def write(self,s):
        self.text = (self.text+s[-10000:])[-10000:]
        return len(s)
    def flush(self): pass
def run(source, test='', lint=False):
    details={}
    if lint:
        try: compile(source,'réponse','exec')
        except SyntaxError as e: return json.dumps(dict(line=e.lineno, msg=e.msg))
        return '{}'
    ns={'__name__':'__main__'}
    def note(key,value):
        try: details[key]=repr(value)[:180]
        except Exception: pass
        return value
    ns['__note']=note
    stream = Output()
    ok = False
    with contextlib.redirect_stdout(stream), contextlib.redirect_stderr(stream):
        try:
            exec(compile(source,'atelier.py','exec'),ns)
            if test:
                tree=ast.parse(test)
                def wrap(key,x):
                    return ast.Call(ast.Name('__note',ast.Load()),[ast.Constant(key),x],[])
                for node in ast.walk(tree):
                    if not isinstance(node,ast.Assert): continue
                    x=node.test
                    if isinstance(x,ast.Compare) and len(x.ops)==1 and isinstance(x.ops[0],(ast.Eq,ast.Is)):
                        x.left=wrap('actual',x.left)
                        x.comparators[0]=wrap('expected',x.comparators[0])
                    else:
                        node.test=wrap('condition',x)
                exec(compile(ast.fix_missing_locations(tree),'test.py','exec'),ns)
            ok = True
        except BaseException as exc:
            traceback.print_exception(type(exc),exc,exc.__traceback__.tb_next)
    return json.dumps(dict(ok=ok,output=stream.text,**details))
run
`);
 onmessage=({data})=>{
   const start=performance.now();
   try {postMessage({...JSON.parse(run(data.source??data,data.test||"",!!data.lint)),ms:Math.round(performance.now()-start)})}
   catch(e){postMessage({error:String(e)})}
 };
 postMessage({ready:true});
})().catch(e=>postMessage({error:String(e)}));
