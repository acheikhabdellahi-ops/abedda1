/* LEOUIN — 4AS. Exercices choisis dans les cahiers de Cheikhabdellahi Abedda (même format que contenu-3as.js). */

/* ===================== MATHÉMATIQUES 4AS ===================== */
K("4AS","math","m4-1","Nombres réels et opérations","الأعداد الحقيقية والعمليات",{
r:[r`$\mathbb N\subset\mathbb Z\subset\mathbb D\subset\mathbb Q\subset\mathbb R$.`,r`Même signe : produit positif. Signes contraires : produit négatif.`,r`$\dfrac ab\times\dfrac cd=\dfrac{ac}{bd}$ et $\dfrac ab\div\dfrac cd=\dfrac ab\times\dfrac dc$.`,r`$a^na^p=a^{n+p}$, $\dfrac{a^n}{a^p}=a^{n-p}$, $(a^n)^p=a^{np}$, $a^{-n}=\dfrac1{a^n}$.`,r`Priorités : parenthèses, puissances, $\times$ et $\div$, puis $+$ et $-$.`],
q:[[r`$-(3-\sqrt2)$ est égal à :`,r`$-3+\sqrt2$`,r`$-3-\sqrt2$`,r`$3+\sqrt2$`,r`$3-\sqrt2$`,r`On change tous les signes.`],
[r`$2^3\times2^4$ est égal à :`,"$2^7$","$2^{12}$","$4^7$","$4^{12}$",r`On additionne les exposants.`],
[r`$10-2\times3$ est égal à :`,"$4$","$24$","$16$","$-4$",r`La multiplication est prioritaire.`],
[r`$\dfrac12+\dfrac13$ est égal à :`,r`$\dfrac56$`,r`$\dfrac25$`,r`$\dfrac16$`,r`$\dfrac15$`,r`$\dfrac36+\dfrac26$.`],
[r`$5^{-2}$ est égal à :`,r`$\dfrac1{25}$`,"$-25$","$-10$",r`$\dfrac1{10}$`,r`$a^{-n}=\dfrac1{a^n}$.`]],
e:[{ref:5,min:12,e:[r`Écrire sous la forme d'une puissance : $A=\dfrac{2^5\times2^{-2}}{2^{-4}}$ ; $B=\dfrac{(5^2)^3\times5}{25}$ ; $C=\dfrac{12^4}{3^4\times2^4}$.`,r`Puis calculer $D=\dfrac{6\times10^5\times10^{-2}}{3\times10^2}$.`],
s:[r`$A=2^{5-2+4}=2^7$.`,r`$B=5^{6+1-2}=5^5$.`,r`$C=\dfrac{12^4}{6^4}=2^4$.`,r`$D=2\times10^{5-2-2}=20$.`]},
{ref:6,min:10,e:[r`Dans une famille, $\dfrac13$ du budget sert au loyer, $\dfrac25$ de ce qui reste à la nourriture.`,r`a) Quelle fraction du budget reste-t-il ?`,r`b) Le budget est de 30 000 MRU : combien reste-t-il ?`],
s:[r`a) Après le loyer : $1-\dfrac13=\dfrac23$. Nourriture : $\dfrac25\times\dfrac23=\dfrac4{15}$. Reste : $\dfrac23-\dfrac4{15}=\dfrac6{15}=\dfrac25$.`,r`b) $\dfrac25\times30000=12\,000$ MRU.`]}]});

K("4AS","math","m4-2","Ordre, intervalles et valeur absolue","الترتيب والمجالات والقيمة المطلقة",{
r:[r`Multiplier ou diviser par un négatif change le sens d'une inégalité.`,r`On additionne deux encadrements membre à membre ; on ne les soustrait pas directement : $x-y=x+(-y)$.`,r`$[a\,;b]$ : centre $\dfrac{a+b}2$, rayon $\dfrac{b-a}2$.`,r`$|x-c|\le R$ équivaut à $x\in[c-R\,;c+R]$.`],
q:[[r`Si $18\le32-2x\le44$, alors :`,r`$-6\le x\le7$`,r`$-7\le x\le6$`,r`$6\le x\le7$`,r`$7\le x\le-6$`,r`$-14\le-2x\le12$. (Brevet 2026)`],
[r`$|10-2x|=4$ a pour solutions :`,r`$\{3\,;7\}$`,r`$\{-7\,;3\}$`,r`$\{-3\,;7\}$`,r`$\{3\}$`,r`$10-2x=4$ ou $10-2x=-4$. (Brevet 2025)`],
[r`Le centre de $[-6\,;4]$ est :`,"$-1$","$1$","$5$","$-5$",r`$\dfrac{-6+4}2$.`],
[r`$|x-3|\le2$ équivaut à :`,r`$x\in[1\,;5]$`,r`$x\in[-1\,;5]$`,r`$x\in[-5\,;-1]$`,r`$x\in]1\,;5[$`,r`$3-2\le x\le3+2$.`],
[r`Si $a\ge b$, alors $1-3a$ est :`,r`$\le1-3b$`,r`$\ge1-3b$`,r`$=1-3b$`,r`toujours positif`,r`On a multiplié par $-3$.`]],
e:[{ref:2,min:12,e:[r`$3\le x\le4$ et $1\le y\le2$. Encadrer $x+y$ ; $x-y$ ; $2x-5$ ; $xy$ ; $\dfrac xy$.`],
s:[r`$4\le x+y\le6$.`,r`$-2\le-y\le-1$ donc $1\le x-y\le3$.`,r`$6\le2x\le8$ donc $1\le2x-5\le3$.`,r`Nombres positifs : $3\le xy\le8$.`,r`$\dfrac12\le\dfrac1y\le1$ donc $\dfrac32\le\dfrac xy\le4$.`]},
{ref:6,min:12,e:[r`Résoudre : a) $|x-5|=2$`,r`b) $|3x+6|\le9$`,r`c) $|x|\ge7$`,r`d) $|x+1|=-3$`],
s:[r`a) $x=7$ ou $x=3$ : $S=\{3\,;7\}$.`,r`b) $-9\le3x+6\le9$, $-15\le3x\le3$ : $S=[-5\,;1]$.`,r`c) $S=]-\infty\,;-7]\cup[7\,;+\infty[$.`,r`d) $S=\varnothing$.`]}]});

K("4AS","math","m4-3","Racines carrées","الجذور التربيعية",{
r:[r`$\sqrt a$ est le nombre positif dont le carré est $a$ ($a\ge0$).`,r`$\sqrt{ab}=\sqrt a\sqrt b$ ; $\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$ ; $\sqrt{a^2}=|a|$.`,r`$x^2=a$ avec $a>0$ : $x=\sqrt a$ ou $x=-\sqrt a$.`,r`Dénominateur $\sqrt a+\sqrt b$ : multiplier par l'expression conjuguée $\sqrt a-\sqrt b$.`],
q:[[r`$\sqrt{180}$ est égal à :`,r`$6\sqrt5$`,r`$5\sqrt6$`,r`$18\sqrt{10}$`,"$90$",r`$36\times5$.`],
[r`$\dfrac{15}{\sqrt5}$ est égal à :`,r`$3\sqrt5$`,"$3$",r`$\sqrt3$`,r`$15\sqrt5$`,r`$\dfrac{15\sqrt5}5$.`],
[r`$x^2=48$ a pour solutions :`,r`$\pm4\sqrt3$`,r`$4\sqrt3$ seulement`,r`$\pm24$`,r`$\pm3\sqrt4$`,r`$48=16\times3$.`],
[r`$(\sqrt{10}+3)(\sqrt{10}-3)$ est égal à :`,"$1$","$19$","$7$",r`$2\sqrt{10}$`,r`$10-9$.`],
[r`$x^2+25=0$ a :`,"aucune solution","une solution","deux solutions","la solution $5$",r`Un carré n'est jamais négatif.`]],
e:[{ref:6,min:12,e:[r`$ABCD$ est un rectangle avec $AB=\sqrt{50}$ cm et $BC=\sqrt{18}$ cm.`,r`Calculer, sous la forme la plus simple, son périmètre, son aire et sa diagonale $AC$.`],
s:[r`$AB=5\sqrt2$ et $BC=3\sqrt2$.`,r`Périmètre : $2(5\sqrt2+3\sqrt2)=16\sqrt2$ cm.`,r`Aire : $5\sqrt2\times3\sqrt2=30$ cm².`,r`$AC^2=50+18=68$ donc $AC=2\sqrt{17}$ cm.`]},
{ref:7,min:15,e:[r`(Brevet 2021) a) Écrire $\sqrt{12}$ sous la forme $a\sqrt3$.`,r`b) Écrire sous la forme $a+b\sqrt3$ les nombres $(\sqrt{12}-6)^2$ et $(\sqrt{12}+6)^2$.`,r`c) Justifier que $\sqrt{48-24\sqrt3}=6-2\sqrt3$.`],
s:[r`a) $\sqrt{12}=2\sqrt3$.`,r`b) $(2\sqrt3-6)^2=12-24\sqrt3+36=48-24\sqrt3$ ; $(2\sqrt3+6)^2=48+24\sqrt3$.`,r`c) $\sqrt{48-24\sqrt3}=\sqrt{(2\sqrt3-6)^2}=|2\sqrt3-6|$. Or $2\sqrt3\approx3{,}5<6$, donc on obtient $6-2\sqrt3$.`]}]});

