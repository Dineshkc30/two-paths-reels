import sys,sound
from sound import *
base=sound.m
fx=None
def N0():return np.zeros(N)
def wind(g=.035):return bp(rg.normal(size=N),200,1100)*(g+.02*np.sin(2*np.pi*T/5))
def chime(a,ns,g=.18,d=.1):
    for j,q in enumerate(ns):add(fx,bell(sound.m(q),1.2),a+j*d,g)
def crunch(d=.16):
    t=tt(d);return bp(rg.normal(size=len(t)),500,3500)*np.sin(np.pi*t/d)
def steps(a,b,p,g=.3):
    for q in np.arange(a,b,p):add(fx,crunch(.11),q,g)
def rainN(a,b,g):return bp(rg.normal(size=N),900,7500)*g*np.clip((T-a)/.4,0,1)*np.clip((b-T)/1,0,1)
def hit(a,g=.6):add(fx,clang(),a,g*.5);add(fx,thud(95,.2),a,g)
def fw(a):add(fx,thud(70,.6),a,.5);add(fx,crunch(.5),a+.04,.25)
def rocks():
    global fx;fx=wind()
    for i in range(16):
        a=1.6+.62*i+.52
        if a<11.6:hit(a,.42+.012*i)
    hit(12.42,1);add(fx,thud(48,1),12.42,.9);add(fx,crunch(.6),12.45,.7);chime(12.8,(76,79,84,88,91))
def newyear():
    global fx;fx=wind(.04)
    for a in(.1,.45,.8,1.15,12.8,13.15,13.5,13.85,14.5,14.85,15.2):fw(a)
    steps(1.7,4.8,.21,.16);steps(1.8,11.9,.475,.42);add(fx,thud(80,.4),6.9,.6);chime(12.4,(76,79,84))
def lantern():
    global fx;fx=wind(.045);add(fx,popp(420),.9,.7);chime(1.0,(79,84),.1);steps(1.7,12,.42,.36)
    for i in range(6):
        a=1.6+(640+i*330-390)/190
        if a<12:add(fx,popp(620),a,.4);add(fx,bell(sound.m(72+[0,2,4,7,9,12][i]),1.3),a+.03,.22)
    add(fx,thud(110,.2),12.6,.5);chime(13.1,(76,79,84,88))
def umbrella():
    global fx;fx=rainN(-1,12.6,.10);steps(.3,12.3,.45,.24)
    for a in(5,7.1,9.2,11.3):chime(a,(79,83),.1)
    add(fx,whoosh(.5),12.55,.5);chime(12.9,(76,79,84,88))
def problem():
    global fx;fx=wind(.03);t=np.zeros(N);n=bp(rg.normal(size=N),60,260)
    fx+=n*(.5*np.clip((T-1.4)/.3,0,1)*np.clip((3-T)/.2,0,1)+.6*np.clip((T-6.3)/.6,0,1)*np.clip((13-T)/.8,0,1))
    for a in(1.7,2.3,2.8):add(fx,thud(85,.25),a,.5)
    steps(3.6,5.6,.35,.35);steps(6.3,12.2,.36,.26);add(fx,thud(60,.6),6.3,.7);chime(6.8,(76,79,84),.15);add(fx,whoosh(.8),12.3,.6);chime(13.2,(76,79,84,88))
def table():
    global fx;fx=N0()
    for a in(.5,1.0,1.4,4.7,6.1,8.4,10.2):add(fx,popp(900),a,.22);add(fx,popp(1150),a+.09,.18)
    for a in(2.65,3.85):add(fx,thud(150,.14),a,.8)
    add(fx,crunch(.25),3.2,.3);chime(3.4,(79,84),.14);chime(6.9,(76,79,84,88),.15);chime(12.6,(76,79,84,88))
def debt():
    global fx;fx=N0()
    for i in range(26):add(fx,coin(1+.014*i),1.7+i*.4+.38,.24)
    add(fx,thud(60,.6),12.1,.6);chime(12.1,(76,79,84,88));steps(12.2,13,.28,.4)
def payday():
    global fx;fx=N0()
    for i in range(12):
        a=1.7+i*.75+.42
        if a<11:add(fx,coin(1+.025*i),a,.3)
    add(fx,thud(52,.9),11,1);add(fx,clang(),11,.5);t=tt(1);add(fx,bp(rg.normal(size=len(t)),2500,9000)*np.exp(-t*2.5),11.05,.5)
    for i in range(8):add(fx,coin(1.1),11.65+i*.08+.5,.2)
    add(fx,whoosh(.5),12.3,.5);chime(12.8,(76,79,84,88));fx+=wind(.03)*np.clip((T-11)/1,0,1)*np.clip((15-T)/2,0,1)
