/* =====================================================================
   LEOUIN — لعوين : le contenu de l'application (configuration + Terminale 7D)
   Pour corriger ou compléter : contenu.js (7D), contenu-3as.js et contenu-4as.js.
   - Les formules s'écrivent en LaTeX entre deux signes $ ... $
   - qcm : [question, BONNE réponse, fausse, fausse, fausse, explication]
     (la bonne réponse est toujours la première ; l'application mélange)
   - exos : { min: durée en minutes, e: [énoncé], s: [solution] }
   ===================================================================== */
const r = String.raw;

/* Date du premier jour du Bac, à modifier ici en cas de report.
   Format : "année-mois-jourTheure:minute"                                */
const DATE_BAC = "2027-06-21T08:00";

/* Contact pour l'achat des livres (WhatsApp, format international) */
const WHATSAPP = "22236366605", TELEPHONE = "36 36 66 05";

/* Livres payants. prix : texte affiché ; laisser "" pour afficher « contacter le professeur ». */
const LIVRES = [
  { id:"m4", n:"4AS", fr:"Cahier de mathématiques 4AS", ar:"دفتر الرياضيات 4AS", pages:80, prix:"" },
  { id:"p4", n:"4AS", fr:"Cahier de physique-chimie 4AS", ar:"دفتر الفيزياء والكيمياء 4AS", pages:80, prix:"" },
  { id:"m3", n:"3AS", fr:"Cahier de mathématiques 3AS", ar:"دفتر الرياضيات 3AS", pages:81, prix:"" },
  { id:"p3", n:"3AS", fr:"Cahier de physique-chimie 3AS", ar:"دفتر الفيزياء والكيمياء 3AS", pages:70, prix:"" }
];

const CONTENU = [
/* ============================ MATHÉMATIQUES ============================ */
{ id:"complexes", m:"math", fr:"Nombres complexes", ar:"الأعداد المركبة",
  resume:[
  ["Formes d'un nombre complexe",[
    r`Forme algébrique : $z=a+ib$ avec $i^2=-1$, $a=\mathrm{Re}(z)$, $b=\mathrm{Im}(z)$.`,
    r`Conjugué : $\bar z=a-ib$ et $z\bar z=a^2+b^2$.`,
    r`Module : $|z|=\sqrt{a^2+b^2}$. Argument $\theta$ : $\cos\theta=\dfrac{a}{|z|}$ et $\sin\theta=\dfrac{b}{|z|}$.`,
    r`Formes trigonométrique et exponentielle : $z=|z|(\cos\theta+i\sin\theta)=|z|e^{i\theta}$.`]],
  "FIG:complexe",
  ["Propriétés à retenir",[
    r`$|zz'|=|z||z'|$, $\left|\dfrac{z}{z'}\right|=\dfrac{|z|}{|z'|}$, $|z^n|=|z|^n$.`,
    r`$\arg(zz')=\arg z+\arg z'\ [2\pi]$, $\arg\dfrac{z}{z'}=\arg z-\arg z'\ [2\pi]$, $\arg(z^n)=n\arg z\ [2\pi]$.`,
    r`Moivre : $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$.`,
    r`Euler : $\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}{2}$, $\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$.`]],
  ["Équation du second degré",[
    r`Pour $az^2+bz+c=0$ à coefficients réels avec $\Delta<0$ : $z=\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$ (deux solutions conjuguées).`]],
  ["Géométrie et ensembles de points",[
    r`$AB=|z_B-z_A|$ et $(\overrightarrow{AB},\overrightarrow{AC})=\arg\dfrac{z_C-z_A}{z_B-z_A}\ [2\pi]$.`,
    r`$|z-z_A|=|z-z_B|$ : médiatrice du segment $[AB]$.`,
    r`$|z-z_A|=R$ avec $R>0$ : cercle de centre $A$ et de rayon $R$.`,
    r`$\dfrac{z-z_A}{z-z_B}$ réel : droite $(AB)$ privée de $B$.`,
    r`$\dfrac{z-z_A}{z-z_B}$ imaginaire pur : cercle de diamètre $[AB]$ privé de $B$.`]]],
  qcm:[
  [r`La forme algébrique de $(1+i)^2$ est :`,r`$2i$`,r`$2$`,r`$1+2i$`,r`$-2i$`,r`$(1+i)^2=1+2i+i^2=2i$.`],
  [r`Le module de $3-4i$ est :`,r`$5$`,r`$-1$`,r`$7$`,r`$\sqrt7$`,r`$\sqrt{9+16}=5$.`],
  [r`Un argument de $-1+i$ est :`,r`$\dfrac{3\pi}{4}$`,r`$\dfrac{\pi}{4}$`,r`$-\dfrac{\pi}{4}$`,r`$\dfrac{5\pi}{4}$`,r`$\cos\theta=-\dfrac{\sqrt2}{2}$ et $\sin\theta=\dfrac{\sqrt2}{2}$.`],
  [r`$\dfrac{1}{i}$ est égal à :`,r`$-i$`,r`$i$`,r`$1$`,r`$-1$`,r`$\dfrac1i=\dfrac{-i}{i\times(-i)}=-i$.`],
  [r`$i^{2027}$ est égal à :`,r`$-i$`,r`$i$`,r`$1$`,r`$-1$`,r`$2027=4\times506+3$, donc $i^{2027}=i^3=-i$.`],
  [r`Les solutions dans $\mathbb C$ de $z^2-2z+5=0$ sont :`,r`$1\pm2i$`,r`$2\pm i$`,r`$-1\pm2i$`,r`$1\pm4i$`,r`$\Delta=4-20=-16$, donc $z=\dfrac{2\pm4i}{2}=1\pm2i$.`],
  [r`La forme exponentielle de $\sqrt3+i$ est :`,r`$2e^{i\frac{\pi}{6}}$`,r`$2e^{i\frac{\pi}{3}}$`,r`$4e^{i\frac{\pi}{6}}$`,r`$e^{i\frac{\pi}{6}}$`,r`Module $2$ ; $\cos\theta=\dfrac{\sqrt3}{2}$, $\sin\theta=\dfrac12$.`],
  [r`$A$ et $B$ étant distincts, l'ensemble des points $M(z)$ tels que $|z-z_A|=|z-z_B|$ est :`,r`la médiatrice de $[AB]$`,r`le cercle de diamètre $[AB]$`,r`la droite $(AB)$`,r`le milieu de $[AB]$ seulement`,r`L'égalité signifie $MA=MB$.`],
  [r`Si $\dfrac{z_C-z_A}{z_B-z_A}=i$, alors le triangle $ABC$ est :`,r`rectangle isocèle en $A$`,r`équilatéral`,r`rectangle isocèle en $B$`,r`isocèle non rectangle`,r`$\dfrac{AC}{AB}=|i|=1$ et $(\overrightarrow{AB},\overrightarrow{AC})=\dfrac{\pi}{2}$.`],
  [r`$(1+i)^8$ est égal à :`,r`$16$`,r`$-16$`,r`$16i$`,r`$256$`,r`$(1+i)^8=(2i)^4=16i^4=16$.`]],
  exos:[
  {min:20,e:[
    r`1) Résoudre dans $\mathbb C$ l'équation $z^2-4z+8=0$.`,
    r`2) On pose $z_A=2+2i$ et $z_B=2-2i$. Écrire $z_A$ et $z_B$ sous forme exponentielle.`,
    r`3) Calculer $\dfrac{z_A}{z_B}$ et en déduire la nature du triangle $OAB$.`,
    r`4) Calculer $z_A^{\,8}$.`],
   s:[
    r`1) $\Delta=(-4)^2-4\times8=-16=(4i)^2$, donc $z=\dfrac{4\pm4i}{2}$ : $S=\{2+2i\,;\,2-2i\}$.`,
    r`2) $|z_A|=\sqrt{4+4}=2\sqrt2$ ; $\cos\theta=\sin\theta=\dfrac{\sqrt2}{2}$, donc $z_A=2\sqrt2\,e^{i\frac{\pi}{4}}$. Comme $z_B=\overline{z_A}$ : $z_B=2\sqrt2\,e^{-i\frac{\pi}{4}}$.`,
    r`3) $\dfrac{z_A}{z_B}=e^{i\left(\frac{\pi}{4}+\frac{\pi}{4}\right)}=e^{i\frac{\pi}{2}}=i$. Donc $\dfrac{OA}{OB}=1$ et $(\overrightarrow{OB},\overrightarrow{OA})=\dfrac{\pi}{2}$ : $OAB$ est rectangle isocèle en $O$.`,
    r`4) $z_A^{\,8}=(2\sqrt2)^8e^{i2\pi}=8^4=4096$.`]},
  {min:25,e:[
    r`On donne les points $A(1+i)$ et $B(-3)$. Déterminer l'ensemble des points $M(z)$ dans chacun des cas :`,
    r`a) $|z-1-i|=|z+3|$`,r`b) $|z-2i|=3$`,r`c) $\dfrac{z-1-i}{z+3}$ est réel`,r`d) $\dfrac{z-1-i}{z+3}$ est imaginaire pur`],
   s:[
    r`a) $|z-z_A|=|z-z_B|$ signifie $MA=MB$ : c'est la médiatrice du segment $[AB]$.`,
    r`b) Soit $\Omega(2i)$ : $\Omega M=3$. C'est le cercle de centre $\Omega(2i)$ et de rayon $3$.`,
    r`c) Le quotient $\dfrac{z-z_A}{z-z_B}$ existe si $M\neq B$. Il est nul pour $M=A$ (convient), sinon son argument est $0\ [\pi]$ : $M$, $A$, $B$ sont alignés. C'est la droite $(AB)$ privée du point $B$.`,
    r`d) $M\neq B$ ; $M=A$ convient (quotient nul), sinon $(\overrightarrow{BM},\overrightarrow{AM})=\dfrac{\pi}{2}\ [\pi]$. C'est le cercle de diamètre $[AB]$ privé du point $B$.`]}]},

{ id:"suites", m:"math", fr:"Suites numériques", ar:"المتتاليات العددية",
  resume:[
  ["Suite arithmétique de raison r",[
    r`$u_{n+1}=u_n+r$ ; $u_n=u_p+(n-p)r$.`,
    r`Somme : $S=\text{(nombre de termes)}\times\dfrac{\text{premier}+\text{dernier}}{2}$.`]],
  ["Suite géométrique de raison q",[
    r`$u_{n+1}=q\,u_n$ ; $u_n=u_p\,q^{\,n-p}$.`,
    r`Somme ($q\neq1$) : $S=\text{premier}\times\dfrac{1-q^{\,\text{nombre de termes}}}{1-q}$.`,
    r`Si $-1<q<1$ : $\lim q^n=0$. Si $q>1$ : $\lim q^n=+\infty$.`]],
  ["Variations et convergence",[
    r`Signe de $u_{n+1}-u_n$ : positif, la suite est croissante ; négatif, elle est décroissante.`,
    r`Toute suite croissante majorée converge ; toute suite décroissante minorée converge.`,
    r`Si $u_{n+1}=f(u_n)$, si $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $f(\ell)=\ell$.`,
    r`Gendarmes : si $v_n\le u_n\le w_n$ et $\lim v_n=\lim w_n=\ell$, alors $\lim u_n=\ell$.`]],
  ["Récurrence et suites adjacentes",[
    r`Récurrence : initialisation au premier rang, hérédité (vrai au rang $n$ entraîne vrai au rang $n+1$), conclusion.`,
    r`Adjacentes : l'une croissante, l'autre décroissante et $\lim(u_n-v_n)=0$. Elles convergent vers la même limite.`]],
  ["Suites de référence",[
    r`Limite $+\infty$ : $n$, $n^2$, $\sqrt n$, $e^n$, $\ln n$.`,
    r`Limite $0$ : $\dfrac1n$, $\dfrac1{n^2}$, $\dfrac1{\sqrt n}$, $e^{-n}$, $\dfrac{\ln n}{n}$.`]]],
  qcm:[
  [r`$(u_n)$ est arithmétique, $u_0=3$ et $r=4$. Alors $u_{10}$ vaut :`,r`$43$`,r`$40$`,r`$39$`,r`$47$`,r`$u_{10}=3+10\times4=43$.`],
  [r`$(u_n)$ est géométrique, $u_1=2$ et $q=3$. Alors $u_4$ vaut :`,r`$54$`,r`$162$`,r`$18$`,r`$24$`,r`$u_4=u_1q^{3}=2\times27=54$.`],
  [r`$1+2+4+\dots+2^{10}$ est égal à :`,r`$2047$`,r`$1023$`,r`$2048$`,r`$1024$`,r`11 termes : $\dfrac{1-2^{11}}{1-2}=2047$.`],
  [r`$\displaystyle\lim_{n\to+\infty}\left(\frac23\right)^n$ est égale à :`,r`$0$`,r`$+\infty$`,r`$\dfrac23$`,r`$1$`,r`$-1<\dfrac23<1$.`],
  [r`$\displaystyle\lim_{n\to+\infty}\frac{3n+1}{n+2}$ est égale à :`,r`$3$`,r`$\dfrac12$`,r`$+\infty$`,r`$1$`,r`On garde les termes de plus haut degré : $\dfrac{3n}{n}=3$.`],
  [r`Une suite croissante et majorée est :`,r`convergente`,r`divergente`,r`de limite $+\infty$`,r`constante`,r`C'est le théorème de convergence monotone.`],
  [r`$u_{n+1}=\dfrac12u_n+3$. Si $(u_n)$ converge, sa limite est :`,r`$6$`,r`$3$`,r`$2$`,r`$0$`,r`$\ell=\dfrac12\ell+3$ donne $\ell=6$.`],
  [r`La suite $u_n=\dfrac{1}{n+1}$ est :`,r`décroissante et minorée par $0$`,r`croissante et majorée par $1$`,r`géométrique`,r`arithmétique`,r`$\dfrac1{n+2}<\dfrac1{n+1}$ et tous les termes sont positifs.`],
  [r`$1+2+3+\dots+100$ est égal à :`,r`$5050$`,r`$5000$`,r`$10100$`,r`$4950$`,r`$\dfrac{100\times101}{2}=5050$.`],
  [r`La suite $v_n=5\times2^{-n}$ est géométrique de raison :`,r`$\dfrac12$`,r`$2$`,r`$-2$`,r`$5$`,r`$2^{-n}=\left(\dfrac12\right)^n$.`]],
  exos:[
  {min:25,e:[
    r`Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=\dfrac12u_n+3$. On pose $v_n=u_n-6$.`,
    r`1) Montrer que $(v_n)$ est géométrique ; préciser sa raison et son premier terme.`,
    r`2) Exprimer $v_n$ puis $u_n$ en fonction de $n$.`,
    r`3) Calculer la limite de $(u_n)$.`,
    r`4) Calculer $S_n=u_0+u_1+\dots+u_n$ en fonction de $n$.`],
   s:[
    r`1) $v_{n+1}=u_{n+1}-6=\dfrac12u_n-3=\dfrac12(u_n-6)=\dfrac12v_n$. Raison $\dfrac12$, premier terme $v_0=2-6=-4$.`,
    r`2) $v_n=-4\left(\dfrac12\right)^n$, donc $u_n=6-4\left(\dfrac12\right)^n$.`,
    r`3) $-1<\dfrac12<1$ donc $\lim\left(\dfrac12\right)^n=0$ et $\lim u_n=6$.`,
    r`4) $S_n=(v_0+\dots+v_n)+6(n+1)$ avec $v_0+\dots+v_n=-4\times\dfrac{1-\left(\frac12\right)^{n+1}}{1-\frac12}=-8\left(1-\left(\tfrac12\right)^{n+1}\right)$.`,
    r`Donc $S_n=6(n+1)-8\left(1-\left(\tfrac12\right)^{n+1}\right)$.`]},
  {min:25,e:[
    r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\sqrt{2+u_n}$.`,
    r`1) Montrer par récurrence que $1\le u_n\le2$ pour tout $n$.`,
    r`2) Montrer que $(u_n)$ est croissante.`,
    r`3) En déduire que $(u_n)$ converge et calculer sa limite.`],
   s:[
    r`1) Initialisation : $u_0=1$, vrai. Hérédité : si $1\le u_n\le2$ alors $3\le2+u_n\le4$, donc $\sqrt3\le u_{n+1}\le2$, d'où $1\le u_{n+1}\le2$. La propriété est vraie pour tout $n$.`,
    r`2) $u_{n+1}-u_n=\dfrac{2+u_n-u_n^2}{\sqrt{2+u_n}+u_n}=\dfrac{(2-u_n)(1+u_n)}{\sqrt{2+u_n}+u_n}\ge0$ car $1\le u_n\le2$. La suite est croissante.`,
    r`3) Croissante et majorée par $2$, elle converge vers $\ell$ avec $1\le\ell\le2$. $\ell=\sqrt{2+\ell}$ donne $\ell^2-\ell-2=0$, soit $\ell=2$ ou $\ell=-1$ (rejetée). Donc $\lim u_n=2$.`]}]},

