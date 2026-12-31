from PIL import Image, ImageDraw, ImageFont
import subprocess, pathlib, textwrap
base=pathlib.Path.home()/"workspace/sign-speak-iris/demo"
W,H=1280,720
BG=(15,23,42); CARD=(30,41,59); INK=(248,250,252); MUT=(148,163,184); ACC=(56,189,248); OK=(74,222,128); WARN=(251,191,36)
def font(sz,bold=True):
    return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",sz)
def slide(name,draw_fn):
    im=Image.new("RGB",(W,H),BG); d=ImageDraw.Draw(im); draw_fn(d); im.save(base/name)
def center(d,y,text,sz,color=INK):
    f=font(sz); w=d.textlength(text,font=f); d.text(((W-w)/2,y),text,font=f,fill=color)
def wrap(d,y,text,sz,color=INK,width=34):
    for line in textwrap.wrap(text,width=width):
        center(d,y,line,sz,color); y+=sz+14
    return y
def card(d,x,y,w,h):
    d.rounded_rectangle([x,y,x+w,y+h],24,fill=CARD)
#1
slide("s1.png",lambda d:(center(d,90,"At a small service counter",54),center(d,165,"in Indonesia…",54,ACC),
  card(d,240,300,800,220),wrap(d,340,"Everything runs on speech. If you are Deaf, even buying an electricity token can mean writing notes — or bringing an interpreter.",30,MUT,42)))
#2
def s2(d):
    center(d,120,"Loket Isyarat",84,ACC); center(d,240,"Visual Service Counter",40)
    d.rounded_rectangle([390,330,890,405],37,fill=OK); center(d,352,"LIVE — Sign-Speak IRIS 5",28,(5,46,22))
    wrap(d,470,"Warungs · BRILink agents · public-service desks",30,MUT,50)
slide("s2.png",s2)
#3
def s3(d):
    center(d,60,"Customer signs in ASL → IRIS 5 → English text",38,ACC)
    card(d,140,150,1000,190); wrap(d,185,'Transcript: "I want to transfer money"',36,INK,44); center(d,285,"Confidence 94% · LIVE",28,OK)
    center(d,380,"TRF-001",96,ACC); center(d,510,"Transfer uang / Money transfer",40)
    wrap(d,590,"Unsure? Never guess — ask to sign again, or tap a pictogram card.",28,WARN,58)
slide("s3.png",s3)
#4 background for avatar overlay (avatar video composited right)
def s4(d):
    center(d,60,"Staff reply: large text + signing avatar + speech",38,ACC)
    card(d,60,180,640,300)
    d.text((100,240),"Silakan tulis nomor",font=font(38),fill=INK)
    d.text((100,295),"rekening tujuan.",font=font(38),fill=INK)
    d.text((100,380),"Please write the destination",font=font(27),fill=MUT)
    d.text((100,420),"account number.",font=font(27),fill=MUT)
    center(d,560,"POST /sign/generations · POST /audio/speech",26,MUT)
slide("s4.png",s4)
#5
def s5(d):
    center(d,70,"Everyday services, finally accessible",46,ACC)
    services=["Transfer","Cash","Electricity","Phone credit","Printing","Help"]
    for i,s in enumerate(services):
        x=140+(i%3)*350; y=200+(i//3)*150; card(d,x,y,300,110); f=font(34); w=d.textlength(s,font=f); d.text((x+(300-w)/2,y+36),s,font=f,fill=INK)
    center(d,560,"Loket Isyarat: sign, and get served.",44,OK)
slide("s5.png",s5)

durs=[11.716,7.548,20.221,11.042,11.253]
segs=[]
for i in range(5):
    dur=durs[i]+0.9
    out=base/f"seg{i+1}.mp4"; segs.append(out)
    if i==3:
        # avatar clip looped on right side over slide
        cmd=["ffmpeg","-v","error","-y","-loop","1","-t",str(dur),"-i",str(base/"s4.png"),
             "-stream_loop","-1","-i",str(pathlib.Path.home()/"workspace/sign-speak-iris/live-test/avatar-reply.mp4"),
             "-i",str(base/"narr4.mp3"),
             "-filter_complex","[1:v]scale=460:327[av];[0:v][av]overlay=760:180,fps=24,format=yuv420p[v];[2:a]apad[a]",
             "-map","[v]","-map","[a]","-t",str(dur),"-c:v","libx264","-preset","medium","-crf","20","-c:a","aac","-b:a","160k",str(out)]
    else:
        cmd=["ffmpeg","-v","error","-y","-loop","1","-t",str(dur),"-i",str(base/f"s{i+1}.png"),
             "-i",str(base/f"narr{i+1}.mp3"),
             "-filter_complex","[0:v]fps=24,format=yuv420p[v];[1:a]apad[a]",
             "-map","[v]","-map","[a]","-t",str(dur),"-c:v","libx264","-preset","medium","-crf","20","-c:a","aac","-b:a","160k",str(out)]
    subprocess.run(cmd,check=True)
lst=base/"concat.txt"; lst.write_text("".join(f"file '{s}'\n" for s in segs))
subprocess.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",str(lst),"-c","copy",str(base/"loket-isyarat-demo.mp4")],check=True)
print("done")
