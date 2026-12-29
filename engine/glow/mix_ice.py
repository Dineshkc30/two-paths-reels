from sound import *
mus=music();fx=np.zeros(N)
wind=bp(rg.normal(size=N),200,1100);fx+=wind*(.045+.03*np.sin(2*np.pi*T/5))
def crack(g=1):
    t=tt(.5);x=np.zeros(len(t))
    for j in range(9):
        i=int(rg.random()*.22*SR);y=bp(rg.normal(size=2400),900,9000)*np.exp(-np.arange(2400)/260);x[i:i+2400]+=y*(1-j*.08)
    return x*1.3+thud(60,.5)[:len(t)]
add(fx,crack(),.16,.9);add(fx,crack(),1.35,.45)
for a in(5,8,10.5):add(fx,crack(),a,.16)
for a in(4.05,4.22,4.39,4.56):add(fx,tick(),a,.6)
add(fx,whoosh(.6),4.72,.7);add(fx,thud(70,.5),5.35,.8);add(fx,splash(.3),5.36,.12)
for j,q in enumerate((72,76,79)):add(fx,bell(m(q),1.1),6.9+j*.1,.2)
for j,q in enumerate((76,79,84,88)):add(fx,bell(m(q),1.3),7.8+j*.12,.17)
add(fx,crack(),10.35,.2)
for j,q in enumerate((79,83,86,91,95)):add(fx,bell(m(q),1.2),10.5+j*.12,.2)
finale(fx);save('ice',mus,fx)