{ id:"fonctions", m:"math", fr:"Fonctions numériques", ar:"الدوال العددية",
  resume:[
  ["Limites et asymptotes",[
    r`$\lim_{x\to a}f(x)=\pm\infty$ : asymptote verticale $x=a$.`,
    r`$\lim_{x\to\pm\infty}f(x)=b$ : asymptote horizontale $y=b$.`,
    r`$\lim_{x\to\pm\infty}[f(x)-(ax+b)]=0$ : asymptote oblique $y=ax+b$.`,
    r`Formes indéterminées : $\dfrac00$, $\dfrac\infty\infty$, $0\times\infty$, $+\infty-\infty$.`]],
  ["Continuité et bijection",[
    r`$f$ est continue en $a$ si $\lim_{x\to a}f(x)=f(a)$.`,
    r`TVI : si $f$ est continue et strictement monotone sur $[a,b]$ et si $f(a)f(b)<0$, alors $f(x)=0$ a une solution unique dans $]a,b[$.`,
    r`Une fonction continue et strictement monotone sur $I$ est une bijection de $I$ sur $f(I)$, et $(f^{-1})'(y_0)=\dfrac{1}{f'(x_0)}$ où $y_0=f(x_0)$ et $f'(x_0)\neq0$.`]],
  ["Dérivées",[
    r`$(x^n)'=nx^{n-1}$, $\left(\dfrac1x\right)'=-\dfrac1{x^2}$, $(\sqrt x)'=\dfrac1{2\sqrt x}$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$.`,
    r`$(uv)'=u'v+uv'$, $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$, $(u^n)'=nu'u^{n-1}$, $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$.`,
    r`Tangente au point d'abscisse $a$ : $y=f'(a)(x-a)+f(a)$.`]],
  ["Éléments de symétrie",[
    r`Axe $x=a$ : $f(2a-x)=f(x)$. Centre $\Omega(a,b)$ : $f(2a-x)+f(x)=2b$.`]]],
  qcm:[
  [r`$\displaystyle\lim_{x\to+\infty}\frac{2x^2-1}{x^2+3}$ est égale à :`,r`$2$`,r`$-\dfrac13$`,r`$+\infty$`,r`$0$`,r`Quotient des termes de plus haut degré : $\dfrac{2x^2}{x^2}=2$.`],
  [r`$\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$ est égale à :`,r`$4$`,r`$0$`,r`$2$`,r`$+\infty$`,r`$\dfrac{(x-2)(x+2)}{x-2}=x+2$, qui tend vers $4$.`],
  [r`La dérivée de $f(x)=\dfrac{x}{x+1}$ est :`,r`$\dfrac{1}{(x+1)^2}$`,r`$\dfrac{-1}{(x+1)^2}$`,r`$1$`,r`$\dfrac{2x+1}{(x+1)^2}$`,r`$\dfrac{(x+1)-x}{(x+1)^2}$.`],
  [r`La dérivée de $\sqrt{x^2+1}$ est :`,r`$\dfrac{x}{\sqrt{x^2+1}}$`,r`$\dfrac{1}{2\sqrt{x^2+1}}$`,r`$\dfrac{2x}{\sqrt{x^2+1}}$`,r`$2x\sqrt{x^2+1}$`,r`$\dfrac{u'}{2\sqrt u}=\dfrac{2x}{2\sqrt{x^2+1}}$.`],
  [r`La tangente à la courbe de $f(x)=x^2$ au point d'abscisse $1$ a pour équation :`,r`$y=2x-1$`,r`$y=2x+1$`,r`$y=x$`,r`$y=2x$`,r`$y=2(x-1)+1$.`],
  [r`La courbe de $f(x)=x+1+\dfrac1x$ a pour asymptote oblique :`,r`$y=x+1$`,r`$y=x$`,r`$y=1$`,r`$x=0$`,r`$f(x)-(x+1)=\dfrac1x$ tend vers $0$ en $\pm\infty$.`],
  [r`$\displaystyle\lim_{x\to1^+}\frac{1}{x-1}$ est égale à :`,r`$+\infty$`,r`$-\infty$`,r`$0$`,r`$1$`,r`Le dénominateur tend vers $0$ par valeurs positives.`],
  [r`Si $f'$ s'annule en $a$ en changeant de signe de $+$ à $-$, alors $f$ admet en $a$ :`,r`un maximum local`,r`un minimum local`,r`une asymptote`,r`un centre de symétrie`,r`$f$ croît avant $a$ puis décroît après.`],
  [r`$f$ est continue, strictement croissante sur $[0,1]$, $f(0)=-1$ et $f(1)=2$. L'équation $f(x)=0$ a dans $]0,1[$ :`,r`une solution unique`,r`aucune solution`,r`exactement deux solutions`,r`une infinité de solutions`,r`$f(0)f(1)<0$ et stricte monotonie : corollaire du TVI.`],
  [r`$f(2)=5$ et $f'(2)=4$, $f$ étant bijective. Alors $(f^{-1})'(5)$ vaut :`,r`$\dfrac14$`,r`$4$`,r`$\dfrac15$`,r`$\dfrac12$`,r`$(f^{-1})'(5)=\dfrac1{f'(2)}$.`]],
  exos:[
  {min:35,e:[
    r`Soit $f(x)=\dfrac{x^2-3x+3}{x-1}$ de courbe $(C)$.`,
    r`1) Vérifier que $f(x)=x-2+\dfrac1{x-1}$ pour tout $x\neq1$.`,
    r`2) Calculer les limites aux bornes du domaine et préciser les asymptotes.`,
    r`3) Calculer $f'(x)$ et dresser le tableau de variation.`,
    r`4) Montrer que $\Omega(1,-1)$ est centre de symétrie de $(C)$.`],
   s:[
    r`1) $x-2+\dfrac1{x-1}=\dfrac{(x-2)(x-1)+1}{x-1}=\dfrac{x^2-3x+3}{x-1}=f(x)$.`,
    r`2) $D=\mathbb R\setminus\{1\}$. $\lim_{-\infty}f=-\infty$, $\lim_{+\infty}f=+\infty$, $\lim_{1^-}f=-\infty$, $\lim_{1^+}f=+\infty$. Asymptote verticale $x=1$. Comme $f(x)-(x-2)=\dfrac1{x-1}\to0$ : asymptote oblique $y=x-2$ en $\pm\infty$.`,
    r`3) $f'(x)=1-\dfrac1{(x-1)^2}=\dfrac{x(x-2)}{(x-1)^2}$, du signe de $x(x-2)$ : $f$ est croissante sur $]-\infty,0]$ et $[2,+\infty[$, décroissante sur $[0,1[$ et $]1,2]$. Maximum local $f(0)=-3$, minimum local $f(2)=1$.`,
    r`4) $f(2-x)+f(x)=\left(-x-\dfrac1{x-1}\right)+\left(x-2+\dfrac1{x-1}\right)=-2=2\times(-1)$. Donc $\Omega(1,-1)$ est centre de symétrie.`]},
  {min:20,e:[
    r`Soit $f(x)=x^3+x-1$ définie sur $\mathbb R$.`,
    r`1) Montrer que $f$ réalise une bijection de $\mathbb R$ sur $\mathbb R$.`,
    r`2) Montrer que $f(x)=0$ admet une solution unique $\alpha$ et que $0{,}68<\alpha<0{,}69$.`,
    r`3) Calculer $(f^{-1})'(-1)$.`],
   s:[
    r`1) $f'(x)=3x^2+1>0$ : $f$ est continue et strictement croissante sur $\mathbb R$, avec $\lim_{-\infty}f=-\infty$ et $\lim_{+\infty}f=+\infty$. C'est une bijection de $\mathbb R$ sur $\mathbb R$.`,
    r`2) $0\in\mathbb R$ a donc un antécédent unique $\alpha$. $f(0{,}68)\approx-0{,}006<0$ et $f(0{,}69)\approx0{,}019>0$, donc $0{,}68<\alpha<0{,}69$.`,
    r`3) $f(0)=-1$ et $f'(0)=1$, donc $(f^{-1})'(-1)=\dfrac1{f'(0)}=1$.`]}]},