K("4AS","math","m4-4","Calcul littéral","الحساب الحرفي",{
r:[r`$(a+b)^2=a^2+2ab+b^2$ ; $(a-b)^2=a^2-2ab+b^2$ ; $(a+b)(a-b)=a^2-b^2$.`,r`Factoriser : facteur commun, sinon identité remarquable, sinon factoriser une partie d'abord.`,r`Pour vérifier : remplacer $x$ par un nombre dans les deux formes.`],
q:[[r`$(5x+1)^2$ est égal à :`,r`$25x^2+10x+1$`,r`$25x^2+1$`,r`$5x^2+10x+1$`,r`$25x^2+5x+1$`,r`$2\times5x\times1=10x$.`],
[r`$x^2+18x+81$ est égal à :`,r`$(x+9)^2$`,r`$(x-9)^2$`,r`$(x+9)(x-9)$`,r`$(x+81)^2$`,r`$2\times9=18$ et $9^2=81$.`],
[r`$36x^2-49$ est égal à :`,r`$(6x-7)(6x+7)$`,r`$(6x-7)^2$`,r`$(36x-7)(x+7)$`,r`$6(x-7)(x+7)$`,r`$a^2-b^2$.`],
[r`$53\times47$ est égal à :`,"$2491$","$2509$","$2500$","$2409$",r`$50^2-3^2$.`],
[r`$24x^2-16x$ se factorise en :`,r`$8x(3x-2)$`,r`$8(3x-2)$`,r`$8x^3$`,r`$24x(x-16)$`,r`Facteur commun $8x$.`]],
e:[{ref:5,min:15,e:[r`Soit $B=9x^2-4+(3x-2)(x+5)$.`,r`a) Développer et réduire $B$.`,r`b) Factoriser $9x^2-4$, puis $B$.`,r`c) Calculer $B$ pour $x=-1$ avec les deux formes.`],
s:[r`a) $B=9x^2-4+3x^2+13x-10=12x^2+13x-14$.`,r`b) $9x^2-4=(3x-2)(3x+2)$ donc $B=(3x-2)(3x+2+x+5)=(3x-2)(4x+7)$.`,r`c) $12-13-14=-15$ et $(-5)\times3=-15$.`]},
{ref:7,min:15,e:[r`(Brevet 2024) Soit $B=4x^2-(x-3)^2$.`,r`a) Développer, réduire et ordonner $B$.`,r`b) Calculer $B$ pour $x=\sqrt3$.`,r`c) Factoriser $B$, puis résoudre $(x-1)(x+3)=0$.`],
s:[r`a) $B=4x^2-x^2+6x-9=3x^2+6x-9$.`,r`b) $3\times3+6\sqrt3-9=6\sqrt3$.`,r`c) $B=(2x-x+3)(2x+x-3)=(x+3)(3x-3)=3(x-1)(x+3)$. $S=\{-3\,;1\}$.`]}]});

K("4AS","math","m4-5","Équations et inéquations","المعادلات والمتراجحات",{
r:[r`Produit nul : $A\times B=0$ équivaut à $A=0$ ou $B=0$.`,r`Diviser par un négatif change le sens de l'inégalité.`,r`Tableau de signes : trait continu sous chaque racine ; double barre sous une valeur interdite.`,r`Mise en équation : inconnue, équation, résolution, vérification, phrase.`],
q:[[r`$4x^2-81=0$ a pour solutions :`,r`$\pm\dfrac92$`,r`$\dfrac92$`,r`$\pm9$`,r`$\pm\dfrac{81}4$`,r`$(2x-9)(2x+9)=0$.`],
[r`$|2x-7|=5$ a pour solutions :`,r`$\{1\,;6\}$`,r`$\{6\}$`,r`$\{-1\,;6\}$`,r`$\{-6\,;-1\}$`,r`$2x=12$ ou $2x=2$.`],
[r`$7x-4<3x+8$ équivaut à :`,"$x<3$","$x>3$","$x<1$","$x<12$",r`$4x<12$.`],
[r`$-x+4$ est positif pour :`,r`$x\le4$`,r`$x\ge4$`,r`tout $x$`,r`$x\le-4$`,r`$4\ge x$.`],
[r`$(x-4)(3x+6)\le0$ a pour solution :`,r`$[-2\,;4]$`,r`$]-\infty\,;-2]\cup[4\,;+\infty[$`,r`$[2\,;4]$`,r`$[-4\,;2]$`,r`Négatif entre les racines.`]],
e:[{ref:5,min:12,e:[r`Un père partage 9 000 MRU entre ses trois enfants. Salem reçoit 500 MRU de plus que Khadija, et Oumar le double de Khadija.`,r`Combien chacun reçoit-il ?`],
s:[r`Soit $x$ la part de Khadija : $x+(x+500)+2x=9000$.`,r`$4x=8500$ donc $x=2125$.`,r`Khadija : 2 125 MRU ; Salem : 2 625 MRU ; Oumar : 4 250 MRU. Total : 9 000.`]},
{ref:6,min:10,e:[r`Une salle de sport propose deux formules. Formule 1 : 60 MRU par séance. Formule 2 : 400 MRU d'abonnement, puis 20 MRU par séance.`,r`À partir de combien de séances la formule 2 est-elle strictement moins chère ?`],
s:[r`$400+20x<60x$ donc $400<40x$ et $x>10$.`,r`À partir de 11 séances.`]}]});

K("4AS","math","m4-6","Vecteurs du plan","أشعة المستوي",{
r:[r`$\vec{AB}=\vec{DC}$ équivaut à : $ABCD$ est un parallélogramme.`,r`Chasles : $\vec{AB}+\vec{BC}=\vec{AC}$ ; donc $\vec{AB}-\vec{AC}=\vec{CB}$.`,r`$I$ milieu de $[AB]$ : $\vec{AI}=\vec{IB}$ et $\vec{IA}+\vec{IB}=\vec0$.`,r`$\vec u$ et $\vec v$ colinéaires : $\vec v=k\vec u$. $\vec{AB}$ et $\vec{CD}$ colinéaires : $(AB)\parallel(CD)$.`],
q:[[r`$\vec{AB}=\vec{DC}$ : le parallélogramme est :`,"$ABCD$","$ACBD$","$ABDC$","$ADBC$",r`Attention à l'ordre des lettres.`],
[r`L'opposé de $\vec{MN}$ est :`,r`$\vec{NM}$`,r`$\vec{MN}$`,r`$2\vec{MN}$`,r`$\vec{MM}$`,r`Même direction, sens contraire.`],
[r`$\vec{AB}-\vec{AC}$ est égal à :`,r`$\vec{CB}$`,r`$\vec{BC}$`,r`$\vec{AA}$`,r`$\vec{AB}$`,r`$\vec{CA}+\vec{AB}$.`],
[r`La longueur de $-3\vec u$ est :`,r`$3\|\vec u\|$`,r`$-3\|\vec u\|$`,r`$9\|\vec u\|$`,r`$\|\vec u\|$`,r`Une longueur est positive.`],
[r`$\vec{AC}=2\vec{AB}$ : $B$ est :`,"milieu de $[AC]$","confondu avec $C$","hors de $(AC)$","symétrique de $C$ par rapport à $A$",r`$\vec{AB}=\dfrac12\vec{AC}$.`]],
e:[{ref:3,min:8,e:[r`$ABC$ est un triangle et $I$ le milieu de $[BC]$. Démontrer que $\vec{AB}+\vec{AC}=2\vec{AI}$.`],
s:[r`$\vec{AB}+\vec{AC}=(\vec{AI}+\vec{IB})+(\vec{AI}+\vec{IC})=2\vec{AI}+(\vec{IB}+\vec{IC})$.`,r`$I$ est le milieu de $[BC]$ : $\vec{IB}+\vec{IC}=\vec0$. D'où le résultat.`]},
{ref:5,min:8,e:[r`$[AB]$ mesure 10 cm. $M$ vérifie $2\vec{MA}+3\vec{MB}=\vec0$. Exprimer $\vec{AM}$ en fonction de $\vec{AB}$, puis placer $M$.`],
s:[r`$2\vec{MA}+3(\vec{MA}+\vec{AB})=\vec0$ donc $5\vec{MA}=-3\vec{AB}$.`,r`$\vec{AM}=\dfrac35\vec{AB}$ : $M\in[AB]$ avec $AM=6$ cm.`]}]});

K("4AS","math","m4-7","Repère du plan","معلم المستوي",{
r:[r`$\vec{AB}(x_B-x_A\,;y_B-y_A)$ ; milieu $\left(\dfrac{x_A+x_B}2\,;\dfrac{y_A+y_B}2\right)$.`,r`$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$ (repère orthonormé).`,r`Colinéaires : $xy'-x'y=0$. Orthogonaux : $xx'+yy'=0$.`],
q:[[r`$A(1\,;2)$, $B(4\,;1)$ : $\vec{AB}$ a pour composantes :`,r`$(3\,;-1)$`,r`$(5\,;3)$`,r`$(-3\,;1)$`,r`$(3\,;1)$`,r`$4-1$ et $1-2$.`],
[r`$O(0\,;0)$, $M(3\,;4)$ : $OM$ vaut :`,"$5$","$25$","$7$",r`$\sqrt7$`,r`$\sqrt{9+16}$.`],
[r`$\vec u(2\,;3)$ et $\vec v(4\,;6)$ sont :`,"colinéaires","opposés","orthogonaux","égaux",r`$\vec v=2\vec u$.`],
[r`$\vec u(1\,;2)$ et $\vec v(2\,;-1)$ sont :`,"orthogonaux","colinéaires","égaux","opposés",r`$2-2=0$.`],
[r`Un point de $(Ox)$ a :`,"une ordonnée nulle","une abscisse nulle","$x=y$","deux coordonnées nulles",r`Axe des abscisses.`]],
e:[{ref:4,min:12,e:[r`Repère orthonormé : $A(-2\,;3)$, $B(2\,;1)$ et $C(3\,;3)$.`,r`a) Calculer $AB$, $AC$ et $BC$.`,r`b) Quelle est la nature de $ABC$ ?`,r`c) Calculer son aire.`],
s:[r`a) $AB=\sqrt{16+4}=2\sqrt5$, $AC=5$, $BC=\sqrt{1+4}=\sqrt5$.`,r`b) $AB^2+BC^2=20+5=25=AC^2$ : rectangle en $B$.`,r`c) $\dfrac{2\sqrt5\times\sqrt5}2=5$ unités d'aire.`]},
{ref:5,min:15,e:[r`Repère orthonormé : $A(-1\,;-2)$, $B(3\,;0)$, $C(5\,;4)$.`,r`a) Trouver $D$ pour que $ABCD$ soit un parallélogramme.`,r`b) Montrer que c'est un losange.`,r`c) Vérifier que ses diagonales sont perpendiculaires.`],
s:[r`a) $\vec{AB}(4\,;2)=\vec{DC}$ donc $D(1\,;2)$.`,r`b) $AB=\sqrt{16+4}=\sqrt{20}$ et $BC=\sqrt{4+16}=\sqrt{20}$ : deux côtés consécutifs égaux, c'est un losange.`,r`c) $\vec{AC}(6\,;6)$ et $\vec{BD}(-2\,;2)$ : $6\times(-2)+6\times2=0$.`]}]});

