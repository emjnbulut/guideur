// SI units. Body x forward, y left. Rear-right, rear-left, front-right, front-left.
export const Hz=500, dt=1/Hz;
// Task 6 design points, SI. 240 kg car + 75 kg driver, 46% static front.
// Estimate Iz with a 0.67 m yaw radius of gyration (mass concentrated
// between the axles). Geometry and rolling radius come from components.json.
const M=315, G=9.81, H=.28;
// Team downforce datum (640 N at 15.6 m/s), assumed 45% front, Task 5 drag.
const rho=1.225, ClA=2*640/(rho*15.6**2), CdA=1.2;
// Assumed 4.5:1 rack (±112.5° at the hands), independent 9:1 reductions.
const ratio=4.5, lock=25*Math.PI/180, gear=9;
// One car's own numbers. The defaults are the car above; the race gives each car its own.
// on = share of downforce at the front, awd = share of drive torque at the front, torque and motor = Nm and W of one rear motor.
const SPEC={mass:M,front:.46,ClA,CdA,on:.45,power:80000,torque:37,motor:52000,gear,awd:0};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const approach=(a,b,d)=>a+clamp(b-a,-d,d);

// Pacejka pure-slip curves. D is the load-sensitive peak force in N.
// Task 6 illustrative 10-inch slick fit, peaks at κ=.119, α=8.0° F / 8.6° R.
// These are representative curves, not measured tyre data.
function magic(s,B,C,D,E) {
  const z=B*s;
  return D*Math.sin(C*Math.atan(z-E*(z-Math.atan(z))));
}
const longitudinal=(s,D)=>magic(s,14.5,1.56,D,.22);
const lateral=(s,D,front)=>magic(s,front?11.4:14.5,front?1.50:1.33,D,-.25);

// Shared by the browser and the manoeuvre tests. Inputs here are hand/pedal
// commands. Vehicle.step also accepts unfiltered commands from a test or pilot.
export class Driver {
  gas=0;
  brake=0;
  steer=0;
  update(u,gas,brake,steer,analog=false) {
    this.gas=approach(this.gas,gas,dt*(gas>this.gas?2.9:8));
    this.brake=approach(this.brake,brake,dt*(brake>this.brake?9:7));
    // Approximate lock needed for a 1.6 g bend + tyre compliance.
    const gain=Math.min(1,(Math.atan(26/(u*u+4))+.024)/lock);
    const demand=steer*(analog?gain+(1-gain)*steer**4:gain);
    const returning=this.steer*(demand-this.steer)<0;
    const rate=(returning?4.8:2.8)*Math.sqrt(gain);
    this.steer=approach(this.steer,demand,rate*dt);
    return this;
  }
}