{ id:"integrales", m:"math", fr:"Primitives et intégrales", ar:"الدوال الأصلية والتكامل",
  resume:[
  ["Primitives usuelles",[
    r`$F$ est une primitive de $f$ sur $I$ si $F'=f$. Deux primitives diffèrent d'une constante.`,
    r`$x^n\to\dfrac{x^{n+1}}{n+1}$ ($n\neq-1$), $\dfrac1{x^2}\to-\dfrac1x$, $\dfrac1{\sqrt x}\to2\sqrt x$, $\cos x\to\sin x$, $\sin x\to-\cos x$.`,
    r`$u'u^n\to\dfrac{u^{n+1}}{n+1}$, $\dfrac{u'}{u}\to\ln|u|$, $u'e^u\to e^u$, $\dfrac{u'}{\sqrt u}\to2\sqrt u$, $\dfrac{u'}{u^2}\to-\dfrac1u$.`]],
  ["Intégrale",[
    r`$\displaystyle\int_a^bf(x)\,dx=[F(x)]_a^b=F(b)-F(a)$.`,
    r`Chasles : $\displaystyle\int_a^bf+\int_b^cf=\int_a^cf$.`,
    r`Valeur moyenne sur $[a,b]$ : $\mu=\dfrac1{b-a}\displaystyle\int_a^bf(x)\,dx$.`]],
  ["Intégration par parties : règle ALPES",[
    r`$\displaystyle\int_a^bu\,v'\,dx=[uv]_a^b-\int_a^bu'\,v\,dx$.`,
    r`On choisit pour $u$ la première fonction rencontrée dans l'ordre ALPES : Arc, Logarithme, Polynôme, Exponentielle, Sinus/cosinus. L'autre est $v'$.`]],
  ["Aires et volumes",[
    r`Aire entre $(C_f)$ et $(C_g)$ avec $f\ge g$ : $\displaystyle\int_a^b[f(x)-g(x)]\,dx$ en unités d'aire.`,
    r`Rotation autour de $(Ox)$ : $V=\pi\displaystyle\int_a^bf^2(x)\,dx$ en unités de volume.`]]],
  qcm:[
  [r`Une primitive de $3x^2$ est :`,r`$x^3+7$`,r`$6x$`,r`$3x^3$`,r`$\dfrac{x^3}{3}$`,r`$(x^3+7)'=3x^2$.`],
  [r`$\displaystyle\int_0^1x^2\,dx$ est égale à :`,r`$\dfrac13$`,r`$1$`,r`$\dfrac12$`,r`$2$`,r`$\left[\dfrac{x^3}3\right]_0^1=\dfrac13$.`],
  [r`$\displaystyle\int_1^e\frac{dx}{x}$ est égale à :`,r`$1$`,r`$e$`,r`$e-1$`,r`$0$`,r`$\ln e-\ln1=1$.`],
  [r`$\displaystyle\int_0^{\pi}\sin x\,dx$ est égale à :`,r`$2$`,r`$0$`,r`$1$`,r`$-2$`,r`$[-\cos x]_0^\pi=1+1=2$.`],
  [r`Une primitive de $\dfrac{2x}{x^2+1}$ est :`,r`$\ln(x^2+1)$`,r`$-\dfrac1{x^2+1}$`,r`$2\ln x$`,r`$\dfrac{x^2}{x^2+1}$`,r`Forme $\dfrac{u'}u$ avec $u=x^2+1$.`],
  [r`Une primitive de $e^{2x}$ est :`,r`$\dfrac12e^{2x}$`,r`$2e^{2x}$`,r`$e^{2x}$`,r`$\dfrac{e^{2x+1}}{2x+1}$`,r`$\left(\dfrac12e^{2x}\right)'=e^{2x}$.`],
  [r`Pour calculer $\displaystyle\int x\ln x\,dx$ par parties, on pose :`,r`$u=\ln x$ et $v'=x$`,r`$u=x$ et $v'=\ln x$`,r`$u=x\ln x$ et $v'=x$`,r`$u=\dfrac1x$ et $v'=x$`,r`Règle ALPES : le Logarithme passe avant le Polynôme.`],
  [r`$\displaystyle\int_2^2f(x)\,dx$ est égale à :`,r`$0$`,r`$2$`,r`$f(2)$`,r`$2f(2)$`,r`Les deux bornes sont égales.`],
  [r`La valeur moyenne de $f(x)=2x$ sur $[0,3]$ est :`,r`$3$`,r`$9$`,r`$6$`,r`$2$`,r`$\dfrac13[x^2]_0^3=\dfrac93=3$.`],
  [r`Une primitive de $2x(x^2+1)^3$ est :`,r`$\dfrac{(x^2+1)^4}{4}$`,r`$(x^2+1)^4$`,r`$6x(x^2+1)^2$`,r`$\dfrac{(x^2+1)^3}{3}$`,r`Forme $u'u^3$, de primitive $\dfrac{u^4}4$.`]],
  exos:[
  {min:25,e:[
    r`Calculer les intégrales suivantes :`,
    r`$I=\displaystyle\int_0^1\frac{2x+1}{x^2+x+1}\,dx$`,r`$J=\displaystyle\int_0^1xe^x\,dx$`,r`$K=\displaystyle\int_1^ex\ln x\,dx$`],
   s:[
    r`$I$ : forme $\dfrac{u'}u$ avec $u=x^2+x+1>0$. $I=[\ln(x^2+x+1)]_0^1=\ln3-\ln1=\ln3$.`,
    r`$J$ : ALPES, $u=x$, $v'=e^x$, donc $u'=1$, $v=e^x$. $J=[xe^x]_0^1-\displaystyle\int_0^1e^x\,dx=e-(e-1)=1$.`,
    r`$K$ : ALPES, $u=\ln x$, $v'=x$, donc $u'=\dfrac1x$, $v=\dfrac{x^2}2$. $K=\left[\dfrac{x^2}2\ln x\right]_1^e-\displaystyle\int_1^e\frac x2\,dx=\dfrac{e^2}2-\dfrac{e^2-1}4=\dfrac{e^2+1}4$.`]},
  {min:20,e:[
    r`Le plan est muni d'un repère orthonormé d'unité $2$ cm.`,
    r`1) Calculer, en cm², l'aire du domaine compris entre les courbes de $f(x)=x$ et $g(x)=x^2$ sur $[0,1]$.`,
    r`2) Calculer, en unités de volume, le volume engendré par la rotation autour de $(Ox)$ de la courbe de $h(x)=\sqrt x$ sur $[0,4]$.`],
   s:[
    r`1) Sur $[0,1]$, $x-x^2=x(1-x)\ge0$, donc $A=\displaystyle\int_0^1(x-x^2)\,dx=\left[\dfrac{x^2}2-\dfrac{x^3}3\right]_0^1=\dfrac16$ u.a. Or $1$ u.a. $=2\times2=4$ cm², donc $A=\dfrac46=\dfrac23$ cm².`,
    r`2) $V=\pi\displaystyle\int_0^4(\sqrt x)^2\,dx=\pi\left[\dfrac{x^2}2\right]_0^4=8\pi$ u.v.`]}]},

{ id:"logexp", m:"math", fr:"Logarithme et exponentielle", ar:"اللوغاريتم والدالة الأسية",
  resume:[
  ["Fonction ln",[
    r`Définie sur $]0,+\infty[$ ; $\ln1=0$, $\ln e=1$, $(\ln x)'=\dfrac1x$, $(\ln u)'=\dfrac{u'}u$.`,
    r`$\ln(ab)=\ln a+\ln b$, $\ln\dfrac ab=\ln a-\ln b$, $\ln a^n=n\ln a$, $\ln\sqrt a=\dfrac12\ln a$ (avec $a>0$, $b>0$).`]],
  ["Fonction exp",[
    r`Définie sur $\mathbb R$, $e^x>0$ ; $(e^x)'=e^x$, $(e^u)'=u'e^u$.`,
    r`$e^{a+b}=e^ae^b$, $e^{a-b}=\dfrac{e^a}{e^b}$, $(e^a)^n=e^{na}$.`,
    r`$e^{\ln x}=x$ pour $x>0$ ; $\ln(e^x)=x$ pour tout réel $x$.`]],
  "FIG:lnexp",
  ["Limites à connaître",[
    r`$\lim_{+\infty}\ln x=+\infty$, $\lim_{0^+}\ln x=-\infty$, $\lim_{+\infty}\dfrac{\ln x}x=0$, $\lim_{0^+}x\ln x=0$, $\lim_{x\to0}\dfrac{\ln(1+x)}x=1$.`,
    r`$\lim_{+\infty}e^x=+\infty$, $\lim_{-\infty}e^x=0$, $\lim_{+\infty}\dfrac{e^x}x=+\infty$, $\lim_{-\infty}xe^x=0$, $\lim_{x\to0}\dfrac{e^x-1}x=1$.`]]],
  qcm:[
  [r`$\ln8-\ln2$ est égal à :`,r`$2\ln2$`,r`$\ln6$`,r`$\ln16$`,r`$4$`,r`$\ln\dfrac82=\ln4=2\ln2$.`],
  [r`$e^{2\ln3}$ est égal à :`,r`$9$`,r`$6$`,r`$8$`,r`$2e^3$`,r`$e^{\ln3^2}=9$.`],
  [r`La solution de $\ln x=2$ est :`,r`$e^2$`,r`$2e$`,r`$\ln2$`,r`$\dfrac{e}{2}$`,r`$x=e^2$.`],
  [r`Le domaine de définition de $\ln(x-3)$ est :`,r`$]3,+\infty[$`,r`$[3,+\infty[$`,r`$]0,+\infty[$`,r`$]-\infty,3[$`,r`Il faut $x-3>0$.`],
  [r`La dérivée de $\ln(2x+1)$ est :`,r`$\dfrac2{2x+1}$`,r`$\dfrac1{2x+1}$`,r`$\dfrac1{2x}$`,r`$2\ln(2x+1)$`,r`$\dfrac{u'}u$ avec $u=2x+1$.`],
  [r`La dérivée de $xe^x$ est :`,r`$(x+1)e^x$`,r`$e^x$`,r`$xe^x$`,r`$x+e^x$`,r`$1\times e^x+xe^x$.`],
  [r`$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}$ est égale à :`,r`$0$`,r`$+\infty$`,r`$1$`,r`$-\infty$`,r`Croissance comparée : $x$ l'emporte sur $\ln x$.`],
  [r`$\displaystyle\lim_{x\to0}\frac{e^x-1}{x}$ est égale à :`,r`$1$`,r`$0$`,r`$+\infty$`,r`$e$`,r`C'est le nombre dérivé de $e^x$ en $0$.`],
  [r`L'ensemble des solutions de $e^x<1$ est :`,r`$]-\infty,0[$`,r`$]0,+\infty[$`,r`$]-\infty,1[$`,r`$\varnothing$`,r`$e^x<e^0$ équivaut à $x<0$.`],
  [r`L'équation $e^{2x}-3e^x+2=0$ a pour solutions :`,r`$0$ et $\ln2$`,r`$1$ et $2$`,r`$0$ et $2$`,r`$1$ et $\ln2$`,r`On pose $X=e^x$ : $X^2-3X+2=0$ donne $X=1$ ou $X=2$.`]],
  exos:[
  {min:35,e:[
    r`Soit $f(x)=\dfrac{\ln x}x$ définie sur $]0,+\infty[$ et $(C)$ sa courbe.`,
    r`1) Calculer les limites en $0^+$ et en $+\infty$ ; interpréter.`,
    r`2) Calculer $f'(x)$ et étudier les variations de $f$.`,
    r`3) Écrire l'équation de la tangente à $(C)$ au point d'abscisse $1$.`,
    r`4) Calculer l'aire comprise entre $(C)$, l'axe $(Ox)$ et les droites $x=1$ et $x=e$.`],
   s:[
    r`1) En $0^+$ : $\ln x\to-\infty$ et $\dfrac1x\to+\infty$, donc $f\to-\infty$ : asymptote $x=0$. En $+\infty$ : $\dfrac{\ln x}x\to0$ : asymptote $y=0$.`,
    r`2) $f'(x)=\dfrac{\frac1x\times x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$, positif si $x<e$. $f$ est croissante sur $]0,e]$, décroissante sur $[e,+\infty[$, avec un maximum $f(e)=\dfrac1e$.`,
    r`3) $f(1)=0$ et $f'(1)=1$ : $y=x-1$.`,
    r`4) Sur $[1,e]$, $f\ge0$ et $f=u'u$ avec $u=\ln x$. $A=\left[\dfrac{(\ln x)^2}2\right]_1^e=\dfrac12$ u.a.`]},
  {min:35,e:[
    r`Soit $f(x)=(x+1)e^{-x}$ définie sur $\mathbb R$.`,
    r`1) Calculer les limites en $-\infty$ et en $+\infty$.`,
    r`2) Calculer $f'(x)$ et dresser le tableau de variation.`,
    r`3) Montrer que $F(x)=-(x+2)e^{-x}$ est une primitive de $f$.`,
    r`4) En déduire $\displaystyle\int_0^1f(x)\,dx$.`],
   s:[
    r`1) En $-\infty$ : $x+1\to-\infty$ et $e^{-x}\to+\infty$, donc $f\to-\infty$. En $+\infty$ : $f(x)=\dfrac x{e^x}+\dfrac1{e^x}\to0$, donc $y=0$ est asymptote horizontale.`,
    r`2) $f'(x)=e^{-x}-(x+1)e^{-x}=-xe^{-x}$, du signe de $-x$. $f$ croît sur $]-\infty,0]$ de $-\infty$ à $f(0)=1$, puis décroît sur $[0,+\infty[$ de $1$ à $0$.`,
    r`3) $F'(x)=-e^{-x}+(x+2)e^{-x}=(x+1)e^{-x}=f(x)$.`,
    r`4) $\displaystyle\int_0^1f(x)\,dx=F(1)-F(0)=-\dfrac3e+2=2-\dfrac3e$.`]}]},