K("4AS","math","m4-8","Équations de droites","معادلات المستقيمات",{
r:[r`Équation cartésienne : $ax+by+c=0$, vecteur directeur $\vec u(-b\,;a)$.`,r`Équation réduite : $y=mx+p$.`,r`Parallèles : $m=m'$ ou $ab'-a'b=0$. Perpendiculaires (repère orthonormé) : $mm'=-1$ ou $aa'+bb'=0$.`],
q:[[r`$3x-2y+8=0$ a pour équation réduite :`,r`$y=\dfrac32x+4$`,r`$y=-\dfrac32x+4$`,r`$y=\dfrac23x+4$`,r`$y=3x+8$`,r`$2y=3x+8$.`],
[r`Un vecteur directeur de $3x-2y+8=0$ est :`,r`$(2\,;3)$`,r`$(3\,;-2)$`,r`$(-2\,;3)$`,r`$(3\,;8)$`,r`$(-b\,;a)$.`],
[r`$y=x-1$ et $3x+2y-7=0$ sont :`,"sécantes","parallèles","confondues","perpendiculaires",r`Pentes $1$ et $-\dfrac32$, produit $\neq-1$.`],
[r`$4x-6y+1=0$ et $-2x+3y+5=0$ sont :`,"parallèles","perpendiculaires","sécantes","confondues",r`$4\times3-(-2)(-6)=0$ et elles sont distinctes.`],
[r`La droite $y=2x+3$ passe par :`,r`$(0\,;3)$`,r`$(3\,;0)$`,r`$(1\,;3)$`,r`$(2\,;3)$`,r`$p=3$.`]],
e:[{ref:6,min:18,e:[r`(Brevet 2022) Repère orthonormé : $A(3\,;1)$, $B(-3\,;3)$ et $D(-1\,;-1)$.`,r`a) Trouver une équation cartésienne de $(AB)$.`,r`b) Soit $\Delta : 3x-y+2=0$. Vérifier que $\Delta$ passe par $D$ et que $\Delta\perp(AB)$.`,r`c) Résoudre le système $x+3y-6=0$ et $3x-y+2=0$. Que représente la solution ?`],
s:[r`a) $\vec{AB}(-6\,;2)$ : $(x-3)\times2+6(y-1)=0$, soit $x+3y-6=0$.`,r`b) $-3+1+2=0$ : $D\in\Delta$. $1\times3+3\times(-1)=0$ : $\Delta\perp(AB)$.`,r`c) $y=3x+2$, puis $10x=0$ : $(0\,;2)$. C'est le point d'intersection de $\Delta$ et $(AB)$, qui est aussi le milieu de $[AB]$.`]},
{ref:1,min:10,e:[r`$(d) : 3x-2y+8=0$.`,r`a) Les points $A(0\,;4)$, $B(-2\,;1)$ et $C(2\,;6)$ sont-ils sur $(d)$ ?`,r`b) Donner un vecteur directeur et l'équation réduite de $(d)$.`],
s:[r`a) $A$ : $0-8+8=0$, oui. $B$ : $-6-2+8=0$, oui. $C$ : $6-12+8=2\neq0$, non.`,r`b) $\vec u(2\,;3)$ et $y=\dfrac32x+4$.`]}]});

K("4AS","math","m4-9","Systèmes d'équations et d'inéquations","جمل المعادلات والمتراجحات",{
r:[r`Substitution : isoler une inconnue, remplacer dans l'autre équation.`,r`Addition : multiplier pour obtenir des coefficients opposés, puis additionner.`,r`Graphiquement : la solution est le point d'intersection des deux droites.`,r`Inéquation $ax+by+c\ge0$ : on teste un point pour choisir le demi-plan.`],
q:[[r`Le système $x-2y=9$ et $3x+y=6$ a pour solution :`,r`$(3\,;-3)$`,r`$(-3\,;3)$`,r`$(9\,;0)$`,r`$(1\,;3)$`,r`$3+6=9$ et $9-3=6$.`],
[r`Le système $2x+5y=1$ et $3x-2y=11$ a pour solution :`,r`$(3\,;-1)$`,r`$(-1\,;3)$`,r`$(1\,;3)$`,r`$(3\,;1)$`,r`$6-5=1$ et $9+2=11$.`],
[r`$4x-6y=2$ et $-2x+3y=5$ : ce système a :`,"aucune solution","une solution","deux solutions","une infinité de solutions",r`Droites parallèles distinctes.`],
[r`Le couple $(1\,;1)$ vérifie :`,r`$x+2y\le6$`,r`$x-y>3$`,r`$2x-y\ge4$`,r`$x+y=3$`,r`$1+2=3\le6$.`],
[r`Pour résoudre par substitution, on commence par :`,"isoler une inconnue","additionner les équations","tracer un cercle","élever au carré",r`Puis on remplace.`]],
e:[{ref:5,min:12,e:[r`Un théâtre a vendu 200 places : des places adultes à 150 MRU et des places enfants à 80 MRU. La recette est de 23 000 MRU.`,r`Combien de places de chaque sorte ?`],
s:[r`$x+y=200$ et $150x+80y=23000$.`,r`$y=200-x$ : $150x+16000-80x=23000$, $70x=7000$, $x=100$ et $y=100$.`,r`100 places adultes et 100 places enfants.`]},
{ref:8,min:12,e:[r`(D'après Brevet 2019) Ali achète 6 livres et 6 cahiers pour 390 MRU. Il a donné 500 MRU ; avec le reste, il peut acheter exactement 2 livres et 1 cahier.`,r`Écrire un système et trouver les deux prix.`],
s:[r`Reste : $500-390=110$ MRU. $6x+6y=390$, soit $x+y=65$, et $2x+y=110$.`,r`Par soustraction : $x=45$, puis $y=20$.`,r`Un livre coûte 45 MRU et un cahier 20 MRU.`]}]});

K("4AS","math","m4-10","Projection dans le plan","الإسقاط في المستوي",{
r:[r`Le projeté de $M$ sur $(D)$ parallèlement à $(\Delta)$ est l'intersection de $(D)$ avec la parallèle à $(\Delta)$ passant par $M$.`,r`La projection conserve le milieu et l'égalité $\vec{AM}=k\vec{AB}$.`,r`Triangle rectangle en $A$, hauteur $[AH]$ : $AH\times BC=AB\times AC$.`],
q:[[r`$A'(-2)$ et $B'(8)$ sont les projetés de $A$ et $B$. Le milieu de $[AB]$ se projette en :`,"$3$","$5$","$6$","$-3$",r`$\dfrac{-2+8}2$.`],
[r`$\vec{AM}=\dfrac3{10}\vec{AB}$, $A'(-2)$, $B'(8)$. $M'$ a pour abscisse :`,"$1$","$3$","$-1$","$2{,}4$",r`$-2+\dfrac3{10}\times10=1$.`],
[r`Dans un triangle rectangle en $A$, $AH\times BC$ est égal à :`,r`$AB\times AC$`,r`$AB+AC$`,r`$BC^2$`,r`$AB\times BC$`,r`Double de l'aire.`],
[r`La projection ne conserve pas en général :`,"les longueurs","le milieu","l'alignement","le rapport $k$",r`Un segment peut raccourcir.`],
[r`Le projeté orthogonal de $A$ sur $(BC)$ est :`,"le pied de la hauteur issue de $A$","le milieu de $[BC]$","le centre du cercle","le point $B$",r`$(AH)\perp(BC)$.`]],
e:[{ref:3,min:8,e:[r`$ABC$ est un triangle, $I$ le milieu de $[AB]$. La parallèle à $(AC)$ passant par $I$ coupe $[BC]$ en $J$.`,r`Démontrer avec une projection que $J$ est le milieu de $[BC]$.`],
s:[r`Projection sur $(BC)$ parallèlement à $(AC)$ : $A\mapsto C$, $B\mapsto B$, $I\mapsto J$.`,r`$I$ est le milieu de $[AB]$ et la projection conserve le milieu : $J$ est le milieu de $[CB]$.`]},
{ref:5,min:10,e:[r`$ABC$ est rectangle en $A$, $H$ est le projeté orthogonal de $A$ sur $(BC)$, $AB=6$ et $AC=8$.`,r`Calculer $BC$, $AH$ (avec l'aire de $ABC$) et $BH$.`],
s:[r`$BC=\sqrt{36+64}=10$.`,r`Aire : $\dfrac{6\times8}2=24=\dfrac{10\times AH}2$ donc $AH=4{,}8$.`,r`$BH=\sqrt{36-23{,}04}=3{,}6$.`]}]});

