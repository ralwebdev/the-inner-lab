"""Extract static v4 sections and data; interactive areas remain React components."""
from bs4 import BeautifulSoup
from pathlib import Path
import ast, json, re

root = Path(__file__).parent
soup = BeautifulSoup((root.parent / 'inner-lab-v4.html').read_text(encoding='utf-8'), 'html.parser')
script = soup.script.get_text()
modules = json.loads(re.search(r'const modules=(\[.*?\]);function renderModules', script, re.S).group(1))
audiences = json.loads(re.search(r'const audienceData\s*=\s*(\[.*?\]);\s*function audience', script, re.S).group(1))
(root/'src/modules/curriculumData.js').write_text('export const modules = '+json.dumps(modules, ensure_ascii=False, indent=2)+';\n', encoding='utf-8')
(root/'src/modules/audienceData.js').write_text('export const audienceData = '+json.dumps(audiences, ensure_ascii=False, indent=2)+';\n', encoding='utf-8')
(root/'src/styles/site.css').write_text(soup.style.get_text(), encoding='utf-8')

def jsx(tag):
    for el in tag.select('[onclick]'):
        call = el['onclick']
        if call.startswith('lead('): el['data-action'] = 'LEAD'+json.dumps(ast.literal_eval(call[5:-1]), ensure_ascii=False)
        elif call == 'quiz()': el['data-action'] = 'QUIZ'
        elif call.startswith('resource('): el['data-action'] = 'RESOURCE'+json.dumps(ast.literal_eval('('+call[9:-1]+')'), ensure_ascii=False)
        else: raise ValueError('Unhandled action: '+call)
        del el['onclick']
    s = str(tag)
    s = re.sub(r" data-action='LEAD([^']*)'", lambda m: ' onClick={() => openLead('+m.group(1)+')}', s)
    s = re.sub(r" data-action='RESOURCE([^']*)'", lambda m: ' onClick={() => openResource(...'+m.group(1)+')}', s)
    s = s.replace(' data-action="QUIZ"', ' onClick={openQuiz}')
    for a,b in [('class=', 'className='), ('tabindex=', 'tabIndex='), ('viewbox=', 'viewBox='), ('stroke-width=', 'strokeWidth=')]: s=s.replace(a,b)
    s=s.replace('style="margin-top:18px"', 'style={{marginTop:18}}').replace(' open=""', ' open')
    s=re.sub(r'<(br|hr)(\s*)/?>', r'<\1 />', s)
    return s

imports=[]; views=[]
for i, tag in enumerate(soup.main.find_all(recursive=False), 1):
    name='Section'+str(i); extra=[]
    if tag.select_one('#painGrid'):
        tag.select_one('.audience').replace_with(soup.new_tag('AudiencePlaceholder'))
        tag.select_one('#audienceText').decompose(); tag.select_one('#painGrid').decompose()
        extra.append("import Audience from './Audience';")
    if tag.select_one('#modules'):
        tag.select_one('.actions').replace_with(soup.new_tag('CurriculumPlaceholder'))
        tag.select_one('#planSummary').decompose(); tag.select_one('#modules').decompose()
        extra.append("import Curriculum from './Curriculum';")
    if tag.get('id') == 'media':
        tag.select_one('details').replace_with(soup.new_tag('MediaPreviewPlaceholder'))
        extra.extend(["import MediaPreview from './MediaPreview';", "import MediaSlot from './MediaSlot';"])
    for slot in tag.select('.media-slot'):
        node=soup.new_tag('MediaSlotPlaceholder'); node['data-slot']=slot.get('id'); node.string=slot.get_text(); slot.replace_with(node)
        if "import MediaSlot from './MediaSlot';" not in extra: extra.append("import MediaSlot from './MediaSlot';")
    s=jsx(tag)
    s=re.sub(r'<audienceplaceholder></audienceplaceholder>', '<Audience />', s, flags=re.I)
    s=re.sub(r'<curriculumplaceholder></curriculumplaceholder>', '<Curriculum />', s, flags=re.I)
    s=re.sub(r'<mediapreviewplaceholder></mediapreviewplaceholder>', '<MediaPreview />', s, flags=re.I)
    s=re.sub(r'<mediaslotplaceholder data-slot="([^"]+)">(.*?)</mediaslotplaceholder>', lambda m: '<MediaSlot slot="'+m.group(1)+'">'+m.group(2)+'</MediaSlot>', s, flags=re.I|re.S)
    used=[x for x in ['openLead','openQuiz','openResource'] if x in s]
    if used: extra.insert(0,"import { useDialog } from '../components/DialogContext';")
    declaration='  const { '+', '.join(used)+' } = useDialog();\n' if used else ''
    (root/f'src/modules/{name}.jsx').write_text('\n'.join(extra)+f'\nexport default function {name}() {{\n'+declaration+'  return (\n'+s+'\n  );\n}\n', encoding='utf-8')
    imports.append(f"import {name} from './{name}';"); views.append(f'<{name} />')
(root/'src/modules/HomeContent.jsx').write_text('\n'.join(imports)+"\nimport { MediaProvider } from './MediaContext';\nexport default function HomeContent() { return <MediaProvider><main>"+''.join(views)+'</main></MediaProvider>; }\n',encoding='utf-8')