{ id:"equadiff", m:"math", fr:"Équations différentielles", ar:"المعادلات التفاضلية",
  resume:[
  ["Premier ordre",[
    r`$y'=ay$ : $y=Ce^{ax}$, avec $C\in\mathbb R$.`,
    r`$y'=ay+b$ ($a\neq0$) : $y=Ce^{ax}-\dfrac ba$.`,
    r`Une condition initiale $y(x_0)=y_0$ détermine la constante $C$.`]],
  ["Second ordre : équation caractéristique",[
    r`$ay''+by'+cy=0$ a pour équation caractéristique $ar^2+br+c=0$.`,
    r`$\Delta>0$ : $y=Ae^{r_1x}+Be^{r_2x}$.`,
    r`$\Delta=0$ : $y=(Ax+B)e^{r_0x}$.`,
    r`$\Delta<0$, racines $\alpha\pm i\beta$ : $y=e^{\alpha x}(A\cos\beta x+B\sin\beta x)$.`]],
  ["Cas particuliers",[
    r`$y''+\omega^2y=0$ : $y=A\cos\omega x+B\sin\omega x$.`,
    r`$y''-\omega^2y=0$ : $y=Ae^{\omega x}+Be^{-\omega x}$.`]]],
  qcm:[
  [r`Les solutions de $y'=3y$ sont :`,r`$Ce^{3x}$`,r`$Ce^{-3x}$`,r`$3e^{Cx}$`,r`$3x+C$`,r`Forme $y'=ay$ avec $a=3$.`],
  [r`Les solutions de $y'+2y=0$ sont :`,r`$Ce^{-2x}$`,r`$Ce^{2x}$`,r`$-2x+C$`,r`$C\cos2x$`,r`$y'=-2y$ donc $a=-2$.`],
  [r`Les solutions de $y'=2y-6$ sont :`,r`$Ce^{2x}+3$`,r`$Ce^{2x}-3$`,r`$Ce^{-2x}+3$`,r`$Ce^{2x}-6$`,r`$-\dfrac ba=-\dfrac{-6}2=3$.`],
  [r`La solution de $y'=y$ telle que $y(0)=2$ est :`,r`$2e^x$`,r`$e^{2x}$`,r`$e^x+1$`,r`$2e^{-x}$`,r`$y=Ce^x$ et $C=2$.`],
  [r`Les solutions de $y''+9y=0$ sont :`,r`$A\cos3x+B\sin3x$`,r`$Ae^{3x}+Be^{-3x}$`,r`$A\cos9x+B\sin9x$`,r`$(Ax+B)e^{3x}$`,r`$\omega^2=9$ donc $\omega=3$.`],
  [r`Les solutions de $y''-4y=0$ sont :`,r`$Ae^{2x}+Be^{-2x}$`,r`$A\cos2x+B\sin2x$`,r`$Ae^{4x}+Be^{-4x}$`,r`$(Ax+B)e^{2x}$`,r`$r^2-4=0$ donne $r=\pm2$.`],
  [r`L'équation caractéristique de $y''-5y'+6y=0$ a pour racines :`,r`$2$ et $3$`,r`$-2$ et $-3$`,r`$1$ et $6$`,r`$-1$ et $6$`,r`$r^2-5r+6=(r-2)(r-3)$.`],
  [r`Les solutions de $y''-2y'+y=0$ sont :`,r`$(Ax+B)e^x$`,r`$Ae^x+Be^{-x}$`,r`$A\cos x+B\sin x$`,r`$(Ax+B)e^{2x}$`,r`$(r-1)^2=0$ : racine double $1$.`],
  [r`Les solutions de $y''+2y'+2y=0$ sont :`,r`$e^{-x}(A\cos x+B\sin x)$`,r`$e^x(A\cos x+B\sin x)$`,r`$Ae^{-x}+Be^{-2x}$`,r`$e^{-x}(A\cos2x+B\sin2x)$`,r`$\Delta=-4$, racines $-1\pm i$.`],
  [r`La fonction $e^{-x}$ est solution de :`,r`$y'+y=0$`,r`$y'-y=0$`,r`$y''+y=0$`,r`$y'=1$`,r`$y'=-e^{-x}=-y$.`]],
  exos:[
  {min:20,e:[
    r`On considère l'équation $(E)$ : $y'+2y=4$.`,
    r`1) Résoudre $(E)$.`,r`2) Déterminer la solution $f$ telle que $f(0)=5$.`,r`3) Calculer $\lim_{x\to+\infty}f(x)$ et $\displaystyle\int_0^1f(x)\,dx$.`],
   s:[
    r`1) $y'=-2y+4$ : $a=-2$, $b=4$, donc $y=Ce^{-2x}-\dfrac4{-2}=Ce^{-2x}+2$.`,
    r`2) $f(0)=C+2=5$ donc $C=3$ et $f(x)=3e^{-2x}+2$.`,
    r`3) $\lim_{+\infty}e^{-2x}=0$ donc $\lim_{+\infty}f=2$. $\displaystyle\int_0^1f=\left[-\dfrac32e^{-2x}+2x\right]_0^1=\dfrac72-\dfrac32e^{-2}$.`]},
  {min:25,e:[
    r`1) Résoudre $y''-3y'+2y=0$, puis trouver la solution $f$ vérifiant $f(0)=1$ et $f'(0)=3$.`,
    r`2) Résoudre $y''+4y=0$, puis trouver la solution $g$ vérifiant $g(0)=1$ et $g'(0)=2$.`,
    r`3) Écrire $g(x)$ sous la forme $R\cos(2x-\varphi)$.`],
   s:[
    r`1) $r^2-3r+2=0$ : $r=1$ ou $r=2$, donc $y=Ae^x+Be^{2x}$. $A+B=1$ et $A+2B=3$ donnent $B=2$, $A=-1$ : $f(x)=2e^{2x}-e^x$.`,
    r`2) $\omega=2$ : $y=A\cos2x+B\sin2x$. $g(0)=A=1$ et $g'(0)=2B=2$ donc $B=1$ : $g(x)=\cos2x+\sin2x$.`,
    r`3) $R=\sqrt{1^2+1^2}=\sqrt2$, $\cos\varphi=\sin\varphi=\dfrac1{\sqrt2}$ donc $\varphi=\dfrac\pi4$ : $g(x)=\sqrt2\cos\left(2x-\dfrac\pi4\right)$.`]}]},

{ id:"probabilites", m:"math", fr:"Probabilités", ar:"الاحتمالات",
  resume:[
  ["Dénombrement",[
    r`Tirages successifs avec remise : $n^p$.`,
    r`Tirages successifs sans remise : $A_n^p=\dfrac{n!}{(n-p)!}$.`,
    r`Tirages simultanés : $C_n^p=\dfrac{n!}{p!\,(n-p)!}$.`]],
  ["Probabilités",[
    r`Équiprobabilité : $p(A)=\dfrac{\text{cas favorables}}{\text{cas possibles}}$.`,
    r`$p(\bar A)=1-p(A)$ ; $p(A\cup B)=p(A)+p(B)-p(A\cap B)$.`,
    r`Probabilité conditionnelle : $p_B(A)=\dfrac{p(A\cap B)}{p(B)}$ avec $p(B)\neq0$.`,
    r`Indépendance : $p(A\cap B)=p(A)\times p(B)$.`,
    r`Probabilités totales : $p(A)=p(B)\,p_B(A)+p(\bar B)\,p_{\bar B}(A)$.`]],
  ["Variable aléatoire",[
    r`Espérance : $E(X)=\sum x_ip_i$.`,
    r`Variance : $V(X)=\sum x_i^2p_i-[E(X)]^2$ ; écart-type : $\sigma(X)=\sqrt{V(X)}$.`]],
  ["Loi binomiale",[
    r`$n$ épreuves identiques et indépendantes, succès de probabilité $p$ : $p(X=k)=C_n^kp^k(1-p)^{n-k}$.`,
    r`$E(X)=np$ et $V(X)=np(1-p)$.`]]],
  qcm:[
  [r`$C_5^2$ est égal à :`,r`$10$`,r`$20$`,r`$25$`,r`$7$`,r`$\dfrac{5\times4}{2}=10$.`],
  [r`Le nombre de tirages successifs sans remise de 2 boules parmi 6 est :`,r`$30$`,r`$36$`,r`$15$`,r`$12$`,r`$A_6^2=6\times5=30$.`],
  [r`Si $p(A)=0{,}3$ alors $p(\bar A)$ vaut :`,r`$0{,}7$`,r`$0{,}3$`,r`$-0{,}3$`,r`$1{,}3$`,r`$1-0{,}3=0{,}7$.`],
  [r`$p(A)=0{,}5$, $p(B)=0{,}4$, $p(A\cap B)=0{,}2$. Alors $p(A\cup B)$ vaut :`,r`$0{,}7$`,r`$0{,}9$`,r`$1{,}1$`,r`$0{,}2$`,r`$0{,}5+0{,}4-0{,}2=0{,}7$.`],
  [r`Avec les données $p(A)=0{,}5$, $p(B)=0{,}4$, $p(A\cap B)=0{,}2$, les évènements $A$ et $B$ sont :`,r`indépendants`,r`incompatibles`,r`contraires`,r`impossibles`,r`$0{,}5\times0{,}4=0{,}2=p(A\cap B)$.`],
  [r`On lance un dé équilibré. La probabilité d'obtenir un multiple de 3 est :`,r`$\dfrac13$`,r`$\dfrac12$`,r`$\dfrac16$`,r`$\dfrac23$`,r`Cas favorables : 3 et 6, soit $\dfrac26$.`],
  [r`$X$ suit la loi binomiale de paramètres $n=10$ et $p=0{,}2$. $E(X)$ vaut :`,r`$2$`,r`$1{,}6$`,r`$5$`,r`$0{,}2$`,r`$E(X)=np=2$.`],
  [r`On lance 3 fois une pièce équilibrée. La probabilité d'obtenir exactement 2 fois pile est :`,r`$\dfrac38$`,r`$\dfrac14$`,r`$\dfrac12$`,r`$\dfrac23$`,r`$C_3^2\left(\dfrac12\right)^3=\dfrac38$.`],
  [r`$p(A\cap B)=0{,}12$ et $p(B)=0{,}4$. Alors $p_B(A)$ vaut :`,r`$0{,}3$`,r`$0{,}048$`,r`$0{,}52$`,r`$0{,}28$`,r`$\dfrac{0{,}12}{0{,}4}=0{,}3$.`],
  [r`$X$ prend les valeurs $0$, $1$, $2$ avec les probabilités $\dfrac14$, $\dfrac12$, $\dfrac14$. $V(X)$ vaut :`,r`$\dfrac12$`,r`$1$`,r`$\dfrac32$`,r`$\dfrac14$`,r`$E(X)=1$ et $E(X^2)=\dfrac12+1=\dfrac32$, donc $V=\dfrac32-1$.`]],
  exos:[
  {min:30,e:[
    r`Une urne contient 5 boules rouges et 3 boules vertes. On tire simultanément 3 boules.`,
    r`1) Calculer le nombre de tirages possibles.`,r`2) Soit $X$ le nombre de boules vertes tirées. Déterminer la loi de probabilité de $X$.`,r`3) Calculer $E(X)$ et $V(X)$.`],
   s:[
    r`1) $C_8^3=\dfrac{8\times7\times6}{6}=56$.`,
    r`2) $X\in\{0,1,2,3\}$. $p(X=0)=\dfrac{C_5^3}{56}=\dfrac{10}{56}$ ; $p(X=1)=\dfrac{C_3^1C_5^2}{56}=\dfrac{30}{56}$ ; $p(X=2)=\dfrac{C_3^2C_5^1}{56}=\dfrac{15}{56}$ ; $p(X=3)=\dfrac{C_3^3}{56}=\dfrac1{56}$. Vérification : la somme vaut $1$.`,
    r`3) $E(X)=\dfrac{30+2\times15+3\times1}{56}=\dfrac{63}{56}=\dfrac98$.`,
    r`$V(X)=\dfrac{30+4\times15+9}{56}-\left(\dfrac98\right)^2=\dfrac{99}{56}-\dfrac{81}{64}=\dfrac{225}{448}\approx0{,}50$.`]},
  {min:25,e:[
    r`Une usine a deux machines. $A$ produit 60 % des pièces, dont 2 % sont défectueuses ; $B$ produit 40 % des pièces, dont 5 % sont défectueuses. On choisit une pièce au hasard et on note $D$ : « la pièce est défectueuse ».`,
    r`1) Calculer $p(D)$.`,r`2) La pièce est défectueuse. Quelle est la probabilité qu'elle provienne de $B$ ?`,r`3) On choisit 10 pièces de façon indépendante. Calculer la probabilité qu'au moins une soit défectueuse.`],
   s:[
    r`1) Probabilités totales : $p(D)=0{,}6\times0{,}02+0{,}4\times0{,}05=0{,}012+0{,}020=0{,}032$.`,
    r`2) $p_D(B)=\dfrac{p(B\cap D)}{p(D)}=\dfrac{0{,}020}{0{,}032}=0{,}625$.`,
    r`3) Le nombre $Y$ de pièces défectueuses suit la loi binomiale $(10\,;\,0{,}032)$. $p(Y\ge1)=1-p(Y=0)=1-0{,}968^{10}\approx0{,}28$.`]}]},

