// The native textarea owns input, selection, undo, scrolling and persistence.
function colorPython(field) {
  if (!window.CodeMirror?.runMode) return;
  const box = document.createElement('div');
  box.className = 'python-input';
  const layer = document.createElement('pre');
  layer.setAttribute('aria-hidden','true');
  field.before(box);
  box.append(layer, field);
  field.wrap = 'off';
  field.spellcheck = false;
  field.autocapitalize = 'off';
  field.setAttribute('autocorrect','off');
  field.setAttribute('aria-label',field.id==='code'?'Code Python':'Tests personnels Python');
  function sync() {
    layer.scrollTop = field.scrollTop;
    layer.scrollLeft = field.scrollLeft;
    if(field.id==='code') document.getElementById('lines').scrollTop=field.scrollTop;
  }
  function paint() {
    box.classList.remove('painted');
    const source=field.value;
    if(source.length>100000 || !source) {layer.replaceChildren();return}
    const fragment=document.createDocumentFragment();
    const lines=source.split('\n');
    CodeMirror.runMode(source,'text/x-python',(token,style,line,offset)=>{
      if((style==='variable'||style==='property') && /^\s*\(/.test(lines[line].slice(offset+token.length))) style='call';
      if(!style){fragment.append(token);return}
      const span=document.createElement('span');
      span.className='cm-'+style.split(' ')[0];
      span.textContent=token;
      fragment.append(span);
    });
    fragment.append('\u200b');
    layer.replaceChildren(fragment);
    box.classList.add('painted');
    sync();
  }
  field.addEventListener('scroll',sync);
  const previous=field.oninput;
  field.oninput=function(event){previous?.call(this,event);paint()};
  if(field.id==='custom') field.closest('details').addEventListener('toggle',sync);
  paint();
}