K("4AS","math","m4-11","Théorème de Thalès","مبرهنة طاليس",{
r:[r`$(MN)\parallel(BC)$ : $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$ (triangles emboîtés ou papillon).`,r`Réciproque : égalité de deux rapports et même ordre des points.`,r`Réduction de rapport $k$ : longueurs $\times k$, aires $\times k^2$.`],
q:[[r`$AM=2$, $AB=6$, $BC=9$, $(MN)\parallel(BC)$ : $MN$ vaut :`,"$3$","$27$","$4{,}5$","$6$",r`$9\times\dfrac26$.`],
[r`$(MN)\parallel(BC)$ : $\dfrac{AM}{AB}$ est égal à :`,r`$\dfrac{AN}{AC}$`,r`$\dfrac{AC}{AN}$`,r`$\dfrac{AN}{NC}$`,r`$\dfrac{BC}{MN}$`,r`Petit sur grand.`],
[r`$k=\dfrac12$ : l'aire est multipliée par :`,r`$\dfrac14$`,r`$\dfrac12$`,"$2$",r`$\dfrac18$`,r`$k^2$.`],
[r`$AM=3$, $MB=1$ avec $M\in[AB]$ : $\dfrac{AM}{AB}$ vaut :`,r`$\dfrac34$`,"$3$",r`$\dfrac13$`,r`$\dfrac14$`,r`$AB=4$.`],
[r`$\dfrac{AM}{AB}=0{,}4$ et $\dfrac{AN}{AC}=0{,}4$, points dans le même ordre. $(MN)$ et $(BC)$ sont :`,"parallèles","perpendiculaires","sécantes","confondues",r`Réciproque de Thalès.`]],
e:[{ref:5,min:10,e:[r`Mariem mesure 1,60 m. Elle se place à 3 m du pied d'un lampadaire vertical ; son ombre mesure 2 m.`,r`Quelle est la hauteur du lampadaire ?`],
s:[r`Mariem et le lampadaire sont verticaux, donc parallèles. Au bout de l'ombre : 2 m jusqu'à Mariem et 5 m jusqu'au lampadaire.`,r`$\dfrac25=\dfrac{1{,}6}h$ donc $h=\dfrac{1{,}6\times5}2=4$ m.`]},
{ref:1,min:8,e:[r`$M\in[AB]$, $N\in[AC]$ et $(MN)\parallel(BC)$. $AM=6$, $AB=9$, $AN=5$ et $MN=8$ (en cm).`,r`Calculer $AC$, $NC$ et $BC$.`],
s:[r`$\dfrac69=\dfrac5{AC}=\dfrac8{BC}$.`,r`$AC=\dfrac{45}6=7{,}5$ cm ; $NC=2{,}5$ cm ; $BC=\dfrac{72}6=12$ cm.`]}]});

K("4AS","math","m4-12","Transformations du plan","التحويلات النقطية",{
r:[r`Symétries et translations : longueurs, angles et aires conservés.`,r`Translation de vecteur $\vec u$ : $\vec{MM'}=\vec u$.`,r`Homothétie $(O\,;k)$ : $\vec{OM'}=k\vec{OM}$ ; longueurs $\times|k|$, aires $\times k^2$.`,r`L'image d'une droite par une homothétie est une droite parallèle.`],
q:[[r`L'homothétie de centre $O$ et de rapport $-1$ est :`,"la symétrie de centre $O$","une translation","une symétrie axiale","l'identité",r`$\vec{OM'}=-\vec{OM}$.`],
[r`$ABCD$ parallélogramme : $t_{\vec{AB}}(D)$ est :`,"$C$","$B$","$A$","$D$",r`$\vec{DC}=\vec{AB}$.`],
[r`Aire $9$ cm², rapport $-3$ : l'aire de l'image est :`,"81 cm²","27 cm²","$-27$ cm²","9 cm²",r`$9\times9$.`],
[r`$A$, $B$, $C$ alignés dans cet ordre, $AB=3$, $BC=5$. L'homothétie de centre $A$ qui transforme $B$ en $C$ a pour rapport :`,r`$\dfrac83$`,r`$\dfrac53$`,r`$\dfrac38$`,r`$-\dfrac83$`,r`$AC=8$.`],
[r`$ABCD$ parallélogramme de centre $O$. L'homothétie de centre $A$ et de rapport $2$ transforme $O$ en :`,"$C$","$A$","$B$","$D$",r`$\vec{AC}=2\vec{AO}$.`]],
e:[{ref:5,min:8,e:[r`$ABC$ est un triangle. $D$ est le symétrique de $A$ par rapport à $B$ et $E$ celui de $A$ par rapport à $C$.`,r`Par quelle homothétie passe-t-on de $[BC]$ à $[DE]$ ? En déduire que $(DE)\parallel(BC)$ et $DE=2BC$.`],
s:[r`$\vec{AD}=2\vec{AB}$ et $\vec{AE}=2\vec{AC}$ : homothétie de centre $A$ et de rapport 2.`,r`L'image d'une droite est une droite parallèle et les longueurs sont multipliées par 2.`]},
{ref:6,min:8,e:[r`(D'après Brevet 2024) Repère orthonormé : $B(4\,;-1)$, $C(4\,;2)$ et $E(4\,;-4)$. $h$ est l'homothétie de centre $C$ qui transforme $E$ en $B$.`,r`Calculer $CE$ et $CB$, puis trouver le rapport de $h$.`],
s:[r`$CE=6$ et $CB=3$.`,r`$B$ et $E$ sont du même côté de $C$, donc $k>0$ : $k=\dfrac{CB}{CE}=\dfrac12$.`]}]});

K("4AS","math","m4-13","Trigonométrie","حساب المثلثات",{
r:[r`$\cos=\dfrac{\text{adj}}{\text{hyp}}$, $\sin=\dfrac{\text{opp}}{\text{hyp}}$, $\tan=\dfrac{\text{opp}}{\text{adj}}$.`,r`$\cos^2x+\sin^2x=1$ ; $1+\tan^2x=\dfrac1{\cos^2x}$.`,r`$30^\circ$ : $\sin=\dfrac12$, $\cos=\dfrac{\sqrt3}2$, $\tan=\dfrac{\sqrt3}3$. $60^\circ$ : $\sin=\dfrac{\sqrt3}2$, $\cos=\dfrac12$, $\tan=\sqrt3$.`],
q:[[r`$ABC$ rectangle en $A$, $AB=7$, $AC=24$. $BC$ vaut :`,"$25$","$31$","$17$",r`$\sqrt{527}$`,r`$49+576=625$.`],
[r`$\sin^222^\circ+\sin^268^\circ$ est égal à :`,"$1$","$2$","$0$","$90$",r`$\sin68^\circ=\cos22^\circ$.`],
[r`$\cos^230^\circ-\sin^230^\circ$ est égal à :`,r`$\dfrac12$`,"$1$",r`$\dfrac{\sqrt3}2$`,"$0$",r`$\dfrac34-\dfrac14$.`],
[r`$\tan60^\circ$ est égal à :`,r`$\sqrt3$`,r`$\dfrac{\sqrt3}3$`,"$1$",r`$\dfrac12$`,r`$\dfrac{\sqrt3/2}{1/2}$.`],
[r`On connaît l'hypoténuse et on cherche le côté adjacent. On utilise :`,"le cosinus","le sinus","la tangente","Pythagore seul",r`$\text{adj}=\text{hyp}\times\cos$.`]],
e:[{ref:5,min:12,e:[r`D'un point $A$ situé à 30 m du pied $B$ d'un château d'eau, on voit son sommet $S$ sous un angle $\widehat{BAS}=40^\circ$. On recule jusqu'en $C$, à 50 m de $B$.`,r`a) Calculer $BS$ au dixième de mètre.`,r`b) Sous quel angle voit-on $S$ depuis $C$ ? (au degré)`],
s:[r`a) $BS=30\times\tan40^\circ\approx25{,}2$ m.`,r`b) $\tan\widehat{BCS}=\dfrac{BS}{50}\approx0{,}503$ donc l'angle mesure environ $27^\circ$.`]},
{ref:7,min:15,e:[r`(Brevet 2026) $(C)$ est un cercle de centre $O$ et de diamètre $[AB]$, $AB=6$ cm. $M$ est un point de $(C)$ tel que $\widehat{BOM}=60^\circ$.`,r`a) Quelle est la nature de $OBM$ ?`,r`b) Montrer que $\widehat{BAM}=30^\circ$ et que $AM=3\sqrt3$ cm.`,r`c) $H$ est le projeté orthogonal de $O$ sur $(AM)$. Calculer $OH$.`],
s:[r`a) $OB=OM$ et l'angle au sommet mesure $60^\circ$ : $OBM$ est équilatéral.`,r`b) L'angle inscrit vaut la moitié de l'angle au centre : $30^\circ$. $AMB$ est rectangle en $M$ : $AM=6\cos30^\circ=3\sqrt3$ cm.`,r`c) $OH=OA\sin30^\circ=3\times\dfrac12=1{,}5$ cm.`]}]});

