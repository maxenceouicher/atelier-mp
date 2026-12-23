importScripts('./python/pyodide.js');
(async()=>{
 const py=await loadPyodide({indexURL:new URL('./python/',location.href).href});
 if(new URL(location.href).searchParams.has("numpy"))await py.loadPackage("numpy");
 const run=py.runPython(String.raw`
import ast, traceback, contextlib, json
class Output:
    text = ""
    def write(self,s):
        self.text = (self.text+s[-10000:])[-10000:]
        return len(s)
    def flush(self): pass
import __future__, io

def read_definitions(source, origin, ns, origins, notes):
    try:
        tree=ast.parse(source,origin)
    except SyntaxError as exc:
        notes.append(f"{origin} · erreur de syntaxe ligne {exc.lineno}. Seules les définitions lisibles sont reprises.")
        # Recover independent top-level definitions around an unfinished block.
        lines=source.splitlines(keepends=True)
        starts=[i for i,line in enumerate(lines) if line.startswith(('def ','async def ','class ','from ','import '))]
        nodes=[]
        for i,j in zip(starts,starts[1:]+[len(lines)]):
            for end in range(j,i,-1):
                if end<j and lines[end][:1].isspace():continue
                try:
                    node=ast.parse(''.join(lines[i:end]),origin).body[0]
                    nodes.append(ast.increment_lineno(node,i))
                    break
                except SyntaxError:continue
        tree=ast.Module(nodes,type_ignores=[])
    for node in tree.body:
        definition=isinstance(node,(ast.FunctionDef,ast.AsyncFunctionDef,ast.ClassDef))
        if definition:
            if all(isinstance(s,ast.Pass) or isinstance(s,ast.Expr) and isinstance(s.value,ast.Constant) and (isinstance(s.value.value,str) or s.value.value is Ellipsis) for s in node.body):
                continue
        elif isinstance(node,(ast.Assign,ast.AnnAssign)):
            targets=node.targets if isinstance(node,ast.Assign) else [node.target]
            if not all(isinstance(t,ast.Name) for t in targets):continue
            if any(t.id in ns and callable(ns[t.id]) for t in targets):continue
            if not isinstance(node.value,ast.Lambda):
                try:ast.literal_eval(node.value)
                except (ValueError,TypeError,SyntaxError):continue
        elif not isinstance(node,(ast.Import,ast.ImportFrom)):continue
        try:
            unit=ast.Module([node],type_ignores=[])
            exec(compile(unit,origin,'exec',flags=__future__.annotations.compiler_flag),ns)
            if definition and not node.name.startswith('_'):origins[node.name]=origin
            if isinstance(node,ast.Assign) and isinstance(node.value,ast.Lambda):
                for target in node.targets:origins[target.id]=origin
        except BaseException as exc:
            notes.append(f'{origin} · ligne {node.lineno} ignorée ({type(exc).__name__}).')

def install(context,ns,details):
    env=json.loads(context)
    origins=details['origins']={}
    notes=details['notes']=[]
    with contextlib.redirect_stdout(io.StringIO()),contextlib.redirect_stderr(io.StringIO()):
        exec(compile(env.get('given',''),'sujet.py','exec'),ns)
        for key,value in ns.items():
            if not key.startswith('_') and hasattr(value,'__code__'):origins[key]='Sujet'
        for part in env.get('earlier',[]):
            n=part['number']
            if part['fallback']:read_definitions(part['fallback'],f'Référence · Q{n}',ns,origins,notes)
            if part['answer']:read_definitions(part['answer'],f'Ta réponse · Q{n}',ns,origins,notes)
            alias={'c22-1':'longueur','c22-4':'contient_demi_tour'}.get(part['id'])
            if alias:
                fn=alias if origins.get(alias)==f'Ta réponse · Q{n}' and origins.get(alias+'1')!=f'Ta réponse · Q{n}' else alias+'1'
                if fn in ns:ns[alias]=ns[alias+'1']=ns[fn]

def run(source, test='', context='{}'):
    details={}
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
            install(context,ns,details)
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
   try {postMessage({...JSON.parse(run(data.source??data,data.test||"",JSON.stringify(data.context||{}))),ms:Math.round(performance.now()-start)})}
   catch(e){postMessage({error:String(e)})}
 };
 postMessage({ready:true});
})().catch(e=>postMessage({error:String(e)}));
