"""Reprend le CSS d'une maquette HTML et le limite à une classe racine (aucun risque pour le reste de l'application)."""
import re, sys

def decouper(css):
    """Découpe en blocs de premier niveau : (prélude, corps) ; corps=None pour une règle sans bloc."""
    out=[]; i=0; n=len(css)
    while i<n:
        while i<n and css[i].isspace(): i+=1
        if i>=n: break
        if css.startswith('/*',i):
            j=css.find('*/',i); i=n if j<0 else j+2; continue
        j=i
        while j<n and css[j] not in '{;': j+=1
        if j>=n: break
        pre=css[i:j].strip()
        if css[j]==';': out.append((pre,None)); i=j+1; continue
        d=1; k=j+1
        while k<n and d>0:
            if css[k]=='{': d+=1
            elif css[k]=='}': d-=1
            k+=1
        out.append((pre,css[j+1:k-1])); i=k
    return out

def separer_selecteurs(sel):
    parts=[];d=0;cur=''
    for ch in sel:
        if ch in '([': d+=1
        if ch in ')]': d-=1
        if ch==',' and d==0: parts.append(cur.strip()); cur=''
        else: cur+=ch
    if cur.strip(): parts.append(cur.strip())
    return parts

def prefixer(sel, scope):
    res=[]
    for s in separer_selecteurs(sel):
        if s in (':root','body','html'): res.append('.'+scope)
        elif s=='*': res += ['.'+scope, '.'+scope+' *']
        elif s.startswith(('body ','html ')): res.append('.'+scope+' '+s.split(' ',1)[1])
        else: res.append('.'+scope+' '+s)
    return ', '.join(res)

def traiter(css, scope, renommes):
    out=[]
    for pre,corps in decouper(css):
        if corps is None: out.append(pre+';'); continue
        if pre.startswith('@keyframes'):
            nom=pre.split()[1]; out.append(f"@keyframes {renommes[nom]} {{{corps}}}")
        elif pre.startswith('@media') or pre.startswith('@supports'):
            out.append(f"{pre} {{\n{traiter(corps,scope,renommes)}\n}}")
        elif pre.startswith('@'):
            out.append(f"{pre} {{{corps}}}")
        else:
            out.append(f"{prefixer(pre,scope)} {{{corps}}}")
    return '\n'.join(out)

def convertir(html_path, scope, sortie, extra=''):
    s=open(html_path,encoding='utf-8').read()
    css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',s,re.S))
    noms=re.findall(r'@keyframes\s+([A-Za-z0-9_-]+)',css)
    renommes={n:f"{scope}-{n}" for n in noms}
    res=traiter(css,scope,renommes)
    for ancien,nouveau in renommes.items():   # références d'animations
        res=re.sub(r'(?<![A-Za-z0-9_-])'+re.escape(ancien)+r'(?![A-Za-z0-9_-])', nouveau, res) if False else res
    # remplace les noms dans les déclarations animation (hors @keyframes déjà renommés)
    lignes=[]
    for l in res.split('\n'):
        if '@keyframes' not in l:
            for ancien,nouveau in renommes.items():
                l=re.sub(r'(animation(?:-name)?\s*:[^;}]*?)(?<![A-Za-z0-9_-])'+re.escape(ancien)+r'(?![A-Za-z0-9_-])', r'\1'+nouveau, l)
        lignes.append(l)
    open(sortie,'w',encoding='utf-8').write(f"/* Généré depuis la maquette {html_path.split('/')[-1]} — styles limités à .{scope}. */\n"+'\n'.join(lignes)+'\n'+extra)
    print(sortie, len(res),'octets', len(noms),'animations')

if __name__=='__main__':
    convertir(*sys.argv[1:4], extra=open(sys.argv[4]).read() if len(sys.argv)>4 else '')
