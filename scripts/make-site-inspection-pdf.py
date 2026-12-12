"""Build the fixed fictional PDF from the same data used by the website demo."""
import json
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor as C, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit

root=Path(__file__).resolve().parent.parent
data=json.loads((root/'content/site-inspection-demo.json').read_text())
rows=data['findings']
out=root/'public/brand/cases/sample-site-inspection.pdf'
c=canvas.Canvas(str(out),pagesize=A4,pageCompression=1,invariant=1)
c.setTitle('Sample Shopping Centre Inspection | DEMO-SR-002')
c.setSubject('Fictional shopping centre walkthrough and action register')
W,H=A4
N=C('#112C4A'); BLUE=C('#155797'); TEAL=C('#007568'); LIGHT=C('#E7F6F4')
INK=C('#1C334A'); SL=C('#486174'); LINE=C('#CEDCE7'); TINT=C('#F1F6FA')
X=44; R=W-44; WIDTH=R-X

def box(x,y,w,h,fill,stroke=None):
    c.setFillColor(fill)
    if stroke: c.setStrokeColor(stroke)
    c.rect(x,H-y-h,w,h,stroke=bool(stroke),fill=1)

def string(x,y,t,size=10,color=INK,bold=False,right=False,limit=None):
    f='Helvetica-Bold' if bold else 'Helvetica'
    if limit is not None: assert c.stringWidth(t,f,size)<=limit,(t,limit)
    c.setFont(f,size); c.setFillColor(color)
    (c.drawRightString if right else c.drawString)(x,H-y,t)

def para(x,y,text,w,size=10,leading=14,color=INK,bold=False,maxlines=None):
    font='Helvetica-Bold' if bold else 'Helvetica'
    lines=simpleSplit(text,font,size,w)
    if maxlines: assert len(lines)<=maxlines,(len(lines),text)
    for i,line in enumerate(lines): string(x,y+i*leading,line,size,color,bold,limit=w)
    return y+len(lines)*leading

def rule(y):
    c.setStrokeColor(LINE); c.setLineWidth(.65); c.line(X,H-y,R,H-y)

def footer(page):
    rule(787)
    string(X,808,'FICTIONAL DATA  /  NOT A CLIENT OR COMPLIANCE RECORD',8,SL,True)
    string(R,808,f'DEMO-SR-002  /  {page} OF 3',8,SL,True,right=True)
    c.showPage()

def inner(kicker,title,sub):
    box(0,0,W,8,TEAL)
    string(X,48,kicker,9,TEAL,True)
    string(X,82,title,26,N,True)
    string(X,104,sub,10,SL)
    rule(123)

def detail(a,y):
    box(X,y,WIDTH,23,TINT)
    box(X,y,3,23,TEAL if a['id'] in {'H01','H04','H05'} else BLUE)
    string(X+11,y+15,a['id'],9,TEAL,True)
    string(X+46,y+15,a['title'],11,N,True,limit=WIDTH-95)
    string(R-10,y+15,'OPEN',8,BLUE,True,right=True)
    string(X+11,y+38,a['area'],9.2,SL,True,limit=WIDTH-22)
    para(X+11,y+55,a['next'],WIDTH-22,9.5,12,maxlines=2)
    string(X+11,y+82,'Suggested owner: '+a['owner'],8.6,INK,True,limit=215)
    string(X+223,y+82,'Due: '+a['due'],8.6,INK,True,limit=WIDTH-232)
    para(X+11,y+99,'Close-out check: '+a['evidence'],WIDTH-22,8.6,11,SL,maxlines=1)
    rule(y+110)

box(0,0,W,179,N); box(0,0,W,8,TEAL)
string(X,43,'RETAIL OPERATIONS  /  FIELD INSPECTION',9,C('#81E4D8'),True)
string(X,83,'Shopping centre',33,white,True)
string(X,120,'site inspection',33,white,True)
string(X,148,'DEMO-SR-002  /  Approved sample for follow-up',11,C('#D1E2F2'))
box(R-104,44,104,57,white)  # intentionally blank company-logo space

box(X,198,WIDTH,63,LIGHT)
for offset,k,v in [(13,'SOURCE','Voice note DEMO-VOICE-01'),(194,'INSPECTION','Fictional shopping centre'),(385,'ACTIONS','09 open')]:
    string(X+offset,220,k,8.4,TEAL,True)
    string(X+offset,242,v,10,N,True)
string(X,292,'Hand over first',17,N,True)
para(X,315,'Address the spill and blocked fire exit immediately. Redirect the delivery vehicle to the loading area, and secure the entrance mat before the afternoon rush.',WIDTH,10.4,15,maxlines=2)
string(X,372,'Action register',17,N,True)
string(X,389,'Timing is taken from the voice note. Unspecified dates stay unconfirmed.',9.2,SL)
box(X,402,WIDTH,25,BLUE)
for x,t in [(X+11,'REF'),(X+46,'FINDING'),(X+235,'SUGGESTED OWNER'),(X+366,'WHEN')]:
    string(x,418,t,8,white,True)
shorts=['Floor spill','Curling entrance mat','Faulty shopfront sign','Obstructed fire exit','Van in customer pick-up bay','Sticking bathroom latch','Basement stair light out','Water bill query','Vacant shop access']
times=['Now; recheck after lunch','Before afternoon rush','To confirm','Now; before shift handover','Now','Log today','To confirm','Before close of business','Before access-list cut-off']
for i,a in enumerate(rows):
    y=427+29*i
    box(X,y,WIDTH,29,TINT if i%2==0 else white)
    string(X+11,y+18,a['id'],8.6,TEAL,True)
    string(X+46,y+18,shorts[i],9.4,N,True,limit=184)
    string(X+235,y+18,a['owner'],8.7,INK,limit=125)
    string(X+366,y+18,times[i],8.7,INK,limit=135)
para(X,718,'Report approval releases the action list for follow-up. It does not confirm that any item was made safe, repaired or closed.',WIDTH,10,14,SL,maxlines=2)
footer(1)

inner('FIELD NOTES  /  CUSTOMER AREAS AND ACCESS','Findings and next actions','Suggested owners are roles, not confirmed assignments. All actions remain open.')
for i in range(5): detail(rows[i],141+123*i)
footer(2)

inner('FIELD NOTES  /  FACILITIES AND FOLLOW-UPS','Findings and close-out','Evidence below describes what to verify. No completion evidence was supplied.')
for i,a in enumerate(rows[5:]): detail(a,141+123*i)
box(X,653,WIDTH,102,LIGHT)
string(X+13,675,'REVIEW AND SOURCE',8.8,TEAL,True)
para(X+13,697,'Prepared from the supplied transcript of the fictional site walk. The demo has no inspection date, named inspector, signatures or verified close-out evidence.',WIDTH-26,9.4,13,maxlines=2)
para(X+13,735,'Review state: sample approved for follow-up. Every action remains open.',WIDTH-26,9.4,13,bold=True,maxlines=1)
footer(3)
c.save()