def early():
    global fx;fx=N0()
    for i in range(24):add(fx,coin(1+.02*i),1.6+i*.42+.4,.24)
    for a in(12.4,):add(fx,thud(60,.6),a,.7);chime(a,(76,79,84,88,91))
def seed():
    global fx;fx=wind(.03)
    for i in range(6):
        a=1.6+i*2.1
        if a<12:add(fx,crunch(.22),a+.1,.45);chime(a+.85,(72,69),.1,.12)
    for i in range(7):
        a=1.6+i*1.6+.2
        if a<12.2:t=tt(.9);add(fx,bp(rg.normal(size=len(t)),1500,6000)*np.sin(np.pi*t/.9),a,.12)
    add(fx,popp(700),10.7,.3);add(fx,whoosh(.9),12.4,.6);add(fx,thud(70,.5),12.5,.6);chime(12.8,(76,79,84,88,91))
def seesaw():
    global fx;fx=wind(.03)
    for i in range(12):
        a=1.6+.9*i
        if a<12.6:add(fx,thud(120,.18),a,.5);add(fx,popp(500+40*(i%4)),a+.45,.15)
    for a in(4,6.1,8.2,10.3):chime(a,(79,84),.1)
    add(fx,whoosh(.5),12.4,.5);chime(12.8,(76,79,84,88))
def escalator():
    global fx;fx=bp(rg.normal(size=N),60,300)*.25*np.clip((T-1.4)/.4,0,1)*np.clip((15-T)/1.5,0,1)
    for i in range(26):
        a=1.6+i/25*10.8
        add(fx,tick(),a,.35)
    steps(1.7,12.2,.29,.18)
    add(fx,thud(60,.6),12.4,.7);chime(12.45,(76,79,84,88,91))
def row():
    global fx;fx=wind(.03)+bp(rg.normal(size=N),150,700)*.05
    for i in range(10):
        a=1.6+i*1.05+.1
        if a<12.2:add(fx,splash(.4),a,.35);add(fx,popp(300),a+.02,.12)
    t=tt(2.5);add(fx,bp(rg.normal(size=len(t)),300,2500)*np.sin(np.pi*t/2.5),6.4,.25)
    add(fx,thud(80,.4),12.4,.6);steps(12.9,13.6,.25,.3);chime(12.9,(76,79,84,88))
def lights():
    global fx;fx=wind(.025)
    for i in range(24):
        a=1.9+i*.43
        add(fx,bell(sound.m(84+[0,4,7,12][i%4]),.5),a+.4,.12)
    add(fx,whoosh(.7),6.9,.4);add(fx,thud(60,.8),7.6,.9);add(fx,crunch(.9),7.62,.4)
    for a in(7.85,8.05):add(fx,thud(70,.4),a,.5)
    steps(9.6,12.2,.45,.2);chime(12.45,(76,79,84,88,91))
def pension():
    global fx;fx=N0()
    for i in range(24):
        a=1.75+i*.44
        if a<12:add(fx,coin(1+.01*i),a+.36,.2);add(fx,coin(1.2+.01*i),a+.44,.14);add(fx,coin(1.5),a+.46,.08)
    add(fx,thud(60,.6),12.4,.7);chime(12.45,(76,79,84,88,91))
stepfx=steps
def steps():
    global fx;fx=wind(.03)
    for i in range(15):
        a=1.9+i*.68+.45
        add(fx,thud(110,.2),a,.45);add(fx,crunch(.12),a+.01,.2)
    for i in range(10):
        a=2.4+i*1.0
        if a<11.8:add(fx,whoosh(.25),a,.18);add(fx,thud(85,.22),a+.5,.35)
    stepfx(12.2,14.6,.3,.3);add(fx,thud(70,.4),14.6,.5);chime(14.6,(76,79,84,88))
def pace():
    global fx;fx=wind(.03);stepfx(0,12.2,.42,.22)
    for a in(3.2,4.25,5.3,6.35,7.4,8.45,9.5,10.55,11.6):chime(a,(79,83),.1,.08)
    t=tt(1.5);add(fx,slide(520,330,1.5)*.5,10.4,.12);chime(12.6,(76,79,84,88,91))
def hook():
    global fx;fx=wind(.03);add(fx,slide(900,500,1.2),0.1,.08)
    for i in range(5):add(fx,coin(1+.03*i),1.9+i*.45+.38,.3)
    for i in range(4):add(fx,coin(1.4),1.9+.45*4+.4+(i+1)*1.6,.18)
    add(fx,popp(900),2.25,.4);add(fx,tick(),2.3,.6)
    add(fx,whoosh(.5),12.3,.6);add(fx,slide(700,180,1.1),12.4,.25);add(fx,thud(60,.6),12.9,.5);chime(13,(76,79,84,88))