export class Vehicle {
  constructor({wheelbase,track,wheel_radius},event=()=>{},spec={}) {
    const P=this.spec={...SPEC,...spec};
    this.Iz=P.mass*.67**2;
    this.air=1; // share of clean-air drag, lower in a slipstream
    this.L=wheelbase;
    this.rear=P.front*wheelbase;
    this.track=track;
    this.radius=wheel_radius;
    this.steeringRatio=ratio;
    this.event=event;
    this.wheels=[-1,1,-1,1].map((side,i)=>({side,y:side*track/2,
      x:(i<2?0:wheelbase)-this.rear,front:i>=2,heat:0,angle:0,drive:0,mu:1,share:i<2?1-P.awd:P.awd,
      inertia:.7+(i<2||P.awd?.0075*P.gear**2:0)})); // wheel + reflected rotor (kg m²)
    this.settings={tc:true,tv:true,regen:true,limit:true};
    Object.assign(this,{lv:false,airs:false,ready:false,charging:false,dc:0,ticks:0,
      pack:392,soc:.82,temp:30,energy:0,current:0,power:0,average:0,maxAverage:0,
      violation:false,peak:0,top:0,launch:null,gas:0,brake:0,apps1:0,apps2:0,
      cut:false,bad:0,hot:0, overlap:0,bspd:0,drift:false,stuck:false,locks:new Set()});
    this.history=new Float64Array(Hz/2);
    this.place({x:0,y:0,a:0});
  }
  get sdc(){return this.lv && !this.bspd && !this.locks.size;}
  get red(){return this.dc>60;}
  get fault(){return [...this.locks][0] || (this.bspd?'BSPD':this.cut?'APPS':'');}
  place({x,y,a}) {
    Object.assign(this,{x,y,a,u:0,v:0,yaw:0,ax:0,ay:0,steer:0,slip:0});
    for(const w of this.wheels) Object.assign(w,{omega:0,k:0,alpha:0,fy:0});
  }
  disconnect() {
    if(this.ready) this.event('Sürüş izni kaldırıldı','EV4.11.8');
    if(this.airs) this.event('Akü kontaktörleri açıldı','EV6.1.5','clack');
    this.charging=this.airs=this.ready=this.stuck=false;
    this.power=this.current=this.overlap=0;
  }
  low() {
    this.lv=!this.lv;
    if(!this.lv) {
      this.disconnect();
      this.bspd=0;
    }
    this.event(this.lv?'Alçak gerilim açık':'Alçak gerilim kapalı','EV4.11.4');
  }
  charge() {
    if(!this.sdc) return 'Önce alçak gerilimi açın ve kapatma devresini kontrol edin.';
    if(this.airs || this.charging) return;
    this.charging=true;
    this.event('Ön şarj başladı','EV5.7.1');
  }
  start(brake) {
    if(!this.airs || !this.sdc) return 'Önce çekiş sistemini etkinleştirin.';
    if(!brake) return 'Başlatmak için frene basılı tutun.';
    if(!this.ready) this.event('Sürüşe hazır','EV4.11.7 · EV4.12.1','buzz');
    this.ready=true;
  }
  trip(id,rule) {
    if(id==='BSPD') this.bspd=10*Hz;
    else this.locks.add(id);
    this.event(id+' · Kapatma devresi açıldı',rule,'alarm');
    this.disconnect();
  }
  inject(id) {
    if(id==='APPS') {
      this.drift=!this.drift;
      this.event(this.drift?'Gaz sensörü 2 kaydı':'Sensör sinyalleri uyumlu','T11.8.9');
    }
    if(id==='BSPD' && this.ready) {
      this.stuck=true;
      this.event('Gaz takıldı · 36 km/sa üzerinde sert fren uygulanacak','T11.6.1');
    }
    if(id==='IMD') this.trip(id,'EV6.1.6 · EV6.3.8');
    if(id==='AMS') {
      this.temp=63;
      this.event('Hücre sıcaklığı 60 °C üzerinde','EV5.8.4');
    }
    if(id==='Atalet') this.impact(12);
  }
  impact(g) {
    this.event('Bariyer teması · '+g.toFixed(1)+' g','T11.5','hit');
    if(g>=10) this.trip('Atalet','T11.5.1');
  }
  resetLocks() {
    if(this.temp>60) return 'Hücre sıcaklığının 60 °C altına inmesini bekleyin.';
    if(this.locks.size) {
      this.locks.clear();
      this.event('Dışarıdan sıfırlandı · Çekiş sistemini yeniden etkinleştirin','EV6.1.6 · EV4.11.4 · T11.5');
    }
  }
  step(input) {
    this.ticks++;
    const wasRed=this.red;
    const ocv=310+100*this.soc, resistance=.105;
    if(this.bspd && !--this.bspd) this.event('Fren denetimi sıfırlandı · Yeniden etkinleştirin','T11.6.1 · EV4.11.4');
    if(this.charging) {
      this.dc+=(ocv-this.dc)*(1-Math.exp(-dt/.42));
      if(this.dc>=.95*ocv) {
        this.airs=true;
        this.charging=false;
        this.event('Ön şarj %95 · Akü kontaktörleri kapandı','EV5.7.1','clack');
      }
    } else if(!this.airs) this.dc*=Math.exp(-dt/.75);
    if(wasRed!==this.red) this.event(this.red?'Ara devre 60 V üzerinde':'Ara devre 60 V altına indi','EV4.10.2 · EV4.10.3');

    if(this.stuck && this.u>=10) this.autoBrake=true;
    if(!this.stuck) this.autoBrake=false;
    this.gas=this.stuck?1:clamp(input.gas,0,1);
    this.brake=this.autoBrake?.84:clamp(input.brake,0,1);
    this.bar=40*this.brake;
    // Independent transfer functions, compared only after calibration.
    this.signal1=.5+4*this.gas;
    this.signal2=4.4-3.5*(this.gas+(this.drift?(this.gas>.5?-.24:.24):0));
    this.apps1=(this.signal1-.5)*25;
    this.apps2=(4.4-this.signal2)*100/3.5;
    this.bad=Math.abs(this.apps1-this.apps2)>10?this.bad+1:0;
    this.cut=this.bad>Hz/10;
    if(this.bad===Hz/10+1) this.event('APPS · Fark 100 ms boyunca %10 üzerinde, tork kesildi','T11.8.8–9','alarm');
    this.hot=this.temp>60?this.hot+1:0;
    if(this.hot>Hz && !this.locks.has('AMS')) this.trip('AMS','EV5.8.4 · EV5.8.10');

    const {tc,tv,regen,limit}=this.settings;
    const {mass:M,front:part,ClA,CdA,gear,torque,motor}=this.spec, stop=M/315;
    const {u,v,yaw,L,radius:R}=this;
    const rack=clamp(input.steer,-1,1)*lock;
    this.steer=approach(this.steer,rack,dt*Math.min(2.4,Math.abs(rack-this.steer)/.055));
    const q=.5*rho*u*u, down=q*ClA;
    const pitch=M*H*this.ax/L, roll=M*H*this.ay/this.track;
    const front=part*M*G+this.spec.on*down-pitch, rear=M*G+down-front;
    // Bicycle reference with a conservative 0.9°/g target gradient.
    // Differential torque acts on yaw, common torque fades on excess
    // rotation or body slip. Neither changes chassis velocities directly.
    const yawLimit=1.58*G/Math.max(1,Math.abs(u));
    const target=clamp(u*Math.tan(this.steer)/(L+.0016*u*u),-yawLimit,yawLimit);
    const bias=tv?clamp((target-yaw)*.55,-.42,.42):0;
    const beta=Math.abs(Math.atan2(v,Math.max(3,Math.abs(u))));
    const excess=Math.abs(yaw)-Math.abs(target);
    const stable=tc||tv?clamp(Math.min(1-(excess-.1)*3,1-(beta-.09)*12),0,1):1;
    const enabled=this.ready && !this.cut && this.soc>0;
    if(enabled && this.gas>0 && this.launchTick==null) this.launchTick=this.ticks-1;
    const recuperate=enabled && regen && !this.gas && this.soc<.995 && u>2;
    // 69.7% front. Fixed pressure split, no anti-lock modulation. Recuperation
    // substitutes for rear caliper torque and fades out from 5 to 2 m/s.
    // 446 + 194 Nm per side gives ~1.47 g including rotating inertia.
    const rearShare=194*stop*this.brake, regenTorque=recuperate?Math.min(125,rearShare)*clamp((u-2)/3,0,1):0;
    this.limiting=false;
    let watts=0;
    for(const w of this.wheels) {
      // 55:45 roll stiffness distribution. Clip at wheel lift, conserve axle load.
      const axle=w.front?front:rear;
      w.load=clamp(axle/2-w.side*roll*(w.front?.55:.45),0,axle);
      // Assumed 10.5% drop in friction coefficient per extra 800 N.
      w.grip=w.load*1.58*clamp(1-.105*(w.load/800-1),.77,1.12)*w.mu;
      if(!w.share) continue;
      const omega=Math.max(0,w.omega)*gear;
      // Per motor: 37 Nm to base speed, 52 kW, roll off near 17,500 rpm.
      const available=w.share*gear*Math.min(torque,motor/Math.max(omega,1))*clamp((1840-omega)/270,0,1);
      let drive=Math.min(available,available*this.gas*stable*(1-w.side*bias));
      if(tc) {
        // Individual slip servo. Allow less longitudinal slip as lateral
        // demand consumes the contact patch's friction budget.
        const side=lateral(Math.abs(w.alpha),1,false);
        const reserve=Math.sqrt(Math.max(0,1-side*side));
        const goal=.012+.102*reserve;
        const ceiling=w.grip*R*reserve+(goal-w.k)*3200;
        drive=Math.min(drive,Math.max(0,ceiling));
      }
      if(enabled && this.gas*available-drive>10) this.limiting=true;
      w.drive=!enabled?0:recuperate?(w.front?0:-regenTorque):drive;
      watts+=w.drive*omega/gear*(w.drive<0?.82:1/.9);
    }
    // Terminal power = (Voc - I R) I. Scale both torques by the same factor.
    const allowed=clamp(watts,-500*(ocv+500*resistance),Math.min(limit?this.spec.power:Infinity,500*(ocv-500*resistance)));
    const scale=watts?allowed/watts:1;
    this.current=2*allowed/(ocv+Math.sqrt(ocv*ocv-4*resistance*allowed));
    this.pack=ocv-this.current*resistance;
    if(this.airs) this.dc=this.pack;
    this.power=allowed/1000;
    this.overlap=this.bar>=25 && this.power>=5?this.overlap+1:0;
    if(this.overlap>Hz/2) this.trip('BSPD','T11.6.1–2');
    this.energy+=this.power*dt/3600;
    this.soc=clamp(this.soc-this.current*dt/(18*3600),0,1);
    this.temp+=dt*(this.current**2*resistance/14500-(this.temp-28)*(this.airs?.002:.07));
    const j=this.ticks%this.history.length;
    this.average+=(this.power-this.history[j])/this.history.length;
    this.history[j]=this.power;
    if(Math.abs(this.average-80)<1e-9) this.average=80;
    this.maxAverage=Math.max(this.maxAverage,this.average);
    if(!this.violation && this.average>80+1e-8) {
      this.violation=true;
      this.event('80 kW ihlali · 500 ms ortalaması','D10.4.1','alarm');
    }
    this.peak=Math.max(this.peak,this.power);

    let fx=-q*CdA*this.air*Math.sign(u)-44*clamp(u,-1,1), fy=0, moment=0;
    this.slip=0;
    const cs=Math.cos(this.steer), sn=Math.sin(this.steer);
    for(const w of this.wheels) {
      const c=w.front?cs:1, s=w.front?sn:0;
      const vx=u-yaw*w.y, vy=v+yaw*w.x;
      const forward=c*vx+s*vy, sideways=c*vy-s*vx;
      // Low-speed regularisation keeps the explicit wheel-speed pole stable
      // at 500 Hz even on the heavily loaded outside front.
      const speed=Math.max(3.5,Math.abs(forward),dt*w.grip*22*R*R/w.inertia*.72);
      w.k=(w.omega*R-forward)/speed;
      // First-order contact patch relaxation, 0.38 m (Task 6).
      w.alpha+=(Math.atan2(sideways,speed)-w.alpha)*(1-Math.exp(-dt*speed/.38));
      // Combined slip: project the two MF envelopes along slip velocity.
      // At lock use the actual contact velocity, bypassing relaxation and
      // eliminating steering authority even in the low-speed transition.
      // A stationary wheel stays locked through zero road speed. Do not
      // reintroduce a stored cornering force as the car comes to rest.
      const sliding=forward===0 ? +(w.omega===0) : clamp(1-w.omega*R/forward,0,1);
      const lat=Math.tan(w.alpha)*(1-sliding)+sideways/speed*sliding;
      const slip=Math.hypot(w.k,lat);
      const projection=slip?1/slip:0;
      const envelope=longitudinal(slip,w.grip), longitudinalForce=envelope*w.k*projection;
      const sideForce=lateral(Math.atan(slip),w.grip,w.front);
      w.fy=-(sideForce*(1-sliding)+envelope*sliding)*lat*projection;
      const x=c*longitudinalForce-s*w.fy, y=s*longitudinalForce+c*w.fy;
      fx+=x; fy+=y; moment+=w.x*y-w.y*x;
      const drive=this.ready?w.drive*scale:0;
      const brake=w.front?446*stop*this.brake:rearShare;
      const hydraulic=brake+Math.min(0,drive);
      // Brake torques oppose rotation only, including the electrical share.
      const free=w.omega+(Math.max(0,drive)-longitudinalForce*R)*dt/w.inertia;
      w.omega=approach(free,0,brake*dt/w.inertia);
      w.angle+=w.omega*dt;
      w.heat=clamp(w.heat+dt*(Math.abs(w.omega)*hydraulic/62000-w.heat*.065),0,1);
      this.slip=Math.max(this.slip,slip*Math.min(1,Math.abs(u)/5));
    }
    this.ax+=(fx/M-this.ax)*dt*22;
    this.ay+=(fy/M-this.ay)*dt*22;
    this.u+=dt*(fx/M+yaw*v);
    this.v+=dt*(fy/M-yaw*u);
    this.yaw+=dt*moment/this.Iz;
    if(!this.gas && Math.abs(this.u)+Math.abs(this.v)+Math.abs(this.yaw)<.008 &&
        this.wheels.every(w=>Math.abs(w.omega)<.05)) {
      this.u=this.v=this.yaw=0;
      for(const w of this.wheels) w.omega=w.alpha=0;
    }
    this.a+=dt*this.yaw;
    this.x+=dt*(this.u*Math.cos(this.a)-this.v*Math.sin(this.a));
    this.y+=dt*(this.u*Math.sin(this.a)+this.v*Math.cos(this.a));
    this.top=Math.max(this.top,this.u*3.6);
    if(!this.launch && this.launchTick!=null && this.u*3.6>=100)
      this.launch=(this.ticks-this.launchTick)*dt;
  }
}


