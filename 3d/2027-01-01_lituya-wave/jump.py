import subprocess,numpy as np,sys,glob
for f in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','scale=270:480,format=gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,480,270)[:,130:350].astype(float)
    d=np.abs(np.diff(a,axis=0)).mean((1,2)); m=a.mean((1,2)); med=np.array([np.median(d[max(0,i-5):i+6]) for i in range(len(d))]); k=np.where(d>med*1.9+.6)[0]; print(f,'diff med',d.mean().round(2),'max',d.max().round(2),'bright step',np.abs(np.diff(m)).max().round(2),'spikes',[(int(i),round(d[i],1),round(med[i],1)) for i in k][:6])
