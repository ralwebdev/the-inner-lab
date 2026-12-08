from bs4 import BeautifulSoup
from pathlib import Path
import re, ast, json

root = Path(__file__).parent
source = (root.parent/'original/inner-lab-v2.html').read_text(encoding='utf-8')
soup = BeautifulSoup(source, 'html.parser')
(root/'src/styles/site.css').write_text(soup.style.string, encoding='utf-8')
script = soup.script.string
module_text = re.search(r'const modules\s*=\s*(\[.*?\]);\s*document', script).group(1)
modules = ast.literal_eval(module_text)
(root/'src/modules/curriculumData.js').write_text('export const modules = '+json.dumps(modules, ensure_ascii=False, indent=2)+';\n', encoding='utf-8')

def jsx(tag):
    for element in tag.select('[onclick]'):
        call = element['onclick']
        if call.startswith('lead('):
            value = ast.literal_eval(call[5:-1])
            element['data-action'] = 'LEAD'+json.dumps(value, ensure_ascii=False)
        elif call == 'quiz()': element['data-action'] = 'QUIZ'
        elif call.startswith('resource('):
            args = ast.literal_eval('('+call[9:-1]+')')
            element['data-action'] = 'RESOURCE'+json.dumps(args, ensure_ascii=False)
        del element['onclick']
    s = str(tag)
    s = re.sub(r" data-action='LEAD([^']*)'", lambda m: ' onClick={() => openLead('+m.group(1)+')}', s)
    s = re.sub(r" data-action='RESOURCE([^']*)'", lambda m: ' onClick={() => openResource(...'+m.group(1)+')}', s)
    s = re.sub(r' data-action="LEAD([^\"]*(?:&quot;[^\"]*)*)"', lambda m: ' onClick={() => openLead('+m.group(1).replace('&quot;', "'")+')}', s)
    s = s.replace(' data-action="QUIZ"', ' onClick={openQuiz}')
    s = re.sub(r' data-action="RESOURCE([^"]*)"', lambda m: ' onClick={() => openResource(...'+m.group(1).replace('&quot;', "'")+')}', s)
    s = s.replace('class=', 'className=').replace('tabindex=', 'tabIndex=').replace('viewbox=', 'viewBox=').replace('stroke-width=', 'strokeWidth=')
    s = s.replace('style="color:var(--accent)"', "style={{color:'var(--accent)'}}").replace('style="margin-top:18px"', "style={{marginTop:18}}")
    s = s.replace(' open=""', ' open')
    s = s.replace('<br>', '<br />').replace('<br/>', '<br />')
    return s

children = [x for x in soup.main.children if getattr(x, 'name', None)]
imports=[]; views=[]
for i, tag in enumerate(children):
    name='Section'+str(i+1)
    if tag.select_one('#curriculum'):
        s = jsx(tag)
        s = re.sub(r'<div className="actions">.*?</div>\s*<div id="modules"></div>', '<Curriculum />', s, flags=re.S)
        extra="import Curriculum from './Curriculum';\n"
    else:
        s=jsx(tag); extra=''
    code = "import { useDialog } from '../components/DialogContext';\n"+extra+f"export default function {name}() {{\n  const {{ openLead, openQuiz, openResource }} = useDialog();\n  return (\n{s}\n  );\n}}\n"
    # Only destructure actions used by this section.
    used=[x for x in ['openLead','openQuiz','openResource'] if x in s]
    if used: code=code.replace('openLead, openQuiz, openResource', ', '.join(used))
    else: code=code.replace("import { useDialog } from '../components/DialogContext';\n", '').replace('  const { openLead, openQuiz, openResource } = useDialog();\n', '')
    (root/f'src/modules/{name}.jsx').write_text(code,encoding='utf-8')
    imports.append(f"import {name} from './{name}';")
    views.append(f'<{name} />')
(root/'src/modules/HomeContent.jsx').write_text('\n'.join(imports)+'\nexport default function HomeContent() { return <main>'+''.join(views)+'</main>; }\n',encoding='utf-8')