/* ========================== PHYSIQUE - CHIMIE ========================== */
{ id:"pesanteur", m:"pc", fr:"Mouvement dans le champ de pesanteur", ar:"الحركة في مجال الثقالة",
  resume:[
  ["Méthode en dynamique",[
    r`Système, référentiel galiléen, bilan des forces, schéma, puis théorème du centre d'inertie : $\sum\vec F=m\vec a$.`,
    r`Théorème de l'énergie cinétique : $\Delta E_c=\sum W(\vec F)$ avec $E_c=\dfrac12mv^2$.`,
    r`Mouvement uniformément varié : $v=at+v_0$, $x=\dfrac12at^2+v_0t+x_0$, $v^2-v_0^2=2a(x-x_0)$.`]],
  "FIG:projectile",
  ["Projectile sans frottement",[
    r`Seul le poids agit : $m\vec g=m\vec a$ donc $\vec a=\vec g$, soit $a_x=0$ et $a_y=-g$.`,
    r`$v_x=v_0\cos\alpha$ et $v_y=-gt+v_0\sin\alpha$.`,
    r`$x=(v_0\cos\alpha)t$ et $y=-\dfrac12gt^2+(v_0\sin\alpha)t$ (départ à l'origine).`,
    r`Trajectoire : $y=-\dfrac{g}{2v_0^2\cos^2\alpha}x^2+x\tan\alpha$ (parabole).`,
    r`Flèche ($v_y=0$) : $h=\dfrac{v_0^2\sin^2\alpha}{2g}$. Portée ($y=0$) : $d=\dfrac{v_0^2\sin2\alpha}g$.`]],
  "FIG:incline",
  ["Plan incliné",[
    r`Sans frottement : $a=g\sin\alpha$ et $R=mg\cos\alpha$.`,
    r`Avec une force de frottement $f$ à la descente : $a=g\sin\alpha-\dfrac fm$.`]]],
  qcm:[
  [r`En l'absence de frottement, l'accélération d'un projectile est :`,r`$\vec g$`,r`nulle`,r`$-\vec g$`,r`$\vec v_0$`,r`$m\vec g=m\vec a$ donc $\vec a=\vec g$.`],
  [r`La projection horizontale du mouvement d'un projectile est un mouvement :`,r`uniforme`,r`accéléré`,r`retardé`,r`circulaire`,r`$a_x=0$ donc $v_x$ est constante.`],
  [r`Au sommet de la trajectoire :`,r`$v_y=0$`,r`$v=0$`,r`$v_x=0$`,r`$a=0$`,r`La vitesse est horizontale au sommet : $v=v_0\cos\alpha$.`],
  [r`Pour $v_0$ donnée, la portée est maximale pour :`,r`$\alpha=45^\circ$`,r`$\alpha=30^\circ$`,r`$\alpha=60^\circ$`,r`$\alpha=90^\circ$`,r`$\sin2\alpha=1$ donc $2\alpha=90^\circ$.`],
  [r`Sur un plan incliné sans frottement, l'accélération d'un solide abandonné est :`,r`$g\sin\alpha$`,r`$g\cos\alpha$`,r`$g$`,r`$g\tan\alpha$`,r`Projection de $m\vec g+\vec R=m\vec a$ sur la ligne de plus grande pente.`],
  [r`L'accélération sur un plan incliné sans frottement dépend de :`,r`l'angle $\alpha$ et $g$`,r`la masse du solide`,r`la masse et l'angle`,r`la vitesse initiale`,r`$a=g\sin\alpha$ ne contient pas $m$.`],
  [r`Un solide lâché sans vitesse tombe en chute libre ($g=10$ m/s²). Sa vitesse après $2$ s est :`,r`$20$ m/s`,r`$10$ m/s`,r`$5$ m/s`,r`$40$ m/s`,r`$v=gt=20$ m/s.`],
  [r`Une bille est lancée horizontalement d'une hauteur $h=5$ m ($g=10$ m/s²). Elle touche le sol au bout de :`,r`$1$ s`,r`$0{,}5$ s`,r`$2$ s`,r`une durée qui dépend de $v_0$`,r`$h=\dfrac12gt^2$ donc $t=\sqrt{\dfrac{2h}g}=1$ s.`],
  [r`Le travail du poids lors d'une descente de hauteur $h$ est :`,r`$+mgh$`,r`$-mgh$`,r`$0$`,r`$mg$`,r`Le poids est moteur à la descente.`],
  [r`La trajectoire d'un projectile lancé avec $\vec v_0$ non verticale est :`,r`une parabole`,r`un cercle`,r`une droite`,r`une ellipse centrée sur $O$`,r`$y$ est un polynôme du second degré en $x$.`]],
  exos:[
  {min:30,e:[
    r`Un joueur tire un ballon posé au sol en $O$ avec une vitesse $v_0=20$ m/s faisant un angle $\alpha=30^\circ$ avec l'horizontale. On néglige les frottements, $g=10$ m/s².`,
    r`1) Établir les équations horaires et l'équation de la trajectoire.`,
    r`2) Calculer la flèche et la portée.`,
    r`3) Le but, de hauteur $2{,}44$ m, est à $30$ m de $O$. Le ballon entre-t-il dans le but ?`],
   s:[
    r`1) Système : le ballon ; référentiel terrestre supposé galiléen ; seule force : le poids. $m\vec g=m\vec a$ donc $\vec a=\vec g$ : $a_x=0$, $a_y=-g$.`,
    r`$x=(v_0\cos\alpha)t=17{,}3\,t$ et $y=-\dfrac12gt^2+(v_0\sin\alpha)t=-5t^2+10t$.`,
    r`On remplace $t=\dfrac x{v_0\cos\alpha}$ : $y=-\dfrac{g}{2v_0^2\cos^2\alpha}x^2+x\tan\alpha=-\dfrac{x^2}{60}+0{,}577x$.`,
    r`2) Flèche : $h=\dfrac{v_0^2\sin^2\alpha}{2g}=\dfrac{400\times0{,}25}{20}=5$ m. Portée : $d=\dfrac{v_0^2\sin2\alpha}g=\dfrac{400\times0{,}866}{10}\approx34{,}6$ m.`,
    r`3) Pour $x=30$ m : $y=-15+17{,}3\approx2{,}3$ m. Comme $0<2{,}3<2{,}44$, le ballon entre dans le but.`]},
  {min:30,e:[
    r`Un solide de masse $m=0{,}5$ kg part sans vitesse du point $A$ d'un plan incliné de $\alpha=30^\circ$, sans frottement, et arrive en $B$ tel que $AB=1{,}6$ m. Il aborde ensuite un plan horizontal où la force de frottement vaut $f=1$ N. $g=10$ m/s².`,
    r`1) Calculer l'accélération entre $A$ et $B$ et l'intensité de la réaction du plan.`,r`2) Calculer la vitesse en $B$.`,r`3) Quelle distance $BC$ parcourt-il avant de s'arrêter ?`],
   s:[
    r`1) $\vec P+\vec R=m\vec a$. Suivant la pente : $mg\sin\alpha=ma$ donc $a=g\sin\alpha=5$ m/s². Perpendiculairement : $R=mg\cos\alpha=5\times0{,}866\approx4{,}33$ N.`,
    r`2) $v_B^2-0=2a\,AB=2\times5\times1{,}6=16$ donc $v_B=4$ m/s.`,
    r`3) Sur $BC$ : $-f=ma'$ donc $a'=-\dfrac1{0{,}5}=-2$ m/s². $0-v_B^2=2a'\,BC$ donc $BC=\dfrac{16}4=4$ m.`]}]},

