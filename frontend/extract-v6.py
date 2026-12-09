"""Extract v6a reference content into React sections and static assets."""
from pathlib import Path
from bs4 import BeautifulSoup
import base64, json, re, ast

root = Path(__file__).parent
soup = BeautifulSoup((root.parent / 'inner-lab-v6a 1.html').read_text(encoding='utf-8'), 'html.parser')
scripts = [x.get_text() for x in soup.find_all('script')]
target = root/'src/modules/v6'
target.mkdir(parents=True, exist_ok=True)
assets = root/'public/lesson-assets'
assets.mkdir(parents=True, exist_ok=True)
asset_json = re.search(r'const lessonAssets=(\{.*?\});', scripts[1], re.S).group(1)
for name, uri in json.loads(asset_json).items():
    (assets/(name+'.webp')).write_bytes(base64.b64decode(uri.split(',',1)[1]))

def array_value(script, name):
    match = re.search(r'\bconst\s+'+re.escape(name)+r'\s*=\s*\[', script)
    if not match: raise ValueError(name)
    start=match.end()-1; depth=0; quote=None; escaped=False
    for index in range(start,len(script)):
        ch=script[index]
        if quote:
            if escaped: escaped=False
            elif ch=='\\': escaped=True
            elif ch==quote: quote=None
        elif ch in "'\"`": quote=ch
        elif ch=='[': depth+=1
        elif ch==']':
            depth-=1
            if depth==0: return script[start:index+1]
    raise ValueError('unclosed '+name)

values=[]
for script, names in [(scripts[1],['handbookExercises','challengeData','prompts','practiceIntro','motivation','dims','scenarios']), (scripts[2],['IL6_STAGES','IL6_PILLARS','IL6_CROSSROADS','IL6_ROUTES'])]:
    for name in names: values.append('export const '+name+' = '+array_value(script,name)+';')
(target/'data.js').write_text('\n\n'.join(values)+'\n',encoding='utf-8')
(root/'src/styles/site.css').write_text(soup.style.get_text(),encoding='utf-8')

def convert(tag):
    for table in tag.select('table'):
        rows=table.find_all('tr', recursive=False)
        if rows:
            body=soup.new_tag('tbody')
            rows[0].insert_before(body)
            for row in rows: body.append(row.extract())
    for el in tag.select('img[data-asset]'):
        el['src']='ASSET_'+el['data-asset']
    for el in tag.select('[onclick]'):
        call=el['onclick']
        if call.startswith('lead('): el['data-react-action']='LEAD'+json.dumps(ast.literal_eval(call[5:-1]),ensure_ascii=False)
        elif call=='quiz()': el['data-react-action']='QUIZ'
        elif call.startswith('resource('): el['data-react-action']='RESOURCE'+json.dumps(ast.literal_eval('('+call[9:-1]+')'),ensure_ascii=False)
        elif re.fullmatch(r'(openLesson|completeLesson|openPractice|il6OpenRoute)\(\d+\)',call):
            name,num=re.fullmatch(r'(\w+)\((\d+)\)',call).groups(); el['data-react-action']='ACTION'+name+':'+num
        elif call in ['openDecision()','openReflection()','resetProgress()','il6Reset()']:
            el['data-react-action']='ACTION'+call[:-2]+':0'
        else: raise ValueError('Unhandled action '+call)
        del el['onclick']
    s=str(tag)
    s=re.sub(r" data-react-action='LEAD([^']*)'",lambda m:' onClick={() => openLead('+m.group(1)+')}',s)
    s=re.sub(r" data-react-action='RESOURCE([^']*)'",lambda m:' onClick={() => openResource(...'+m.group(1)+')}',s)
    s=s.replace(' data-react-action="QUIZ"',' onClick={openQuiz}')
    s=re.sub(r' data-react-action="ACTION(\w+):(\d+)"',lambda m:" onClick={() => action('"+m.group(1)+"', "+m.group(2)+')}',s)
    for a,b in [('class=', 'className='),('tabindex=', 'tabIndex='),('viewbox=', 'viewBox='),('stroke-width=', 'strokeWidth='),('stroke-linecap=', 'strokeLinecap='),('stroke-linejoin=', 'strokeLinejoin='),('for=', 'htmlFor=')]: s=s.replace(a,b)
    s=re.sub(r' src="ASSET_(rId\d+)"',lambda m:' src={assetUrl("'+m.group(1)+'")}',s)
    s=re.sub(r' style="([^"]*)"',lambda m:' style={{'+','.join(re.sub(r'-([a-z])',lambda z:z.group(1).upper(),p.split(':',1)[0].strip())+':'+json.dumps(p.split(':',1)[1].strip()) for p in m.group(1).split(';') if ':' in p)+'}}',s)
    s=s.replace(' open=""',' open').replace(' hidden=""',' hidden')
    s=re.sub(r'<(br|hr)(\s*)/?>',r'<\1 />',s)
    return s

def placeholder(name): return soup.new_tag('reactplaceholder',attrs={'data-component':name})

for index, exercise in enumerate(json.loads(array_value(scripts[1],'handbookExercises'))):
    fragment=BeautifulSoup('<div>'+exercise['body']+'</div>','html.parser').div
    body=convert(fragment)
    asset_import = "import { assetUrl } from './assetUrl';\n" if 'assetUrl(' in body else ''
    (target/f'Workbook{index}.jsx').write_text(asset_import+'export default function Workbook'+str(index)+'() { return ('+body+'); }\n',encoding='utf-8')

