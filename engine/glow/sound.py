import subprocess,numpy as np
SR=48000;D=23.6;N=int(D*SR);rg=np.random.default_rng(4);T=np.arange(N)/SR
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(f/hi)**4)*((f/lo)**4/(1+(f/lo)**4)),len(x))
def add(b,x,t,g=1):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
def tt(d):return np.arange(int(d*SR))/SR
def pluck(f,d=.7):
    t=tt(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(5+3.2*k))/k**1.25 for k in range(1,7))*np.minimum(1,t*500)
def bell(f,d=.6):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*7)
def coin(p=1):
    a=np.zeros(int(.5*SR));x=bell(988*p,.09);a[:len(x)]+=x;y=bell(1319*p,.42);i=int(.07*SR);a[i:i+len(y)]+=y[:len(a)-i];return a
def popp(f=420):
    t=tt(.12);return np.sin(2*np.pi*np.cumsum(f*(1+t*9))/SR)*np.exp(-t*28)
def thud(f=60,d=.45):
    t=tt(d);return np.sin(2*np.pi*(f*t+5*(1-np.exp(-t*30))))*np.exp(-t*11)+bp(rg.normal(size=len(t)),150,1800)*np.exp(-t*38)*.9
def tick():
    t=tt(.07);return bp(rg.normal(size=len(t)),500,4200)*np.exp(-t*75)*1.6+np.sin(2*np.pi*230*t)*np.exp(-t*60)*.6
def whoosh(d=.4):
    t=np.linspace(0,1,int(d*SR));return bp(rg.normal(size=len(t)),500,4500)*np.sin(np.pi*t)**2*1.5
def slide(a,b,d):
    t=tt(d);return np.sin(2*np.pi*np.cumsum(a*(b/a)**(t/d))/SR)*np.minimum(1,t*60)*np.minimum(1,(d-t)*30)

m=lambda n:440*2**((n-69)/12)
def pad(ns,d,br=1):
    t=tt(d);e=np.minimum(1,t/1.1)*np.minimum(1,(d-t)/1.1);return sum(np.sin(2*np.pi*m(n)*(1+q)*t+p)/k**1.6*br**(k-1) for n in ns for q in(-.0022,.0024) for k,p in((1,0),(2,.4),(3,.9)))*e
def splash(d=.45):
    t=tt(d);return bp(rg.normal(size=len(t)),700,6000)*np.minimum(1,t*40)*np.exp(-t*9)*1.4
def clang():
    t=tt(.4);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(14+4*j)) for j,f in enumerate((640,1130,1890,2710)))*.35+bp(rg.normal(size=len(t)),300,3000)*np.exp(-t*55)

seqs=[[69,72,76,72,81,76,72,76],[65,69,72,69,77,72,69,72],[62,65,69,65,74,69,65,69],[67,71,74,79,83,79,74,71],[72,76,79,84,88,84,79,76]]
def music(beat=(1.5,12),seqs=seqs):
    mus=np.zeros(N)
    for a,d,ns in((0,5,[45,57,60,64]),(3.9,5,[41,53,57,60]),(7.8,5,[38,50,53,57])):add(mus,pad(ns,d),a,.045)
    for a,d,ns in((11.8,4.2,[43,55,59,62,67]),(15,5.6,[48,55,60,64,67,72]),(19.6,4,[48,55,60,64,67])):add(mus,pad(ns,d,1.25),a,.06)
    i=0
    while i*.3125<22.8:
        t=i*.3125;s=seqs[0 if t<3.9 else 1 if t<7.8 else 2 if t<11.9 else 3 if t<15.1 else 4]
        add(mus,pluck(m(s[i%8]),1.0),t,.13+(.07 if t>12 else 0));i+=1
    b=beat[0]
    while b<beat[1]:
        add(mus,thud(44,.35),b,.42);add(mus,thud(40,.3),b+.2,.24);b+=1.0 if b<5.5 else .72
    for q in np.arange(12.5,22,1.25):add(mus,thud(42,.6),q,.4)
    return mus
def finale(fx):
    r=np.linspace(0,1,int(2.6*SR));add(fx,bp(rg.normal(size=len(r)),500,7000)*r**2.5*.6,12.7,.4);add(fx,thud(46,1.2),15.3,1.0)
    for j,q in enumerate((72,76,79,84,88,91)):add(fx,bell(m(q),1.6),15.3+j*.09,.2)
    add(fx,bell(m(84),1.4),15.95,.25)
    add(fx,whoosh(.45),19.95,.4)
    for a,p in((20.6,420),(20.85,520)):add(fx,popp(p),a,.6)
    add(fx,tick(),21.88,.9);add(fx,bell(m(84),.6),21.92,.34);add(fx,bell(m(88),1.2),22.02,.34)
def save(name,mus,fx):
    x=np.tanh((mus*.95+fx*.62)*.9)*np.clip((D-T)/.7,0,1)
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","aecho=0.8:0.7:60|110:0.16|0.1,loudnorm=I=-14:TP=-1.5:LRA=9","-ar","48000","-ac","2",f"audio/{name}.wav"],input=x.astype(np.float32).tobytes(),check=True)