{ id:"champe", m:"pc", fr:"Particules dans un champ électrique", ar:"جسيمات مشحونة في مجال كهربائي",
  resume:[
  ["Force et champ",[
    r`Force électrique : $\vec F=q\vec E$. Même sens que $\vec E$ si $q>0$, sens contraire si $q<0$.`,
    r`Entre deux plaques parallèles : $E=\dfrac Ud$, $\vec E$ dirigé de la plaque positive vers la plaque négative.`,
    r`On néglige le poids devant la force électrique.`]],
  ["Accélération des particules",[
    r`Départ sans vitesse sous la tension $U_0$ : $\dfrac12mv_0^2=|q|U_0$ donc $v_0=\sqrt{\dfrac{2|q|U_0}m}$.`]],
  "FIG:condensateur",
  ["Déviation entre les plaques",[
    r`$\vec v_0\perp\vec E$ : $a=\dfrac{|q|E}m=\dfrac{|q|U}{md}$.`,
    r`$x=v_0t$ et $y=\dfrac12at^2$ donc $y=\dfrac{|q|U}{2mdv_0^2}x^2$ (parabole).`,
    r`À la sortie ($x=\ell$) : $y_S=\dfrac{|q|U\ell^2}{2mdv_0^2}$ et $\tan\theta=\dfrac{|q|U\ell}{mdv_0^2}$.`,
    r`Condition de sortie : $y_S<\dfrac d2$ (entrée au milieu des plaques).`,
    r`Après la sortie : mouvement rectiligne uniforme. Déflexion sur l'écran : $Y=D\tan\theta$, $D$ étant la distance du milieu des plaques à l'écran.`]]],
  qcm:[
  [r`La force subie par une charge $q$ dans un champ $\vec E$ est :`,r`$q\vec E$`,r`$\dfrac{\vec E}q$`,r`$q\vec v$`,r`$qU$`,r`Définition du champ électrique.`],
  [r`Un électron placé dans un champ $\vec E$ subit une force :`,r`de sens contraire à $\vec E$`,r`de même sens que $\vec E$`,r`perpendiculaire à $\vec E$`,r`nulle`,r`$q=-e<0$.`],
  [r`$U=200$ V et $d=4$ cm. Le champ entre les plaques vaut :`,r`$5000$ V/m`,r`$50$ V/m`,r`$800$ V/m`,r`$8$ V/m`,r`$E=\dfrac{200}{0{,}04}=5000$ V/m.`],
  [r`Entre deux plaques, le champ $\vec E$ est dirigé :`,r`de la plaque positive vers la négative`,r`de la plaque négative vers la positive`,r`parallèlement aux plaques`,r`selon $\vec v_0$`,r`$\vec E$ est dirigé vers les potentiels décroissants.`],
  [r`La trajectoire d'un électron entrant avec $\vec v_0\perp\vec E$ est, entre les plaques :`,r`une parabole`,r`un cercle`,r`une droite`,r`une hélice`,r`$y$ est proportionnel à $x^2$.`],
  [r`Après la sortie du champ, le mouvement de la particule est :`,r`rectiligne uniforme`,r`parabolique`,r`circulaire uniforme`,r`rectiligne accéléré`,r`Aucune force : principe d'inertie.`],
  [r`Une particule est accélérée sans vitesse initiale sous $U_0$. Si $U_0$ est multipliée par 4, la vitesse est multipliée par :`,r`$2$`,r`$4$`,r`$16$`,r`$\sqrt2$`,r`$v=\sqrt{\dfrac{2|q|U_0}m}$.`],
  [r`$1$ eV est égal à :`,r`$1{,}6\times10^{-19}$ J`,r`$1{,}6\times10^{19}$ J`,r`$9{,}1\times10^{-31}$ J`,r`$1$ J`,r`Énergie d'un électron accéléré sous 1 V.`],
  [r`La déviation $y_S$ à la sortie des plaques est :`,r`proportionnelle à $U$`,r`inversement proportionnelle à $U$`,r`proportionnelle à $U^2$`,r`indépendante de $U$`,r`$y_S=\dfrac{|q|U\ell^2}{2mdv_0^2}$.`],
  [r`Si la vitesse d'entrée $v_0$ double, la déviation $y_S$ est :`,r`divisée par $4$`,r`divisée par $2$`,r`multipliée par $2$`,r`inchangée`,r`$y_S$ est inversement proportionnelle à $v_0^2$.`]],
  exos:[
  {min:35,e:[
    r`Des électrons, émis sans vitesse, sont accélérés sous une tension $U_0$ et entrent en $O$, au milieu de deux plaques horizontales, avec $v_0=2\times10^7$ m/s perpendiculaire à $\vec E$. $\ell=5$ cm, $d=2$ cm, $U=100$ V. $e=1{,}6\times10^{-19}$ C, $m=9{,}1\times10^{-31}$ kg.`,
    r`1) Calculer $U_0$.`,r`2) Calculer $E$ puis l'accélération des électrons entre les plaques.`,r`3) Calculer la déviation $y_S$ à la sortie. Les électrons sortent-ils ?`,r`4) L'écran est à $D=20$ cm du milieu des plaques. Calculer la déflexion $Y$.`],
   s:[
    r`1) $\dfrac12mv_0^2=eU_0$ donc $U_0=\dfrac{mv_0^2}{2e}=\dfrac{9{,}1\times10^{-31}\times4\times10^{14}}{3{,}2\times10^{-19}}\approx1{,}14\times10^3$ V.`,
    r`2) $E=\dfrac Ud=\dfrac{100}{0{,}02}=5000$ V/m ; $a=\dfrac{eE}m=\dfrac{1{,}6\times10^{-19}\times5000}{9{,}1\times10^{-31}}\approx8{,}8\times10^{14}$ m/s².`,
    r`3) Durée de traversée : $t=\dfrac\ell{v_0}=2{,}5\times10^{-9}$ s. $y_S=\dfrac12at^2\approx2{,}7\times10^{-3}$ m $=2{,}7$ mm. Comme $y_S<\dfrac d2=10$ mm, ils sortent.`,
    r`4) $\tan\theta=\dfrac{a\ell}{v_0^2}=\dfrac{8{,}8\times10^{14}\times0{,}05}{4\times10^{14}}\approx0{,}11$. $Y=D\tan\theta=20\times0{,}11\approx2{,}2$ cm.`]},
  {min:20,e:[
    r`On reprend un faisceau d'électrons de vitesse $v_0=2\times10^7$ m/s entrant au milieu de deux plaques ($\ell=5$ cm, $d=2$ cm).`,
    r`1) Établir la condition sur $U$ pour que les électrons sortent des plaques.`,r`2) Calculer la tension maximale.`,r`3) Quel est le mouvement après la sortie ? Justifier.`],
   s:[
    r`1) $y_S=\dfrac{eU\ell^2}{2mdv_0^2}<\dfrac d2$ donc $U<\dfrac{md^2v_0^2}{e\ell^2}$.`,
    r`2) $U_{max}=\dfrac{9{,}1\times10^{-31}\times(0{,}02)^2\times(2\times10^7)^2}{1{,}6\times10^{-19}\times(0{,}05)^2}=364$ V.`,
    r`3) Hors des plaques $\vec E=\vec0$ et le poids est négligeable : $\sum\vec F=\vec0$. D'après le principe d'inertie, le mouvement est rectiligne uniforme.`]}]},

{ id:"satellites", m:"pc", fr:"Satellites", ar:"الأقمار الاصطناعية",
  resume:[
  ["Gravitation",[
    r`Loi de Newton : $F=G\dfrac{m_Am_B}{r^2}$, avec $G=6{,}67\times10^{-11}$ SI.`,
    r`Champ à l'altitude $h$ : $g_h=\dfrac{GM}{(R+h)^2}=g_0\dfrac{R^2}{(R+h)^2}$. Au sol : $g_0=\dfrac{GM}{R^2}$.`]],
  "FIG:satellite",
  ["Mouvement circulaire uniforme",[
    r`Référentiel géocentrique. La force est centripète : $\vec a$ est normale et $a_T=\dfrac{dv}{dt}=0$, donc $v$ est constante.`,
    r`$g_h=\dfrac{v^2}r$ avec $r=R+h$ donne $v=\sqrt{\dfrac{GM}r}=\sqrt{\dfrac{g_0R^2}{r}}$.`,
    r`Période : $T=\dfrac{2\pi r}v=2\pi\sqrt{\dfrac{r^3}{GM}}$.`,
    r`3e loi de Kepler : $\dfrac{T^2}{r^3}=\dfrac{4\pi^2}{GM}$ = constante.`]],
  ["Satellite géostationnaire",[
    r`Il est fixe par rapport à la Terre : orbite dans le plan équatorial, même sens de rotation que la Terre, $T\approx86164$ s, $h\approx36000$ km.`]]],
  qcm:[
  [r`Le mouvement d'un satellite terrestre s'étudie dans le référentiel :`,r`géocentrique`,r`terrestre`,r`héliocentrique`,r`lié au satellite`,r`Centre de la Terre et trois étoiles fixes.`],
  [r`La vitesse d'un satellite en orbite circulaire de rayon $r$ est :`,r`$\sqrt{\dfrac{GM}{r}}$`,r`$\sqrt{GMr}$`,r`$\dfrac{GM}{r^2}$`,r`$\sqrt{\dfrac{GM}{r^3}}$`,r`$\dfrac{v^2}r=\dfrac{GM}{r^2}$.`],
  [r`La vitesse d'un satellite dépend de sa masse :`,r`non, jamais`,r`oui, elle augmente avec $m$`,r`oui, elle diminue avec $m$`,r`seulement à basse altitude`,r`$m$ se simplifie dans $m\vec g_h=m\vec a$.`],
  [r`Quand l'altitude augmente, la période du satellite :`,r`augmente`,r`diminue`,r`reste constante`,r`s'annule`,r`$T=2\pi\sqrt{\dfrac{r^3}{GM}}$ croît avec $r$.`],
  [r`Le rapport constant de la 3e loi de Kepler est :`,r`$\dfrac{T^2}{r^3}$`,r`$\dfrac{T^3}{r^2}$`,r`$\dfrac Tr$`,r`$\dfrac{T^2}{r^2}$`,r`$\dfrac{T^2}{r^3}=\dfrac{4\pi^2}{GM}$.`],
  [r`À une altitude $h=R$, le champ de gravitation vaut :`,r`$\dfrac{g_0}4$`,r`$\dfrac{g_0}2$`,r`$g_0$`,r`$2g_0$`,r`$\dfrac{R^2}{(2R)^2}=\dfrac14$.`],
  [r`Un satellite géostationnaire tourne dans le plan :`,r`de l'équateur`,r`d'un méridien`,r`de l'écliptique`,r`passant par les pôles`,r`C'est la seule façon de rester fixe au-dessus d'un point du sol.`],
  [r`Le vecteur accélération d'un satellite en mouvement circulaire uniforme est :`,r`centripète`,r`nul`,r`tangent à la trajectoire`,r`centrifuge`,r`Il est dirigé vers le centre de la Terre.`],
  [r`Si la distance entre deux corps double, la force de gravitation est :`,r`divisée par $4$`,r`divisée par $2$`,r`multipliée par $2$`,r`multipliée par $4$`,r`$F$ est inversement proportionnelle à $r^2$.`],
  [r`La période d'un satellite géostationnaire est proche de :`,r`$24$ h`,r`$12$ h`,r`$1$ h $30$ min`,r`$365$ jours`,r`Elle est égale à la période de rotation de la Terre.`]],
  exos:[
  {min:30,e:[
    r`Un satellite décrit une orbite circulaire à l'altitude $h=600$ km. $R=6400$ km, $g_0=9{,}8$ m/s².`,
    r`1) Montrer que son mouvement est uniforme.`,r`2) Établir l'expression de $v$ en fonction de $g_0$, $R$ et $h$, puis la calculer.`,r`3) Calculer sa période.`],
   s:[
    r`1) Dans le référentiel géocentrique, la seule force est l'attraction terrestre, dirigée vers le centre : $m\vec g_h=m\vec a$. Donc $\vec a$ est normale à la trajectoire et $a_T=\dfrac{dv}{dt}=0$ : $v$ est constante.`,
    r`2) $a_N=\dfrac{v^2}{R+h}=g_h=g_0\dfrac{R^2}{(R+h)^2}$ donc $v=R\sqrt{\dfrac{g_0}{R+h}}$. $v=6{,}4\times10^6\sqrt{\dfrac{9{,}8}{7\times10^6}}\approx7{,}57\times10^3$ m/s.`,
    r`3) $T=\dfrac{2\pi(R+h)}v=\dfrac{2\pi\times7\times10^6}{7{,}57\times10^3}\approx5{,}8\times10^3$ s, soit environ $1$ h $37$ min.`]},
  {min:25,e:[
    r`On donne $R=6400$ km, $g_0=9{,}8$ m/s² et la période de rotation de la Terre $T=86164$ s.`,
    r`1) Donner les conditions pour qu'un satellite soit géostationnaire.`,r`2) Établir la 3e loi de Kepler.`,r`3) Calculer l'altitude du satellite géostationnaire et sa vitesse.`],
   s:[
    r`1) Orbite circulaire dans le plan équatorial, même sens de rotation que la Terre et même période $T$.`,
    r`2) $v^2=\dfrac{g_0R^2}r$ et $T=\dfrac{2\pi r}v$ donc $T^2=\dfrac{4\pi^2r^2}{v^2}=\dfrac{4\pi^2r^3}{g_0R^2}$, soit $\dfrac{T^2}{r^3}=\dfrac{4\pi^2}{g_0R^2}$ = constante.`,
    r`3) $r=\left(\dfrac{g_0R^2T^2}{4\pi^2}\right)^{1/3}\approx4{,}23\times10^7$ m, donc $h=r-R\approx3{,}59\times10^7$ m, soit environ $35\,900$ km. $v=\dfrac{2\pi r}T\approx3{,}08\times10^3$ m/s.`]}]},