K("4AS","math","m4-14","Fonctions affines","الدوال التآلفية",{
r:[r`$f(x)=ax+b$ ; $b=f(0)$ ; $a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.`,r`$a>0$ : croissante. $a<0$ : décroissante.`,r`$f(x)=g(x)$ : abscisse du point commun des deux droites.`,r`$f(x)>g(x)$ : la droite de $f$ est au-dessus de celle de $g$.`],
q:[[r`La droite de $g$ passe par $A(1\,;2)$ et $B(-1\,;6)$. $g(x)$ est :`,"$-2x+4$","$x+1$","$-x+5$","$2x$",r`$a=\dfrac{6-2}{-1-1}=-2$. (Brevet 2023)`],
[r`La droite de $f$ passe par $M(2\,;-3)$ et $N(1\,;-1)$. $f(x)$ est :`,"$-2x+1$","$x-2$","$2x-7$","$-x-1$",r`$a=\dfrac{-3+1}{2-1}=-2$. (Brevet 2022)`],
[r`$f(x)=3x-7$ : l'antécédent de $5$ est :`,"$4$","$8$","$-4$","$22$",r`$3x=12$.`],
[r`$2x-1>-x+5$ équivaut à :`,"$x>2$","$x<2$","$x>6$","$x>4$",r`$3x>6$.`],
[r`$|x+2|=3$ a pour solutions :`,r`$\{-5\,;1\}$`,r`$\{1\}$`,r`$\{-1\,;5\}$`,r`$\{-5\,;-1\}$`,r`$x+2=\pm3$.`]],
e:[{ref:2,min:12,e:[r`Trouver la fonction affine $f$ :`,r`a) $f(1)=-1$ et $f(3)=5$`,r`b) $f(-2)=6$ et $f(2)=-4$`,r`c) sa droite passe par $A(0\,;2)$ et $B(4\,;0)$.`],
s:[r`a) $a=\dfrac{5+1}{3-1}=3$, $b=-4$ : $f(x)=3x-4$.`,r`b) $a=\dfrac{-10}4=-\dfrac52$, $b=1$ : $f(x)=-\dfrac52x+1$.`,r`c) $b=2$, $4a+2=0$ : $f(x)=-\dfrac12x+2$.`]},
{ref:4,min:12,e:[r`a) Dans un même repère, représenter $f(x)=2x-1$ et $g(x)=-x+5$.`,r`b) Lire les coordonnées de leur point commun et vérifier par le calcul.`,r`c) Résoudre $f(x)>g(x)$.`],
s:[r`a) $f$ : points $(0\,;-1)$ et $(2\,;3)$. $g$ : points $(0\,;5)$ et $(5\,;0)$.`,r`b) $2x-1=-x+5$ donne $x=2$ et $y=3$ : point $(2\,;3)$.`,r`c) $S=]2\,;+\infty[$.`]}]});