def puzzle():
    global fx;fx=wind(.03)
    for i in range(20):
        a=1.9+i*.5+.45
        add(fx,popp(760+20*(i%5)),a,.28);add(fx,tick(),a+.01,.35)
    add(fx,popp(500),9.62,.5);add(fx,crunch(.6),9.75,.45)
    for j in range(8):add(fx,tick(),9.8+j*.07,.25)
    add(fx,whoosh(.5),12.0,.45);chime(12.2,(76,79,84,88,91))
def backpack():
    global fx;fx=wind(.03);stepfx(.1,11.3,.42,.2)
    for i in range(7):
        a=2.0+i*1.35
        add(fx,thud(90,.25),a+.5,.55);add(fx,crunch(.12),a+.5,.2);chime(a+.5,(79,84),.1,.1);add(fx,bell(sound.m(88),.9),a+1.4,.1)
    add(fx,thud(70,.4),12.3,.4);chime(12.6,(76,79,84,88,91))
def strings():
    global fx;fx=wind(.025)
    for i in range(4):
        for j in range(16):
            a=.3+i*.22+j*.72
            if a>12.1:break
            add(fx,coin(1.5+.05*i),a+.75,.08)
    for i in range(4):
        a=2.1+i*.42;add(fx,tick(),a,.8);add(fx,popp(1500),a+.02,.35);add(fx,whoosh(.3),a+.05,.2)
    for i in range(20):add(fx,coin(1+.02*i),1.6+(i*3+3)/60*10.4,.22)
    add(fx,thud(60,.6),12.3,.6);chime(12.4,(76,79,84,88,91))
def candle():
    global fx;fx=wind(.02);t=tt(.5);add(fx,bp(rg.normal(size=len(t)),800,5000)*np.exp(-t*8),1.6,.35);add(fx,popp(500),1.62,.3)
    for i in range(int((7.6-1.6)*2.3)):add(fx,whoosh(.2),1.6+(i+.6)/2.3,.12)
    for i in range(int((12.3-1.6)*1.55)):add(fx,whoosh(.2),1.6+(i+.6)/1.55,.1)
    t=tt(.8);add(fx,bp(rg.normal(size=len(t)),300,2000)*np.exp(-t*4),7.6,.4);add(fx,thud(70,.4),8.2,.35)
    chime(12.4,(76,79,84,88,91))
def cans():
    global fx;fx=wind(.025)
    for i in range(22):
        a=1.9+i*.42+.9
        if a<11:add(fx,tick(),a,.3);add(fx,popp(300),a,.12)
    for i in range(5):
        a=1.9+i*2.05
        if a<12:add(fx,popp(700),a+.4,.2);chime(a+1.1,(79,84),.1,.1)
    add(fx,clang(),11.1,.6);add(fx,whoosh(.4),11.15,.4);add(fx,thud(90,.3),12.35,.4);chime(12.6,(76,79,84,88,91))
def phone():
    global fx;fx=N0()
    for u in(5.2,8.8):
        add(fx,whoosh(.5),u,.35)
        for j in range(10):add(fx,coin(1+.02*j),u+.45+j*.02,.08)
        add(fx,bell(sound.m(91),.6),u+.2,.2);add(fx,thud(110,.2),u+.9,.35);chime(u+.1,(79,84),.1,.1)
    add(fx,thud(60,.6),12.4,.6);chime(12.45,(76,79,84,88,91));add(fx,popp(800),13,.3)
KEY=dict(rocks=-2,newyear=2,lantern=-4,umbrella=0,problem=-3,table=3,debt=-5,payday=1,early=-1,seed=2,seesaw=0,escalator=-2,row=2,lights=-3,pension=1,steps=-2,pace=3,hook=0,puzzle=1,backpack=-2,strings=-1,candle=1,cans=-3,phone=2)
O=[[0,1,2,3,4,5,6,7],[0,2,1,3,2,4,3,5],[4,3,2,1,0,1,2,3],[0,3,2,4,1,3,2,5]]
if __name__=='__main__':
    for i,n in enumerate(sys.argv[1:]or KEY):
        k=KEY[n];sound.m=lambda q,k=k:base(q+k)
        o=O[list(KEY).index(n)%4];sq=[[s[j]for j in o]for s in seqs]
        mus=music(seqs=sq);globals()[n]();finale(fx);save(n,mus,fx);print('ok',n)