main=soup.main.find_all(recursive=False)
for t in soup.select('template[id^=lesson-template-]'):
    idx=int(t['id'].split('-')[-1]); wrapper=soup.new_tag('div');
    for child in list(t.contents): wrapper.append(child)
    body=convert(wrapper)
    body=re.sub(r"<button onClick=\{\(\) => action\('completeLesson', (\d+)\)\}>.*?</button>",lambda m:'<LessonCompletion id={'+m.group(1)+'} />',body)
    (target/f'Lesson{idx}.jsx').write_text("import { useLearning } from './LearningContext';\nimport { LessonCompletion } from './LearningSections';\nimport { assetUrl } from './assetUrl';\nexport default function Lesson"+str(idx)+"() { const { action } = useLearning(); return ("+body+"); }\n",encoding='utf-8')
    t.decompose()

custom = {6:'Atlas',10:'Crossroads',11:'Scenario',13:'Challenge',14:'Visuals',16:'Progress'}
imports=[];views=[]
for i, tag in enumerate(main):
    name='V6Section'+str(i+1); extras=[]
    if i in custom:
        comp=custom[i]; s='<'+comp+' />'; extras.append("import { "+comp+" } from './LearningSections';")
    else:
        if i==1:
            for id,comp in [('il6Routes','RouteButtons'),('il6RouteDetail','RouteDetail'),('il6aInline','PreviewRegistration'),('il6Stages','Stages')]: tag.select_one('#'+id).replace_with(placeholder(comp)); extras.append("import { "+comp+" } from './LearningSections';")
        if i==2:
            tag.select_one('.audience').replace_with(placeholder('Audience'));tag.select_one('#audienceText').decompose();tag.select_one('#painGrid').decompose();extras.append("import Audience from '../Audience';")
        if i==7:
            tag.select_one('.lesson-tools').replace_with(placeholder('Lessons'));tag.select_one('#lessonGrid').decompose();tag.select_one('#lessonEmpty').decompose();extras.append("import { Lessons } from './LearningSections';")
            tag.select_one('#lessonCount').replace_with(placeholder('LessonCount'));extras.append("import { LessonCount } from './LearningSections';")
        if i==8: tag.select_one('#il6aInline2').replace_with(placeholder('PreviewRegistration'));extras.append("import { PreviewRegistration } from './LearningSections';")
        if i==9:
            tag.select_one('#practiceCount').replace_with(placeholder('PracticeCount'));extras.append("import { PracticeCount } from './LearningSections';")
            tag.select_one('.grid').replace_with(placeholder('PracticeCards'));extras.append("import { PracticeCards } from './LearningSections';")
        if i==17:
            tag.select_one('details').replace_with(placeholder('MediaPreview'));extras.append("import MediaPreview from '../MediaPreview';")
        if i==22:
            tag.select_one('.actions').replace_with(placeholder('Curriculum'));tag.select_one('#planSummary').decompose();tag.select_one('#modules').decompose();extras.append("import Curriculum from '../Curriculum';")
        for slot in tag.select('.media-slot'):
            node=placeholder('MediaSlot');node['data-slot']=slot.get('id');node.string=slot.get_text();slot.replace_with(node)
            if "import MediaSlot from '../MediaSlot';" not in extras: extras.append("import MediaSlot from '../MediaSlot';")
        s=convert(tag)
        s=re.sub(r'<reactplaceholder data-component="MediaSlot" data-slot="([^"]+)">(.*?)</reactplaceholder>',lambda m:'<MediaSlot slot="'+m.group(1)+'">'+m.group(2)+'</MediaSlot>',s,flags=re.S)
        s=re.sub(r'<reactplaceholder data-component="([^"]+)"></reactplaceholder>',lambda m:'<'+m.group(1)+' />',s)
        used=[x for x in ['openLead','openQuiz','openResource'] if x in s]
        if used: extras.append("import { useDialog } from '../../components/DialogContext';")
        if 'action(' in s: extras.append("import { useLearning } from './LearningContext';")
        if 'assetUrl(' in s: extras.append("import { assetUrl } from './assetUrl';")
    used=[x for x in ['openLead','openQuiz','openResource'] if x in s]
    declarations=('const { '+', '.join(used)+' } = useDialog();' if used else '')+('const { action } = useLearning();' if 'action(' in s else '')
    (target/(name+'.jsx')).write_text('\n'.join(extras)+'\nexport default function '+name+'() { '+declarations+' return ('+s+'); }\n',encoding='utf-8')
    imports.append("import "+name+" from './"+name+"';");views.append('<'+name+' />')
(target/'V6Content.jsx').write_text('\n'.join(imports)+'\nexport default function V6Content() { return <main>'+''.join(views)+'</main>; }\n',encoding='utf-8')

visuals=[]
for item in main[14].select('.visual-tile'):
    visuals.append({'title':item.h3.get_text(),'asset':item.img['data-asset']})
(target/'visualData.js').write_text('export const visuals = '+json.dumps(visuals,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
original = BeautifulSoup((root.parent / 'inner-lab-v6a 1.html').read_text(encoding='utf-8'), 'html.parser')
cards=[]
for card in original.select('#lessons .lesson-card'):
    cards.append({'title':card.h3.get_text(), 'description':card.select_one('.lesson-card-body > p').get_text(), 'category':card.select_one('.eyebrow').get_text(), 'asset':card.img['data-asset']})
(target/'lessonCards.js').write_text('export const lessonCards = '+json.dumps(cards,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