K("4AS","math","m4-15","Probabilités","الاحتمالات",{
r:[r`$P(A)=\dfrac{\text{cas favorables}}{\text{cas possibles}}$ ; $P(\bar A)=1-P(A)$.`,r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`,r`Incompatibles : $P(A\cap B)=0$. Indépendants : $P(A\cap B)=P(A)\times P(B)$.`,r`Arbre : multiplier le long d'un chemin, additionner les chemins.`],
q:[[r`$A$ et $B$ incompatibles : $P(A\cap B)$ vaut :`,"$0$","$1$","$P(A)$","$P(A)P(B)$",r`Ils ne se réalisent pas ensemble.`],
[r`Deux piles de suite avec une pièce équilibrée :`,r`$\dfrac14$`,"$1$",r`$\dfrac12$`,r`$\dfrac13$`,r`$\dfrac12\times\dfrac12$.`],
[r`On lance deux dés. La somme la plus probable est :`,"$7$","$6$","$12$","$2$",r`6 cas sur 36.`],
[r`Un jeton parmi 12 (1 à 12). Probabilité d'un diviseur de 12 :`,r`$\dfrac12$`,r`$\dfrac13$`,r`$\dfrac5{12}$`,r`$\dfrac14$`,r`1, 2, 3, 4, 6, 12.`],
[r`$P(A)=0{,}45$, $P(B)=0{,}3$, $P(A\cup B)=0{,}6$. $P(A\cap B)$ vaut :`,"$0{,}15$","$0{,}75$","$0{,}135$","$0{,}3$",r`$0{,}45+0{,}3-0{,}6$.`]],
e:[{ref:4,min:12,e:[r`Sur 60 clients d'une boutique, 35 ont acheté du thé, 28 du sucre et 15 les deux. Calculer la probabilité qu'un client choisi au hasard ait acheté :`,r`a) seulement du thé`,r`b) au moins l'un des deux`,r`c) aucun des deux.`],
s:[r`a) $35-15=20$ : $\dfrac{20}{60}=\dfrac13$.`,r`b) $35+28-15=48$ : $\dfrac{48}{60}=\dfrac45$.`,r`c) $1-\dfrac45=\dfrac15$.`]},
{ref:6,min:12,e:[r`Une machine a deux pièces. La pièce 1 tombe en panne avec la probabilité 0,1 et la pièce 2 avec la probabilité 0,2, indépendamment. Calculer la probabilité que :`,r`a) les deux marchent`,r`b) une seule tombe en panne.`],
s:[r`a) $0{,}9\times0{,}8=0{,}72$.`,r`b) $0{,}1\times0{,}8+0{,}9\times0{,}2=0{,}08+0{,}18=0{,}26$.`]}]});

K("4AS","math","m4-16","Pyramide","الهرم",{
r:[r`$V=\dfrac13\times B\times h$.`,r`Pyramide régulière : base régulière, faces latérales isocèles superposables.`,r`Base à $n$ côtés : $n+1$ faces, $2n$ arêtes, $n+1$ sommets.`,r`Section parallèle à la base : aire $\times k^2$, volume $\times k^3$.`],
q:[[r`Une pyramide de base pentagonale a :`,"10 arêtes","5 arêtes","6 arêtes","15 arêtes",r`$2n$.`],
[r`Base : carré de côté 7 cm ; hauteur 9 cm. $V$ vaut :`,"147 cm³","441 cm³","63 cm³","220,5 cm³",r`$\dfrac{49\times9}3$.`],
[r`Section au cinquième de la hauteur (depuis le sommet) d'une base de 75 cm². Son aire est :`,"3 cm²","15 cm²","5 cm²","25 cm²",r`$\dfrac{75}{25}$.`],
[r`$k=\dfrac12$ : le volume est divisé par :`,"$8$","$4$","$2$","$6$",r`$2^3$.`],
[r`Les faces latérales d'une pyramide régulière sont des triangles :`,"isocèles","rectangles","quelconques","tous équilatéraux",r`Superposables.`]],
e:[{ref:3,min:15,e:[r`$SABCD$ est une pyramide régulière de base carrée de centre $O$. $AB=10$ cm et $SA=13$ cm. $I$ est le milieu de $[AB]$.`,r`a) Calculer $SI$ et l'aire latérale.`,r`b) Calculer $SO$ (valeur exacte), puis le volume arrondi au cm³.`],
s:[r`a) $SI=\sqrt{13^2-5^2}=12$ cm. Aire latérale : $4\times\dfrac{10\times12}2=240$ cm².`,r`b) $SO=\sqrt{12^2-5^2}=\sqrt{119}$ cm. $V=\dfrac13\times100\times\sqrt{119}\approx364$ cm³.`]},
{ref:5,min:12,e:[r`Une pyramide a une base d'aire 75 cm² et une hauteur de 15 cm. On la coupe par un plan parallèle à la base, à 3 cm du sommet.`,r`Calculer l'aire de la section, le volume de la petite pyramide et celui du tronc.`],
s:[r`$k=\dfrac3{15}=\dfrac15$. Section : $\dfrac{75}{25}=3$ cm².`,r`Grande pyramide : $\dfrac13\times75\times15=375$ cm³ ; petite : $\dfrac{375}{125}=3$ cm³.`,r`Tronc : $375-3=372$ cm³.`]}]});

K("4AS","math","m4-17","Cône de révolution","المخروط الدوراني",{
r:[r`$g^2=r^2+h^2$ ; aire latérale $\pi rg$ ; aire totale $\pi rg+\pi r^2$.`,r`$V=\dfrac13\pi r^2h$.`,r`Angle du patron : $\dfrac{360\times r}g$ degrés.`],
q:[[r`$r=3$, $h=4$ : $V$ vaut :`,r`$12\pi$`,r`$36\pi$`,r`$16\pi$`,r`$15\pi$`,r`$\dfrac{9\times4}3\pi$.`],
[r`$r=2$, $g=8$ : l'angle du patron est :`,r`$90^\circ$`,r`$45^\circ$`,r`$180^\circ$`,r`$120^\circ$`,r`$\dfrac{720}8$.`],
[r`$r=8$, $h=15$ : $g$ vaut :`,"$17$","$23$","$7$","$13$",r`$64+225=289$.`],
[r`$k=\dfrac13$ : le volume est divisé par :`,"$27$","$9$","$3$","$6$",r`$3^3$.`],
[r`$r=6$ et $V=84\pi$ : $h$ vaut :`,"$7$","$14$","$2{,}3$","$42$",r`$\dfrac{36h}3=84$.`]],
e:[{ref:4,min:8,e:[r`Un sablier est formé de deux cônes identiques de rayon 3 cm et de hauteur 7 cm. Le sable remplit exactement le cône du haut et s'écoule à raison de 11 cm³ par minute.`,r`En combien de temps le cône du haut se vide-t-il ? (à la minute)`],
s:[r`$V=\dfrac13\pi\times9\times7=21\pi\approx66$ cm³.`,r`$66\div11=6$ minutes.`]},
{ref:6,min:18,e:[r`(Brevet 2026) Un seau est un tronc de cône. Ses cercles de base ont pour rayons $OA=2$ dm et $O'A'=1{,}2$ dm. Sa hauteur est $OO'=1{,}8$ dm. $S$ est le sommet du cône.`,r`a) Montrer que $SO'=2{,}7$ dm.`,r`b) Calculer le volume du grand cône.`,r`c) En déduire le volume du seau en litres.`],
s:[r`a) Thalès : $\dfrac{SO'}{SO'+1{,}8}=\dfrac{1{,}2}2=0{,}6$, donc $0{,}4\,SO'=1{,}08$ et $SO'=2{,}7$ dm.`,r`b) $SO=4{,}5$ dm : $V=\dfrac13\pi\times4\times4{,}5=6\pi\approx18{,}85$ dm³.`,r`c) Petit cône : $0{,}6^3\times6\pi=1{,}296\pi$. Seau : $4{,}704\pi\approx14{,}8$ dm³, soit 14,8 L.`]}]});

/* ===================== PHYSIQUE-CHIMIE 4AS ===================== */
K("4AS","pc","p4-1","Les matériaux","المواد",{
r:[r`Trois familles : métalliques (conducteurs), organiques (isolants, légers), céramiques (dures, cassantes).`,r`Un métal est un corps pur ; un alliage est un mélange (acier, bronze, laiton).`,r`Rouille : $4Fe+3O_2\to2Fe_2O_3$, poreuse, la corrosion continue.`,r`Alumine : $4Al+3O_2\to2Al_2O_3$, imperméable, elle protège l'aluminium.`],
q:[[r`La porcelaine est un matériau :`,"céramique","métallique","organique","plastique",r`Dure et cassante.`],
[r`L'or et le cuivre sont :`,"conducteurs","isolants","des plastiques","des céramiques",r`Ce sont des métaux.`],
[r`La formule de l'alumine est :`,r`$Al_2O_3$`,r`$AlO$`,r`$Al_3O_4$`,r`$AlO_2$`,r`Oxyde d'aluminium.`],
[r`L'aimant attire :`,"le fer","le cuivre","l'aluminium","l'or",r`Il permet de trier l'acier.`],
[r`La formule de la rouille est :`,r`$Fe_2O_3$`,r`$FeO$`,r`$Fe_3O_4$`,r`$Fe$`,r`Oxyde de fer III.`]],
e:[{ref:10,min:12,e:[r`Une canette vide en aluminium a une masse de 13,5 g. Une boîte de conserve en acier a une masse de 39 g. $\rho_{Al}=2{,}7$ g/cm³ ; $\rho_{acier}=7{,}8$ g/cm³.`,r`a) Calculer le volume de métal de chaque récipient.`,r`b) Les canettes et les boîtes sont mélangées. Proposer un moyen rapide de les trier.`,r`c) Calculer la masse d'aluminium récupérée avec 200 canettes.`],
s:[r`a) $\dfrac{13{,}5}{2{,}7}=5$ cm³ et $\dfrac{39}{7{,}8}=5$ cm³.`,r`b) Un aimant : il attire l'acier, pas l'aluminium.`,r`c) $200\times13{,}5=2700$ g $=2{,}7$ kg.`]},
{ref:6,min:8,e:[r`On plonge trois plastiques dans l'eau douce, puis dans l'eau salée. P1 flotte dans les deux ; P2 coule dans les deux ; P3 coule dans l'eau douce et flotte dans l'eau salée.`,r`Identifier P1, P2 et P3 parmi : PVC, PS et PE.`],
s:[r`P1 est le PE, moins dense que l'eau douce.`,r`P2 est le PVC, le plus dense.`,r`P3 est le PS : sa densité est comprise entre celles de l'eau douce et de l'eau salée.`]}]});

K("4AS","pc","p4-2","Atomes, molécules et réactions chimiques","الذرات والجزيئات والتفاعلات الكيميائية",{
r:[r`Lavoisier : la masse totale et les atomes se conservent.`,r`$n=\dfrac mM$ ; pour un gaz $n=\dfrac V{V_m}$.`,r`$aA+bB\to cC$ : $\dfrac{n_A}a=\dfrac{n_B}b=\dfrac{n_C}c$.`,r`Réactif limitant : celui qui a le plus petit rapport $\dfrac na$.`,r`$M$ en g/mol : H 1 ; C 12 ; N 14 ; O 16 ; S 32 ; Fe 56.`],
q:[[r`La molécule d'argon est :`,"monoatomique","diatomique","triatomique","un ion",r`Gaz rare.`],
[r`L'atome d'oxygène est modélisé en :`,"rouge","noir","blanc","bleu",r`C noir, H blanc, N bleu.`],
[r`Pendant une réaction, la masse totale :`,"se conserve","diminue","augmente","s'annule",r`Loi de Lavoisier.`],
[r`Le gaz qui trouble l'eau de chaux est :`,r`$CO_2$`,r`$O_2$`,r`$H_2$`,r`$N_2$`,r`Test caractéristique.`],
[r`Le gaz toxique d'une combustion incomplète est :`,r`$CO$`,r`$CO_2$`,r`$N_2$`,r`$O_2$`,r`Incolore et inodore.`]],
e:[{ref:5,min:15,e:[r`On brûle 22 g de propane $C_3H_8$.`,r`a) Écrire l'équation de la combustion complète.`,r`b) Calculer la quantité de matière de propane.`,r`c) Calculer les masses de dioxygène consommé, de dioxyde de carbone et d'eau formés.`],
s:[r`a) $C_3H_8+5O_2\to3CO_2+4H_2O$.`,r`b) $M=3\times12+8=44$ g/mol ; $n=\dfrac{22}{44}=0{,}5$ mol.`,r`c) $O_2$ : $2{,}5\times32=80$ g ; $CO_2$ : $1{,}5\times44=66$ g ; $H_2O$ : $2\times18=36$ g.`,r`Vérification : $22+80=102$ et $66+36=102$.`]},
{ref:6,min:15,e:[r`On chauffe 11,2 g de fer avec 4,8 g de soufre. Il se forme du sulfure de fer $FeS$.`,r`a) Calculer les quantités de matière de fer et de soufre.`,r`b) Quel est le réactif limitant ?`,r`c) Calculer la masse de $FeS$ formé et la masse du réactif restant.`],
s:[r`a) $n(Fe)=\dfrac{11{,}2}{56}=0{,}2$ mol ; $n(S)=\dfrac{4{,}8}{32}=0{,}15$ mol.`,r`b) $Fe+S\to FeS$ : le soufre est limitant.`,r`c) $m(FeS)=0{,}15\times88=13{,}2$ g ; fer restant : $0{,}05\times56=2{,}8$ g.`]}]});

K("4AS","pc","p4-3","Préparation d'une solution aqueuse","تحضير محلول مائي",{
r:[r`$C=\dfrac nV$ (mol/L) ; $C_m=\dfrac mV$ (g/L) ; $C_m=C\times M$.`,r`Dilution : $C_iV_i=C_fV_f$ ; facteur $F=\dfrac{C_i}{C_f}=\dfrac{V_f}{V_i}$.`,r`Cation : ion positif (électrons perdus). Anion : ion négatif (électrons gagnés).`,r`Une solution est électriquement neutre.`],
q:[[r`L'unité de la concentration molaire est :`,"mol/L","g/L","mol","g/mol",r`$C=\dfrac nV$.`],
[r`Un cation est un ion :`,"positif","négatif","neutre","sans masse",r`Il a perdu des électrons.`],
[r`Une dilution conserve :`,"la quantité de soluté","le volume","la concentration","le pH",r`On ajoute de l'eau.`],
[r`Pour diluer 10 fois, $20$ mL deviennent :`,"200 mL","100 mL","400 mL","30 mL",r`$20\times10$.`],
[r`Un volume précis se prépare dans :`,"une fiole jaugée","un bécher","une éprouvette","un erlenmeyer",r`Trait de jauge.`]],
e:[{ref:1,min:10,e:[r`On dissout 5,85 g de chlorure de sodium pour obtenir 500 mL de solution. $M(NaCl)=58{,}5$ g/mol.`,r`a) Calculer la quantité de matière de sel.`,r`b) Calculer la concentration molaire, puis la concentration massique.`],
s:[r`a) $n=\dfrac{5{,}85}{58{,}5}=0{,}1$ mol.`,r`b) $C=\dfrac{0{,}1}{0{,}5}=0{,}2$ mol/L ; $C_m=\dfrac{5{,}85}{0{,}5}=11{,}7$ g/L.`]},
{ref:5,min:10,e:[r`On prélève 20 mL d'une solution $S_1$ à 0,40 mol/L et on complète à 200 mL avec de l'eau distillée.`,r`a) Calculer le facteur de dilution.`,r`b) Calculer la concentration de la solution fille.`,r`c) Quel volume d'eau a-t-on ajouté ?`],
s:[r`a) $F=\dfrac{200}{20}=10$.`,r`b) $C_f=\dfrac{0{,}40}{10}=0{,}040$ mol/L.`,r`c) $200-20=180$ mL.`]}]});

K("4AS","pc","p4-4","Solutions acide, basique et neutre","المحاليل: حمضي وقاعدي ومعتدل",{
r:[r`Acide : $pH<7$, plus d'ions $H_3O^+$ que d'ions $OH^-$. Basique : $pH>7$, plus d'ions $OH^-$.`,r`$HCl+H_2O\to H_3O^++Cl^-$.`,r`Dilution par 10 d'un acide fort : le pH augmente d'une unité (sans dépasser 7) ; d'une base forte : il diminue d'une unité.`,r`On verse toujours l'acide dans l'eau.`],
q:[[r`Une solution de $pH=3$ est :`,"acide","basique","neutre","pure",r`$3<7$.`],
[r`La soude $NaOH$ est :`,"basique","acide","neutre","un sel neutre",r`Elle libère $OH^-$.`],
[r`Une solution basique a plus d'ions :`,r`$OH^-$`,r`$H_3O^+$`,r`$Na^+$`,r`$Cl^-$`,r`Que d'ions $H_3O^+$.`],
[r`On dilue un acide : son pH`,"augmente","diminue","ne change pas","devient 14",r`Il se rapproche de 7.`],
[r`Pour une valeur exacte du pH, on utilise :`,"un pH-mètre","un papier pH","une balance","une pipette",r`Le papier donne une valeur approchée.`]],
e:[{ref:5,min:10,e:[r`On prélève 5 mL d'une solution de soude à 0,2 g/L et on complète à 40 mL avec de l'eau distillée.`,r`a) Calculer le facteur de dilution.`,r`b) Calculer la concentration massique de la solution diluée.`,r`c) Quel volume d'eau a été ajouté ?`,r`d) Le pH augmente-t-il ou diminue-t-il ?`],
s:[r`a) $F=\dfrac{40}5=8$.`,r`b) $\dfrac{0{,}2}8=0{,}025$ g/L.`,r`c) $40-5=35$ mL.`,r`d) Il diminue : une base diluée se rapproche de 7.`]},
{ref:6,min:8,e:[r`Une solution de soude a un pH de 12,4. On la dilue 10 fois, puis on dilue encore 10 fois la solution obtenue, et une troisième fois.`,r`a) Donner le pH après chaque dilution.`,r`b) La solution finale est-elle neutre ?`],
s:[r`a) $11{,}4$ ; $10{,}4$ ; $9{,}4$.`,r`b) Non : $9{,}4>7$, elle est encore basique.`]}]});

K("4AS","pc","p4-5","Masse, volume et masse volumique","الكتلة والحجم والكتلة الحجمية",{
r:[r`$\rho=\dfrac mV$ ; 1 g/cm³ = 1000 kg/m³ = 1 kg/L.`,r`Densité d'un solide ou d'un liquide : $d=\dfrac\rho{\rho_{eau}}$.`,r`Gaz par rapport à l'air : $d=\dfrac M{29}$.`,r`$d<1$ : le corps flotte sur l'eau.`],
q:[[r`L'unité légale de $\rho$ est :`,"kg/m³","g/mL","kg/L","g",r`Système international.`],
[r`$135$ g et $50$ cm³ donnent :`,"2,7 g/cm³","0,37 g/cm³","6750 g/cm³","85 g/cm³",r`$\dfrac{135}{50}$.`],
[r`La densité s'exprime :`,"sans unité","en g/cm³","en kg","en N",r`C'est un rapport.`],
[r`Dans l'eau, un corps de densité $1{,}3$ :`,"coule","flotte","se dissout","s'évapore",r`$1{,}3>1$.`],
[r`$2500$ mL égalent :`,"2,5 L","25 L","0,25 L","250 L",r`$\div1000$.`]],
e:[{ref:2,min:8,e:[r`Un cylindre de masse 135 g est plongé dans une éprouvette contenant 40 mL d'eau. Le niveau monte à 90 mL.`,r`a) Calculer son volume.`,r`b) Calculer sa masse volumique en g/cm³, puis en kg/m³.`,r`c) Identifier le métal.`],
s:[r`a) $90-40=50$ cm³.`,r`b) $\rho=\dfrac{135}{50}=2{,}7$ g/cm³ $=2700$ kg/m³.`,r`c) L'aluminium.`]},
{ref:10,min:15,e:[r`Une bille d'aluminium ($\rho=2{,}7$ g/cm³) de masse 27 g fait monter l'eau d'une éprouvette de 40 mL à 65 mL.`,r`a) Calculer son volume. Est-elle pleine ?`,r`b) Calculer le volume du creux.`,r`c) Flotte-t-elle ?`],
s:[r`a) $V=25$ cm³. Pleine, elle occuperait $\dfrac{27}{2{,}7}=10$ cm³ : elle est creuse.`,r`b) $25-10=15$ cm³.`,r`c) Masse volumique moyenne : $\dfrac{27}{25}=1{,}08$ g/cm³ $>1$ : elle coule.`]}]});

K("4AS","pc","p4-6","Forces et équilibre","القوى والتوازن",{
r:[r`Une force : point d'application, direction, sens, intensité (en newton).`,r`Équilibre d'un solide soumis à deux forces : même droite, sens contraires, même intensité.`,r`Ressort : $T=K\times\Delta L$, avec $K$ en N/m et $\Delta L$ en m.`,r`Archimède : $F_A=\rho_{liquide}\times V_{immergé}\times g$, verticale vers le haut.`,r`Gravitation : $F=G\dfrac{m_Am_B}{d^2}$.`],
q:[[r`L'unité de force est :`,"le newton","le kilogramme","le joule","le watt",r`Symbole N.`],
[r`Le poids de $2$ kg ($g=10$ N/kg) est :`,"20 N","5 N","0,2 N","2 N",r`$P=mg$.`],
[r`Le poids est une force :`,"à distance","de contact","nulle","horizontale",r`La Terre attire sans toucher.`],
[r`La raideur s'exprime en :`,"N/m","N","m","N/kg",r`$K=\dfrac T{\Delta L}$.`],
[r`La poussée d'Archimède est dirigée :`,"vers le haut","vers le bas","de côté","vers le nord",r`Verticale.`]],
e:[{ref:4,min:10,e:[r`Un corps de 400 g est suspendu à un ressort. L'allongement est de 8 cm. $g=10$ N/kg.`,r`a) Calculer le poids du corps.`,r`b) Écrire la condition d'équilibre et en déduire la tension.`,r`c) Calculer la raideur du ressort.`],
s:[r`a) $P=0{,}4\times10=4$ N.`,r`b) $\vec P+\vec T=\vec0$ donc $T=P=4$ N.`,r`c) $K=\dfrac4{0{,}08}=50$ N/m.`]},
{ref:5,min:15,e:[r`On accroche des masses à un ressort de longueur à vide 10 cm ($g=10$ N/kg) : 50 g → 12 cm ; 100 g → 14 cm ; 150 g → 16 cm ; 200 g → 18 cm.`,r`a) Montrer que $T$ est proportionnelle à $\Delta L$ et calculer $K$.`,r`b) Quelle est la longueur du ressort pour 120 g ?`,r`c) Quelle masse maximale peut-on accrocher si la longueur ne doit pas dépasser 30 cm ?`],
s:[r`a) $\dfrac{0{,}5}{0{,}02}=\dfrac1{0{,}04}=\dfrac{1{,}5}{0{,}06}=\dfrac2{0{,}08}=25$ : $K=25$ N/m.`,r`b) $T=1{,}2$ N, $\Delta L=\dfrac{1{,}2}{25}=0{,}048$ m $=4{,}8$ cm : $L=14{,}8$ cm.`,r`c) $\Delta L=0{,}20$ m, $T=5$ N : $m=0{,}5$ kg.`]}]});

K("4AS","pc","p4-7","Courant électrique, nœuds et mailles","التيار الكهربائي وقانونا العقد والحلقات",{
r:[r`Hors du générateur, le courant va de la borne + à la borne −.`,r`Loi des nœuds : somme des intensités qui arrivent = somme de celles qui repartent.`,r`Loi des mailles, en série : $U_G=U_1+U_2$. En dérivation : même tension.`,r`Mesure : $\text{valeur}=\dfrac{\text{calibre}\times\text{lecture}}{\text{nombre de divisions}}$.`],
q:[[r`L'ampèremètre se branche :`,"en série","en dérivation","n'importe où","aux bornes de la pile seule",r`Il est traversé par le courant.`],
[r`En série, l'intensité est :`,"la même partout","partagée","nulle","plus grande après la lampe",r`Loi d'unicité.`],
[r`En dérivation, les récepteurs ont :`,"la même tension","la même intensité","des tensions différentes","une tension nulle",r`Mêmes bornes.`],
[r`Calibre $3$ A, lecture 60 sur 100 :`,"1,8 A","5 A","0,18 A","0,6 A",r`$\dfrac{3\times60}{100}$.`],
[r`$0{,}3$ A et $0{,}5$ A arrivent à un nœud ; il repart :`,"0,8 A","0,2 A","0,15 A","0,5 A",r`Loi des nœuds.`]],
e:[{ref:5,min:8,e:[r`Deux lampes $L_1$ et $L_2$ sont en dérivation aux bornes d'un générateur de 12 V. Le générateur débite 1,2 A et $L_1$ est traversée par 0,45 A.`,r`a) Calculer l'intensité dans $L_2$.`,r`b) Quelle est la tension aux bornes de chaque lampe ?`],
s:[r`a) $I_2=1{,}2-0{,}45=0{,}75$ A.`,r`b) 12 V pour chacune.`]},
{ref:7,min:8,e:[r`Un générateur de 6 V alimente deux lampes en série. $U_1=2{,}5$ V et $I=0{,}2$ A.`,r`a) Calculer la tension aux bornes de $L_2$.`,r`b) Quelle est l'intensité dans $L_2$ ?`,r`c) $L_1$ grille. Que devient $L_2$ ?`],
s:[r`a) $U_2=6-2{,}5=3{,}5$ V.`,r`b) $0{,}2$ A.`,r`c) Le circuit est ouvert : $L_2$ s'éteint.`]}]});

K("4AS","pc","p4-8","Conducteur ohmique","الناقل الأومي",{
r:[r`$U=R\times I$ : la caractéristique est une droite passant par l'origine.`,r`Série : $R_{éq}=R_1+R_2$. Dérivation : $R_{éq}=\dfrac{R_1R_2}{R_1+R_2}$.`,r`Couleurs : noir 0, marron 1, rouge 2, orange 3, jaune 4, vert 5, bleu 6, violet 7, gris 8, blanc 9. Le 3e anneau donne le nombre de zéros.`],
q:[[r`La loi d'Ohm s'écrit :`,r`$U=R\times I$`,r`$U=\dfrac RI$`,r`$R=U\times I$`,r`$I=R\times U$`,r`V = Ω × A.`],
[r`$R=50\ \Omega$ et $I=0{,}2$ A : $U$ vaut :`,"10 V","250 V","0,004 V","50,2 V",r`$50\times0{,}2$.`],
[r`Jaune, violet, rouge :`,r`$4700\ \Omega$`,r`$47\ \Omega$`,r`$472\ \Omega$`,r`$470\ \Omega$`,r`4, 7 et deux zéros.`],
[r`$40\ \Omega$ et $60\ \Omega$ en série donnent :`,r`$100\ \Omega$`,r`$24\ \Omega$`,r`$20\ \Omega$`,r`$2400\ \Omega$`,r`On additionne.`],
[r`La caractéristique passe par :`,"l'origine","le point 1","l'infini","aucun point fixe",r`$U=0$ si $I=0$.`]],
e:[{ref:3,min:10,e:[r`Deux conducteurs ohmiques $R_1=40\ \Omega$ et $R_2=60\ \Omega$ sont branchés sous 24 V.`,r`a) Calculer $R_{éq}$ et l'intensité en série.`,r`b) Même question en dérivation.`],
s:[r`a) $R_{éq}=100\ \Omega$ ; $I=\dfrac{24}{100}=0{,}24$ A.`,r`b) $R_{éq}=\dfrac{40\times60}{100}=24\ \Omega$ ; $I=\dfrac{24}{24}=1$ A.`]},
{ref:9,min:10,e:[r`Une lampe fonctionne normalement sous 6 V avec un courant de 0,2 A. On dispose seulement d'une batterie de 12 V.`,r`a) Que risque la lampe si on la branche directement ?`,r`b) On place un conducteur ohmique $R$ en série avec la lampe. Quelle tension doit-il recevoir ?`,r`c) Calculer $R$ et donner ses trois premiers anneaux.`],
s:[r`a) Elle est en surtension : elle grille.`,r`b) $12-6=6$ V.`,r`c) $R=\dfrac6{0{,}2}=30\ \Omega$ : orange, noir, noir.`]}]});

K("4AS","pc","p4-9","Puissance et énergie électriques","الاستطاعة والطاقة الكهربائية",{
r:[r`$P=U\times I$ ; pour un conducteur ohmique $P=R\times I^2$.`,r`$E=P\times t$ ; 1 kWh = $3{,}6\times10^6$ J.`,r`Appareils en dérivation : les puissances et les intensités s'additionnent.`,r`Le fusible ou le disjoncteur coupe si l'intensité est trop forte.`],
q:[[r`L'unité de puissance est :`,"le watt","le joule","le volt","le kWh",r`Symbole W.`],
[r`$1000$ W pendant $2$ h consomment :`,"2 kWh","0,5 kWh","2000 kWh","20 kWh",r`$1\times2$.`],
[r`$1$ kWh est égal à :`,r`$3{,}6\times10^6$ J`,"3600 J","1000 J",r`$3{,}6\times10^3$ J`,r`$1000\times3600$.`],
[r`Une lampe $100$ W ; $220$ V est traversée par :`,"0,45 A","22 000 A","2,2 A","120 A",r`$\dfrac{100}{220}$.`],
[r`Le fusible protège contre :`,"un courant trop fort","l'usure","le froid","une panne de courant",r`Il fond et ouvre le circuit.`]],
e:[{ref:4,min:10,e:[r`Une installation de 220 V alimente en même temps un radiateur de 1500 W, une bouilloire de 1000 W et quatre lampes de 25 W. Le fusible est de 10 A.`,r`a) Calculer la puissance totale et l'intensité totale.`,r`b) Le fusible fond-il ? Lequel faut-il choisir : 10 A, 16 A ou 20 A ?`],
s:[r`a) $P=1500+1000+100=2600$ W ; $I=\dfrac{2600}{220}\approx11{,}8$ A.`,r`b) Oui, car $11{,}8>10$. Le calibre 16 A convient : c'est le plus petit calibre supérieur à 11,8 A. L'installation (fils) doit être prévue pour ce calibre : ce choix revient à un électricien.`]},
{ref:10,min:12,e:[r`Une famille remplace 10 lampes de 60 W par 10 lampes LED de 9 W. Elles éclairent 5 h par jour. Le kWh coûte 6 MRU.`,r`a) Calculer l'énergie consommée en 30 jours avec les anciennes lampes, puis avec les LED.`,r`b) Calculer l'économie en MRU pour un mois.`,r`c) Les 10 lampes LED coûtent 1530 MRU. Au bout de combien de mois sont-elles remboursées ?`],
s:[r`a) Anciennes : $0{,}6\times5\times30=90$ kWh ; LED : $0{,}09\times150=13{,}5$ kWh.`,r`b) $(90-13{,}5)\times6=459$ MRU.`,r`c) $\dfrac{1530}{459}\approx3{,}3$ : au cours du 4e mois.`]}]});

K("4AS","pc","p4-10","Réflexion et réfraction","الانعكاس والانكسار",{
r:[r`Propagation rectiligne dans un milieu transparent et homogène.`,r`Réflexion : $r=i$.`,r`Réfraction : $n_1\sin i_1=n_2\sin i_2$.`,r`Angle limite : $\sin i_L=\dfrac{n_2}{n_1}$ avec $n_1>n_2$ ; au-delà, réflexion totale.`,r`Le prisme disperse la lumière blanche.`],
q:[[r`Dans une réflexion :`,"$r=i$","$r<i$","$r>i$",r`$r=90^\circ-i$`,r`Loi de la réflexion.`],
[r`Les angles se mesurent avec :`,"la normale","la surface","le miroir","l'horizontale",r`Convention.`],
[r`De l'air au verre, le rayon :`,"se rapproche de la normale","s'éloigne de la normale","n'est pas dévié","s'arrête",r`$n$ augmente.`],
[r`L'indice de l'air est environ :`,"$1$","$0$","$1{,}33$","$1{,}5$",r`Eau 1,33 ; verre 1,5.`],
[r`Le prisme produit :`,"une dispersion","un miroir","une ombre","un aimant",r`Les couleurs de l'arc-en-ciel.`]],
e:[{ref:5,min:8,e:[r`Un rayon passe de l'air dans un plastique avec $i_1=45^\circ$ et $i_2=28^\circ$ ($\sin28^\circ=0{,}469$).`,r`a) Calculer l'indice du plastique.`,r`b) Le rayon se rapproche-t-il de la normale ? Pourquoi ?`],
s:[r`a) $n=\dfrac{\sin45^\circ}{\sin28^\circ}=\dfrac{0{,}707}{0{,}469}\approx1{,}51$.`,r`b) Oui : $i_2<i_1$, le plastique est plus réfringent que l'air.`]},
{ref:7,min:10,e:[r`Un rayon passe de l'eau ($n=1{,}33$) vers l'air.`,r`a) Dans quel sens est-il dévié ?`,r`b) Calculer l'angle limite.`,r`c) Que se passe-t-il pour une incidence de $55^\circ$ ?`],
s:[r`a) Il s'éloigne de la normale.`,r`b) $\sin i_L=\dfrac1{1{,}33}\approx0{,}752$ donc $i_L\approx48{,}8^\circ$.`,r`c) $55^\circ>48{,}8^\circ$ : réflexion totale, le rayon reste dans l'eau.`]}]});

K("4AS","pc","p4-11","Les lentilles","العدسات",{
r:[r`Convergente : bords minces. Divergente : bords épais.`,r`Vergence : $C=\dfrac1f$ ($f$ en m, $C$ en dioptries δ).`,r`Conjugaison : $\dfrac1{\overline{OA'}}-\dfrac1{\overline{OA}}=\dfrac1f$. Grandissement : $\gamma=\dfrac{\overline{A'B'}}{\overline{AB}}=\dfrac{\overline{OA'}}{\overline{OA}}$.`,r`Loupe : objet entre $F$ et $O$ ; image virtuelle, droite, agrandie.`,r`Myopie : lentille divergente. Hypermétropie : convergente.`],
q:[[r`Une lentille convergente a des bords :`,"minces","épais","égaux au centre","carrés",r`Plus épaisse au centre.`],
[r`La vergence s'exprime en :`,"dioptrie","mètre","newton","watt",r`Symbole δ.`],
[r`$f=50$ mm : $C$ vaut :`,r`$20$ δ`,r`$0{,}05$ δ`,r`$5$ δ`,r`$2$ δ`,r`$\dfrac1{0{,}05}$.`],
[r`Un rayon passant par $O$ :`,"n'est pas dévié","est dévié","s'arrête","passe par $F'$",r`Centre optique.`],
[r`L'œil hypermétrope se corrige par :`,"une lentille convergente","une lentille divergente","un miroir","un prisme",r`Elle rapproche l'image vers la rétine.`]],
e:[{ref:4,min:12,e:[r`Un objet de 2 cm est placé à 30 cm d'une lentille convergente de distance focale 20 cm.`,r`a) Calculer la position de l'image.`,r`b) Calculer le grandissement et la taille de l'image.`,r`c) L'image est-elle réelle ou virtuelle ? droite ou renversée ?`],
s:[r`a) $\dfrac1{\overline{OA'}}=\dfrac1{20}-\dfrac1{30}=\dfrac1{60}$ donc $\overline{OA'}=60$ cm.`,r`b) $\gamma=\dfrac{60}{-30}=-2$ ; taille $2\times2=4$ cm.`,r`c) Réelle ($\overline{OA'}>0$) et renversée ($\gamma<0$).`]},
{ref:8,min:12,e:[r`Sidi place un objet à 40 cm d'une lentille convergente. L'image nette se forme sur un écran à 40 cm derrière la lentille.`,r`a) Calculer la distance focale.`,r`b) Comparer la taille de l'image à celle de l'objet.`,r`c) Il rapproche l'objet à 30 cm. Où faut-il placer l'écran ?`],
s:[r`a) $\dfrac1f=\dfrac1{40}+\dfrac1{40}=\dfrac1{20}$ donc $f=20$ cm.`,r`b) $\gamma=\dfrac{40}{-40}=-1$ : même taille, image renversée.`,r`c) $\dfrac1{\overline{OA'}}=\dfrac1{20}-\dfrac1{30}=\dfrac1{60}$ : à 60 cm derrière la lentille.`]}]});

CONTENU.forEach(c=>{if(!c.n)c.n="7D"});
