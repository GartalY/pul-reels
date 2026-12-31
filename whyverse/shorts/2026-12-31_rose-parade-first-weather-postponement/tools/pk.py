import subprocess as sp,numpy as np,sys
for f in sys.argv[1:]:
    x=np.frombuffer(sp.run(f'ffmpeg -v error -i {f} -ac 2 -ar 48000 -f f32le -',shell=True,capture_output=True).stdout,dtype=np.float32).reshape(-1,2)
    for c in (0,1):
        a=np.abs(x[:,c]); i=a.argsort()[-3:]; print(f[-12:],c,[(round(j/48000,3),round(20*np.log10(a[j]),2)) for j in i], 'nan',np.isnan(x[:,c]).sum())