{ id:"magnetique", m:"pc", fr:"Champ magnétique : Lorentz et Laplace", ar:"المجال المغناطيسي",
  resume:[
  ["Force de Lorentz",[
    r`$\vec F=q\,\vec v\wedge\vec B$, d'intensité $F=|q|vB|\sin\alpha|$ avec $\alpha=(\vec v,\vec B)$.`,
    r`$\vec F$ est perpendiculaire à $\vec v$ et à $\vec B$ : son travail est nul, donc la vitesse garde une valeur constante.`]],
  "FIG:lorentz",
  ["Particule avec $\\vec v_0\\perp\\vec B$",[
    r`Mouvement circulaire uniforme : $|q|v_0B=m\dfrac{v_0^2}R$.`,
    r`Rayon : $R=\dfrac{mv_0}{|q|B}$. Période : $T=\dfrac{2\pi m}{|q|B}$, indépendante de la vitesse.`]],
  ["Force de Laplace",[
    r`$\vec F=I\,\vec\ell\wedge\vec B$, d'intensité $F=I\ell B|\sin\alpha|$.`,
    r`Le sens est donné par la règle de la main droite.`]]],
  qcm:[
  [r`L'intensité de la force de Lorentz pour $\vec v\perp\vec B$ est :`,r`$|q|vB$`,r`$\dfrac{|q|v}B$`,r`$|q|E$`,r`$|q|v^2B$`,r`$\sin90^\circ=1$.`],
  [r`Le travail de la force magnétique sur une particule est :`,r`nul`,r`positif`,r`négatif`,r`égal à $|q|vB$`,r`$\vec F\perp\vec v$ à chaque instant.`],
  [r`Une particule entre avec $\vec v_0\parallel\vec B$. Son mouvement est :`,r`rectiligne uniforme`,r`circulaire uniforme`,r`parabolique`,r`rectiligne accéléré`,r`$\sin0=0$ donc $\vec F=\vec0$.`],
  [r`Le rayon de la trajectoire circulaire est :`,r`$\dfrac{mv_0}{|q|B}$`,r`$\dfrac{|q|B}{mv_0}$`,r`$\dfrac{mB}{|q|v_0}$`,r`$\dfrac{mv_0^2}{|q|B}$`,r`$|q|v_0B=\dfrac{mv_0^2}R$.`],
  [r`Si la vitesse d'entrée double, le rayon de la trajectoire :`,r`double`,r`est divisé par $2$`,r`quadruple`,r`ne change pas`,r`$R$ est proportionnel à $v_0$.`],
  [r`Si la vitesse d'entrée double, la période :`,r`ne change pas`,r`double`,r`est divisée par $2$`,r`quadruple`,r`$T=\dfrac{2\pi m}{|q|B}$ ne dépend pas de $v_0$.`],
  [r`L'unité du champ magnétique est :`,r`le tesla`,r`le weber`,r`le volt par mètre`,r`l'ampère`,r`Symbole T.`],
  [r`$I=2$ A, $\ell=10$ cm, $B=0{,}5$ T, conducteur perpendiculaire à $\vec B$. La force de Laplace vaut :`,r`$0{,}1$ N`,r`$1$ N`,r`$10$ N`,r`$0{,}4$ N`,r`$F=2\times0{,}1\times0{,}5=0{,}1$ N.`],
  [r`La force de Laplace est nulle lorsque le conducteur est :`,r`parallèle à $\vec B$`,r`perpendiculaire à $\vec B$`,r`vertical`,r`parcouru par un courant intense`,r`$\sin\alpha=0$.`],
  [r`Si on inverse le sens du courant, la force de Laplace :`,r`change de sens`,r`garde le même sens`,r`s'annule`,r`double`,r`$\vec F=I\vec\ell\wedge\vec B$ et $\vec\ell$ est orienté dans le sens de $I$.`]],
  exos:[
  {min:25,e:[
    r`Un proton pénètre avec $v_0=10^6$ m/s dans un champ magnétique uniforme $B=0{,}1$ T perpendiculaire à $\vec v_0$. $m=1{,}67\times10^{-27}$ kg, $q=1{,}6\times10^{-19}$ C. On néglige le poids.`,
    r`1) Montrer que le mouvement est uniforme, puis circulaire.`,r`2) Calculer le rayon et la période.`,r`3) Quelle est la variation d'énergie cinétique après un demi-tour ?`],
   s:[
    r`1) $\vec F=q\vec v\wedge\vec B$ est perpendiculaire à $\vec v$ : $a_T=\dfrac{dv}{dt}=0$, donc $v=v_0$. $a_N=\dfrac{v_0^2}R=\dfrac{qv_0B}m$ donc $R=\dfrac{mv_0}{qB}$ est constant. De plus $\vec a\perp\vec B$ : le mouvement est plan. Il est donc circulaire uniforme.`,
    r`2) $R=\dfrac{1{,}67\times10^{-27}\times10^6}{1{,}6\times10^{-19}\times0{,}1}\approx0{,}104$ m, soit environ $10{,}4$ cm. $T=\dfrac{2\pi R}{v_0}\approx6{,}6\times10^{-7}$ s.`,
    r`3) $W(\vec F)=0$ donc $\Delta E_c=0$.`]},
  {min:25,e:[
    r`Une tige de masse $m=20$ g et de longueur utile $\ell=10$ cm repose sur deux rails parallèles, sans frottement. Elle est parcourue par $I=5$ A dans un champ vertical uniforme $B=0{,}2$ T. $g=10$ m/s².`,
    r`1) Les rails sont horizontaux : calculer la force de Laplace et l'accélération de la tige.`,r`2) Calculer sa vitesse après $0{,}4$ m, départ sans vitesse.`,r`3) De quel angle $\alpha$ faut-il incliner les rails pour que la tige reste en équilibre ?`],
   s:[
    r`1) $F=I\ell B=5\times0{,}1\times0{,}2=0{,}1$ N, horizontale. $a=\dfrac Fm=\dfrac{0{,}1}{0{,}02}=5$ m/s².`,
    r`2) $v^2=2ax=2\times5\times0{,}4=4$ donc $v=2$ m/s.`,
    r`3) Le champ reste vertical, donc $\vec F$ reste horizontale. Équilibre : $\vec P+\vec R+\vec F=\vec0$. En projection sur la pente : $mg\sin\alpha=F\cos\alpha$, donc $\tan\alpha=\dfrac F{mg}=\dfrac{0{,}1}{0{,}2}=0{,}5$ et $\alpha\approx26{,}6^\circ$.`]}]},

{ id:"cinetique", m:"pc", fr:"Cinétique chimique", ar:"الحركية الكيميائية",
  resume:[
  ["Vitesses",[
    r`Vitesse moyenne de formation d'un produit $P$ : $v_m=\dfrac{\Delta[P]}{\Delta t}$ ; vitesse instantanée : $v=\dfrac{d[P]}{dt}$.`,
    r`Vitesse de disparition d'un réactif $A$ : $v=-\dfrac{d[A]}{dt}$.`,
    r`Graphiquement : la vitesse à la date $t$ est donnée par le coefficient directeur de la tangente à la courbe.`,
    r`Pour $aA+bB\to cC+dD$ : $\dfrac{v_A}a=\dfrac{v_B}b=\dfrac{v_C}c=\dfrac{v_D}d$.`]],
  "FIG:cinetique",
  ["Temps de demi-réaction",[
    r`$t_{1/2}$ : durée au bout de laquelle la moitié du réactif limitant a disparu.`]],
  ["Facteurs cinétiques",[
    r`La température et la concentration des réactifs : la vitesse augmente quand elles augmentent.`,
    r`Le catalyseur accélère la réaction sans figurer dans l'équation-bilan. Il ne modifie pas l'état final.`]]],
  qcm:[
  [r`La vitesse instantanée de disparition d'un réactif $A$ est :`,r`$-\dfrac{d[A]}{dt}$`,r`$\dfrac{d[A]}{dt}$`,r`$\dfrac{[A]}t$`,r`$[A]\times t$`,r`$[A]$ diminue : le signe $-$ rend la vitesse positive.`],
  [r`Au cours du temps, la vitesse d'une réaction en général :`,r`diminue`,r`augmente`,r`reste constante`,r`oscille`,r`La concentration des réactifs diminue.`],
  [r`Le temps de demi-réaction correspond à la disparition de :`,r`la moitié du réactif limitant`,r`tout le réactif limitant`,r`la moitié du réactif en excès`,r`la moitié des produits`,r`C'est la définition.`],
  [r`Un catalyseur :`,r`accélère la réaction sans figurer dans le bilan`,r`augmente la quantité finale de produit`,r`est un réactif limitant`,r`ralentit toujours la réaction`,r`Il est régénéré en fin de réaction.`],
  [r`Une élévation de température :`,r`augmente la vitesse de réaction`,r`diminue la vitesse de réaction`,r`n'a aucun effet`,r`arrête la réaction`,r`La température est un facteur cinétique.`],
  [r`$[A]$ passe de $0{,}50$ à $0{,}20$ mol/L en $10$ min. La vitesse moyenne de disparition est :`,r`$0{,}03$ mol/L/min`,r`$0{,}3$ mol/L/min`,r`$0{,}05$ mol/L/min`,r`$0{,}02$ mol/L/min`,r`$\dfrac{0{,}50-0{,}20}{10}=0{,}03$.`],
  [r`Pour $2H_2O_2\to2H_2O+O_2$, on a :`,r`$v(O_2)=\dfrac12v(H_2O_2)$`,r`$v(O_2)=2v(H_2O_2)$`,r`$v(O_2)=v(H_2O_2)$`,r`$v(O_2)=\dfrac14v(H_2O_2)$`,r`$\dfrac{v(H_2O_2)}2=\dfrac{v(O_2)}1$.`],
  [r`La vitesse à la date $t$ se détermine graphiquement à l'aide de :`,r`la tangente à la courbe en $t$`,r`l'aire sous la courbe`,r`l'ordonnée à l'origine`,r`l'asymptote horizontale`,r`La dérivée est le coefficient directeur de la tangente.`],
  [r`Diluer le mélange réactionnel :`,r`diminue la vitesse`,r`augmente la vitesse`,r`ne change pas la vitesse`,r`change l'équation-bilan`,r`Les concentrations des réactifs diminuent.`],
  [r`Un catalyseur solide avec des réactifs en solution donne une catalyse :`,r`hétérogène`,r`homogène`,r`enzymatique`,r`autocatalyse`,r`Catalyseur et réactifs sont dans deux phases différentes.`]],
  exos:[
  {min:30,e:[
    r`On étudie la décomposition de $V=100$ mL d'eau oxygénée : $2H_2O_2\to2H_2O+O_2$. On relève $[H_2O_2]$ : $0{,}80$ mol/L à $t=0$ ; $0{,}57$ à $10$ min ; $0{,}40$ à $20$ min ; $0{,}28$ à $30$ min ; $0{,}20$ à $40$ min.`,
    r`1) Déterminer le temps de demi-réaction.`,r`2) Calculer la vitesse moyenne de disparition de $H_2O_2$ entre $0$ et $20$ min, puis entre $20$ et $40$ min. Conclure.`,r`3) Calculer le volume de $O_2$ dégagé à $40$ min ($V_m=24$ L/mol).`],
   s:[
    r`1) La moitié de $0{,}80$ est $0{,}40$ mol/L, atteinte à $t_{1/2}=20$ min.`,
    r`2) $v_1=\dfrac{0{,}80-0{,}40}{20}=2\times10^{-2}$ mol/L/min ; $v_2=\dfrac{0{,}40-0{,}20}{20}=1\times10^{-2}$ mol/L/min. La vitesse diminue car la concentration du réactif diminue.`,
    r`3) $n(H_2O_2)$ disparu $=(0{,}80-0{,}20)\times0{,}100=0{,}060$ mol. $n(O_2)=\dfrac{0{,}060}2=0{,}030$ mol. $V(O_2)=0{,}030\times24=0{,}72$ L.`]},
  {min:25,e:[
    r`À $t=0$, on mélange $100$ mL de solution de $S_2O_8^{2-}$ à $0{,}10$ mol/L et $100$ mL de solution de $I^-$ à $0{,}30$ mol/L. Réaction totale et lente : $S_2O_8^{2-}+2I^-\to2SO_4^{2-}+I_2$.`,
    r`1) Déterminer le réactif limitant.`,r`2) Calculer la concentration finale en $I_2$.`,r`3) Quelle est $[I_2]$ à $t_{1/2}$ ?`,r`4) Citer deux moyens d'accélérer la réaction.`],
   s:[
    r`1) $n(S_2O_8^{2-})=0{,}10\times0{,}100=0{,}010$ mol ; $n(I^-)=0{,}30\times0{,}100=0{,}030$ mol. $\dfrac{0{,}010}1<\dfrac{0{,}030}2$ : $S_2O_8^{2-}$ est limitant.`,
    r`2) $n(I_2)_f=0{,}010$ mol dans $200$ mL : $[I_2]_f=\dfrac{0{,}010}{0{,}200}=0{,}050$ mol/L.`,
    r`3) À $t_{1/2}$, la moitié du réactif limitant a réagi : $[I_2]=0{,}025$ mol/L.`,
    r`4) Augmenter la température ; ajouter un catalyseur (ions fer). Augmenter les concentrations initiales convient aussi.`]}]},

