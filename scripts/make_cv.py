from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from pathlib import Path
W,H=A4
path=Path(__file__).resolve().parent.parent/'public'/'Ajith_Francis_Santhiyagu_CV.pdf'
c=canvas.Canvas(str(path),pagesize=A4)
c.setTitle('Ajith Francis Santhiyagu | Professional CV Summary')
c.setAuthor('Ajith Francis Santhiyagu')
ink='#182B3A'; muted='#445A6A'; blue='#166A87'; slate='#D8E6EC'
def text(x,y,s,size=10,bold=False,color=ink):
 c.setFillColor(HexColor(color));c.setFont('Helvetica-Bold' if bold else 'Helvetica',size);c.drawString(x,y,s)
def block(s,y,size=10,leading=14,x=43,width=W-86,color=muted):
 for line in simpleSplit(s,'Helvetica',size,width):
  text(x,y,line,size,color=color);y-=leading
 return y
def heading(title,y):
 text(43,y,title.upper(),10,True,blue);c.setStrokeColor(HexColor(slate));c.line(43,y-8,W-43,y-8);return y-26
def link(s,url,x,y):
 text(x,y,s,9,True,blue);c.linkURL(url,(x,y-3,x+c.stringWidth(s,'Helvetica-Bold',9),y+10),relative=0)
c.setFillColor(HexColor('#102639'));c.rect(0,H-137,W,137,fill=1,stroke=0)
text(43,H-40,'AJITH FRANCIS SANTHIYAGU',24,True,'#FFFFFF')
text(43,H-66,'APPLIED AI  |  DATA SCIENCE  |  FINANCE',12,True,'#A4E5F5')
text(43,H-89,'London, United Kingdom',10,color='#D0DEE5')
text(43,H-109,'PROFESSIONAL CV SUMMARY',9,True,'#A4E5F5')
y=H-166
y=heading('Profile',y)
y=block('Multidisciplinary background in artificial intelligence, computer applications and ongoing international finance studies. Interested in reproducible machine learning, financial risk analysis and evidence-based decision-making.',y)
y-=18
y=heading('Education and training',y)
for a,b in [
 ('MSc International Finance with Industry Year Placement','Ravensbourne University London | Sep 2026 - Present (in progress)'),
 ('MSc Artificial Intelligence','University of East London | Sep 2021 - Oct 2022'),
 ('VTCT Level 5 Advanced Diploma in Financial Trading','Educate 2 Trade, London | 2025'),
 ('Bachelor of Computer Applications (BCA)','Ananda College | Jun 2017 - Mar 2020')]:
 text(43,y,a,10.3,True);y-=15;text(43,y,b,9.5,color=muted);y-=23
y-=4
y=heading('Selected technical projects',y)
text(43,y,'Credit Card Fraud Detection',11,True);y-=16
y=block('Portfolio maintainer. Educational study of imbalanced classification, leakage-aware preprocessing and comparative model evaluation. AI-assisted documented evaluation of a class-weighted Random Forest: 95.83% precision, 72.63% recall and 82.63% holdout F1.',y,9.8,13.5)
link('Repository and results','https://github.com/Ajithf/git-init-credit-card-fraud-detection',43,y);y-=24
text(43,y,'Twitter Sentiment Analysis',11,True);y-=16
y=block('Group project, individual portfolio contributor. NLP work exploring two binary text-classification tasks. The separately maintained, AI-assisted TF-IDF pipeline reports 81.96% holdout macro-F1 on Sentiment140. Original group authorship is not solely claimed.',y,9.8,13.5)
link('Repository and provenance','https://github.com/Ajithf/twitter-sentiment-analysis',43,y);y-=20
y=block('Both are educational research projects; documented 21 Dec 2026 fixed-split results are not production validation.',y,9,12)
y-=16
y=heading('Technical areas',y)
y=block('Python, Java, C++; Pandas, NumPy, scikit-learn, TF-IDF, Word2Vec; model evaluation; Git, GitHub Actions and Jupyter; financial markets and risk-management principles.',y,10,14)
y-=17
y=heading('Professional links',y)
link('GitHub: github.com/Ajithf','https://github.com/Ajithf',43,y)
link('LinkedIn: Ajith Francis Santhiyagu','https://www.linkedin.com/in/ajith-francis-santhiyagu-937232192/',250,y)
c.setStrokeColor(HexColor(slate));c.line(43,38,W-43,38)
text(43,24,'Public portfolio summary | Based on supplied CV and public repository documentation',8,color=muted)
assert y>48,y
c.save()