{ id:"acidebase", m:"pc", fr:"Acides et bases", ar:"الأحماض والقواعد",
  resume:[
  ["pH et produit ionique",[
    r`$pH=-\log[H_3O^+]$ et $[H_3O^+]=10^{-pH}$.`,
    r`$K_e=[H_3O^+][OH^-]=10^{-14}$ à $25^\circ$C.`]],
  ["Forts et faibles",[
    r`Acide fort (dissociation totale) : $pH=-\log C$. Base forte : $pH=14+\log C$.`,
    r`Acide faible : dissociation partielle, $[H_3O^+]<C$.`]],
  ["Constante d'acidité",[
    r`$AH+H_2O\rightleftharpoons A^-+H_3O^+$ : $K_a=\dfrac{[A^-][H_3O^+]}{[AH]}$ et $pK_a=-\log K_a$.`,
    r`$pH=pK_a+\log\dfrac{[A^-]}{[AH]}$.`,
    r`Plus $pK_a$ est petit, plus l'acide est fort. $pH<pK_a$ : l'acide prédomine. $pH>pK_a$ : la base prédomine.`]],
  "FIG:dosage",
  ["Dosage",[
    r`À l'équivalence : $C_aV_a=C_bV_{bE}$.`,
    r`Acide fort et base forte : $pH_E=7$. Acide faible et base forte : $pH_E>7$. Acide fort et base faible : $pH_E<7$.`,
    r`À la demi-équivalence d'un acide faible : $pH=pK_a$. Le mélange est une solution tampon.`]]],
  qcm:[
  [r`Le pH d'une solution d'acide chlorhydrique à $10^{-2}$ mol/L est :`,r`$2$`,r`$12$`,r`$0{,}01$`,r`$7$`,r`Acide fort : $pH=-\log10^{-2}$.`],
  [r`Le pH d'une solution de soude à $10^{-3}$ mol/L à $25^\circ$C est :`,r`$11$`,r`$3$`,r`$14$`,r`$10$`,r`$pH=14+\log10^{-3}=11$.`],
  [r`$pH=4$. La concentration $[OH^-]$ à $25^\circ$C est :`,r`$10^{-10}$ mol/L`,r`$10^{-4}$ mol/L`,r`$10^{-14}$ mol/L`,r`$10^{4}$ mol/L`,r`$\dfrac{10^{-14}}{10^{-4}}=10^{-10}$.`],
  [r`Un acide de concentration $10^{-2}$ mol/L a un pH de $3{,}4$. Cet acide est :`,r`faible`,r`fort`,r`une base`,r`neutre`,r`$[H_3O^+]=10^{-3{,}4}<C$.`],
  [r`À l'équivalence du dosage d'un acide faible par une base forte, à $25^\circ$C :`,r`$pH>7$`,r`$pH=7$`,r`$pH<7$`,r`$pH=pK_a$`,r`La solution contient la base conjuguée de l'acide.`],
  [r`À la demi-équivalence du dosage d'un acide faible :`,r`$pH=pK_a$`,r`$pH=7$`,r`$pH=\dfrac{pK_a}2$`,r`$pH=14$`,r`$[AH]=[A^-]$.`],
  [r`La base conjuguée de $CH_3COOH$ est :`,r`$CH_3COO^-$`,r`$CH_3COOH_2^+$`,r`$OH^-$`,r`$H_3O^+$`,r`L'acide perd un proton $H^+$.`],
  [r`$V_a=10$ mL d'acide sont dosés par $V_{bE}=20$ mL de soude à $0{,}05$ mol/L. $C_a$ vaut :`,r`$0{,}10$ mol/L`,r`$0{,}025$ mol/L`,r`$0{,}05$ mol/L`,r`$1{,}0$ mol/L`,r`$C_a=\dfrac{0{,}05\times20}{10}$.`],
  [r`L'acide le plus fort est celui de :`,r`$pK_a=3{,}2$`,r`$pK_a=4{,}8$`,r`$pK_a=9{,}2$`,r`$pK_a=6{,}4$`,r`Le plus petit $pK_a$ correspond à l'acide le plus fort.`],
  [r`On dilue 10 fois une solution d'acide fort de $pH=2$. Le nouveau pH est :`,r`$3$`,r`$1$`,r`$0{,}2$`,r`$12$`,r`$C$ passe de $10^{-2}$ à $10^{-3}$ mol/L.`]],
  exos:[
  {min:25,e:[
    r`Une solution d'acide éthanoïque $CH_3COOH$ de concentration $C=10^{-2}$ mol/L a un $pH=3{,}4$ à $25^\circ$C.`,
    r`1) Montrer que l'acide est faible et écrire l'équation de sa réaction avec l'eau.`,r`2) Calculer les concentrations des espèces présentes.`,r`3) Calculer $K_a$ et $pK_a$ du couple.`],
   s:[
    r`1) $[H_3O^+]=10^{-3{,}4}\approx4{,}0\times10^{-4}$ mol/L $<C$ : l'acide est faible. $CH_3COOH+H_2O\rightleftharpoons CH_3COO^-+H_3O^+$.`,
    r`2) $[OH^-]=\dfrac{10^{-14}}{4{,}0\times10^{-4}}=2{,}5\times10^{-11}$ mol/L. Électroneutralité : $[CH_3COO^-]\approx[H_3O^+]=4{,}0\times10^{-4}$ mol/L. Conservation : $[CH_3COOH]=C-[CH_3COO^-]=9{,}6\times10^{-3}$ mol/L.`,
    r`3) $K_a=\dfrac{(4{,}0\times10^{-4})^2}{9{,}6\times10^{-3}}\approx1{,}7\times10^{-5}$ et $pK_a\approx4{,}8$.`]},
  {min:30,e:[
    r`On dose $V_a=20$ mL d'une solution d'acide éthanoïque ($pK_a=4{,}8$) par une solution de soude à $C_b=0{,}10$ mol/L. L'équivalence est obtenue pour $V_{bE}=16$ mL.`,
    r`1) Écrire l'équation-bilan du dosage.`,r`2) Calculer $C_a$.`,r`3) Quel est le pH pour $V_b=8$ mL ? Le nom du mélange obtenu ?`,r`4) Calculer le pH pour $V_b=4$ mL.`],
   s:[
    r`1) $CH_3COOH+OH^-\to CH_3COO^-+H_2O$.`,
    r`2) $C_a=\dfrac{C_bV_{bE}}{V_a}=\dfrac{0{,}10\times16}{20}=0{,}080$ mol/L.`,
    r`3) $8$ mL $=\dfrac{V_{bE}}2$ : demi-équivalence, donc $pH=pK_a=4{,}8$. C'est une solution tampon.`,
    r`4) $n(CH_3COO^-)$ est proportionnel à $V_b=4$ et $n(CH_3COOH)$ à $V_{bE}-V_b=12$. $pH=4{,}8+\log\dfrac4{12}\approx4{,}8-0{,}48\approx4{,}3$.`]}]},

{ id:"organique", m:"pc", fr:"Chimie organique", ar:"الكيمياء العضوية",
  resume:[
  ["Fonctions à reconnaître",[
    r`Alcool : $R-OH$. Aldéhyde : $R-CHO$. Cétone : $R-CO-R'$.`,
    r`Acide carboxylique : $R-COOH$. Ester : $R-COO-R'$. Amine : $R-NH_2$.`,
    r`Alcool saturé : $C_nH_{2n+1}OH$, de masse molaire $M=14n+18$ g/mol.`]],
  ["Oxydation ménagée des alcools",[
    r`Alcool primaire : aldéhyde, puis acide carboxylique si l'oxydant est en excès.`,
    r`Alcool secondaire : cétone. Alcool tertiaire : pas d'oxydation ménagée.`]],
  ["Tests",[
    r`2,4-DNPH : précipité jaune-orangé avec les aldéhydes et les cétones.`,
    r`Liqueur de Fehling (précipité rouge brique) et réactif de Tollens (miroir d'argent) : positifs avec les aldéhydes seulement.`]],
  ["Estérification et hydrolyse",[
    r`$R-COOH+R'-OH\rightleftharpoons R-COO-R'+H_2O$ : lente, limitée, athermique.`,
    r`Mélange équimolaire : rendement de 67 % (alcool primaire), 60 % (secondaire), environ 5 % (tertiaire).`,
    r`Avec un chlorure d'acyle ou un anhydride d'acide : réaction rapide et totale.`]],
  ["Saponification",[
    r`$R-COO-R'+OH^-\to R-COO^-+R'-OH$ : lente et totale.`]]],
  qcm:[
  [r`L'oxydation ménagée d'un alcool secondaire donne :`,r`une cétone`,r`un aldéhyde`,r`un acide carboxylique`,r`un ester`,r`Exemple : propan-2-ol donne la propanone.`],
  [r`Un composé donne un précipité jaune avec la DNPH et ne réagit pas avec la liqueur de Fehling. C'est :`,r`une cétone`,r`un aldéhyde`,r`un alcool`,r`un acide`,r`DNPH positive, Fehling négative.`],
  [r`La réaction entre un acide carboxylique et un alcool est :`,r`lente et limitée`,r`rapide et totale`,r`lente et totale`,r`rapide et limitée`,r`C'est l'estérification directe.`],
  [r`La saponification est une réaction :`,r`lente et totale`,r`limitée`,r`rapide et limitée`,r`impossible à chaud`,r`Hydrolyse basique d'un ester.`],
  [r`$CH_3-CH(OH)-CH_3$ est un alcool :`,r`secondaire`,r`primaire`,r`tertiaire`,r`insaturé`,r`Le carbone fonctionnel est lié à deux carbones.`],
  [r`L'ester formé par l'acide éthanoïque et l'éthanol est :`,r`l'éthanoate d'éthyle`,r`le méthanoate d'éthyle`,r`l'éthanoate de méthyle`,r`le propanoate de méthyle`,r`L'acide donne « éthanoate », l'alcool donne « éthyle ».`],
  [r`Un alcool saturé a une masse molaire de $46$ g/mol. Sa formule est :`,r`$C_2H_5OH$`,r`$CH_3OH$`,r`$C_3H_7OH$`,r`$C_4H_9OH$`,r`$14n+18=46$ donne $n=2$.`],
  [r`L'alcool qui ne subit pas l'oxydation ménagée est :`,r`le 2-méthylpropan-2-ol`,r`le butan-1-ol`,r`le butan-2-ol`,r`l'éthanol`,r`C'est un alcool tertiaire.`],
  [r`Pour rendre l'estérification rapide et totale, on remplace l'acide par :`,r`un chlorure d'acyle`,r`une cétone`,r`un aldéhyde`,r`un alcane`,r`L'anhydride d'acide convient aussi.`],
  [r`L'oxydation de l'éthanol par un excès d'oxydant donne :`,r`l'acide éthanoïque`,r`la propanone`,r`l'éthanoate d'éthyle`,r`le méthanol`,r`Alcool primaire, puis éthanal, puis acide.`]],
  exos:[
  {min:30,e:[
    r`Un alcool saturé $A$ a une masse molaire $M=74$ g/mol.`,
    r`1) Déterminer sa formule brute.`,r`2) Écrire les formules semi-développées et les noms de ses isomères alcools.`,r`3) L'oxydation ménagée de $A$ donne $B$, qui réagit avec la DNPH mais pas avec la liqueur de Fehling. Identifier $A$ et $B$.`],
   s:[
    r`1) $14n+18=74$ donc $n=4$ : $C_4H_{10}O$.`,
    r`2) Butan-1-ol : $CH_3-CH_2-CH_2-CH_2OH$ (primaire).`,
    r`Butan-2-ol : $CH_3-CH_2-CH(OH)-CH_3$ (secondaire).`,
    r`2-méthylpropan-1-ol : $CH_3-CH(CH_3)-CH_2OH$ (primaire).`,
    r`2-méthylpropan-2-ol : $(CH_3)_3C-OH$ (tertiaire).`,
    r`3) DNPH positive et Fehling négative : $B$ est une cétone, donc $A$ est secondaire. $A$ est le butan-2-ol et $B$ la butanone $CH_3-CO-CH_2-CH_3$.`]},
  {min:30,e:[
    r`On mélange $0{,}50$ mol d'acide éthanoïque et $0{,}50$ mol d'éthanol. À l'équilibre, il reste $0{,}167$ mol d'acide.`,
    r`1) Écrire l'équation-bilan et nommer l'ester.`,r`2) Calculer le rendement.`,r`3) Calculer la masse d'ester formée ($M=88$ g/mol).`,r`4) Calculer la constante d'équilibre $K$.`],
   s:[
    r`1) $CH_3COOH+C_2H_5OH\rightleftharpoons CH_3COOC_2H_5+H_2O$ ; éthanoate d'éthyle.`,
    r`2) $n(\text{ester})=0{,}50-0{,}167=0{,}333$ mol ; rendement $=\dfrac{0{,}333}{0{,}50}\approx67\ \%$.`,
    r`3) $m=0{,}333\times88\approx29{,}3$ g.`,
    r`4) $K=\dfrac{[\text{ester}][\text{eau}]}{[\text{acide}][\text{alcool}]}=\dfrac{(0{,}333)^2}{(0{,}167)^2}\approx4$.`]}]}
];
