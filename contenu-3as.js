/* LEOUIN — 3AS. Exercices choisis dans les cahiers de Cheikhabdellahi Abedda.
   K(classe, matière, identifiant, titre français, titre arabe, {r: résumé, q: QCM, e: exercices})
   Dans q, la première réponse est toujours la bonne. ref = numéro de l'exercice dans le cahier. */
const K=(n,m,id,fr,ar,o)=>CONTENU.push({n,m,id,fr,ar,resume:[["À retenir",o.r]],qcm:o.q,exos:o.e});

/* ===================== MATHÉMATIQUES 3AS ===================== */
K("3AS","math","m3-1","Arithmétique","الحساب",{
r:[r`Division euclidienne : $a=b\times q+r$ avec $0\le r<b$. Si $r=0$, $a$ est un multiple de $b$.`,
 r`Divisible par 3 (ou 9) : la somme des chiffres est un multiple de 3 (ou 9). Par 4 : les deux derniers chiffres forment un multiple de 4.`,
 r`Un nombre premier a exactement deux diviseurs : 1 et lui-même.`,
 r`PGCD : facteurs premiers communs avec le plus petit exposant. PPCM : tous les facteurs avec le plus grand exposant.`,
 r`Base 2 : les rangs valent $1, 2, 4, 8, 16, 32\dots$`],
q:[[r`Le reste de la division de $347$ par $15$ est :`,"$2$","$3$","$15$","$23$",r`$347=15\times23+2$.`],
[r`Lequel de ces nombres est premier ?`,"$101$","$87$","$143$","$91$",r`$87=3\times29$, $143=11\times13$, $91=7\times13$.`],
[r`$7425$ est divisible par :`,"$9$","$2$","$4$","$10$",r`$7+4+2+5=18$, multiple de 9.`],
[r`PGCD$(84\,;60)$ est égal à :`,"$12$","$6$","$420$","$24$",r`$84=12\times7$ et $60=12\times5$.`],
[r`$(101)_2$ s'écrit en base 10 :`,"$5$","$3$","$101$","$6$",r`$4+0+1=5$.`]],
e:[{ref:5,min:12,e:[r`Une coopérative de femmes a préparé 180 sachets de dattes et 132 sachets d'arachides. Elle veut faire le plus grand nombre possible de paniers identiques, sans reste.`,r`Combien de paniers ? Que contient chacun ?`],
s:[r`Le nombre de paniers divise 180 et 132 ; le plus grand possible est leur PGCD.`,r`$180=2^2\times3^2\times5$ et $132=2^2\times3\times11$, donc PGCD $=2^2\times3=12$.`,r`On fait 12 paniers. Chacun contient $180\div12=15$ sachets de dattes et $132\div12=11$ sachets d'arachides.`]},
{ref:6,min:10,e:[r`Deux bus partent ensemble de la gare de Nouakchott à 7 h. Le bus A repart toutes les 24 minutes et le bus B toutes les 40 minutes.`,r`À quelle heure repartiront-ils ensemble pour la première fois ?`],
s:[r`On cherche le plus petit multiple commun de 24 et 40.`,r`$24=2^3\times3$ et $40=2^3\times5$, donc PPCM $=2^3\times3\times5=120$.`,r`120 min = 2 h : ils repartent ensemble à 9 h.`]}]});

K("3AS","math","m3-2","Nombres réels et opérations","الأعداد الحقيقية والعمليات",{
r:[r`$\mathbb N\subset\mathbb Z\subset\mathbb D\subset\mathbb Q\subset\mathbb R$.`,
 r`$a^n\times a^p=a^{n+p}$, $\dfrac{a^n}{a^p}=a^{n-p}$, $(a^n)^p=a^{np}$, $a^{-n}=\dfrac1{a^n}$.`,
 r`$|x|=a$ avec $a>0$ : $x=a$ ou $x=-a$. $|x|\le a$ : $x\in[-a\,;a]$.`,
 r`$\sqrt{a^2}=|a|$, $\sqrt{ab}=\sqrt a\sqrt b$, $\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$. Attention : $\sqrt{a+b}\neq\sqrt a+\sqrt b$.`,
 r`Multiplier une inégalité par un réel négatif change son sens.`],
q:[[r`$\sqrt{(-7)^2}$ est égal à :`,"$7$","$-7$","$49$",r`$\sqrt7$`,r`$\sqrt{a^2}=|a|$.`],
[r`$\sqrt{50}$ est égal à :`,r`$5\sqrt2$`,r`$2\sqrt5$`,"$25$",r`$10\sqrt5$`,r`$\sqrt{25\times2}=5\sqrt2$.`],
[r`$\sqrt{9+16}$ est égal à :`,"$5$","$7$","$25$",r`$\sqrt7$`,r`$\sqrt{25}=5$.`],
[r`$(2\sqrt3)^2$ est égal à :`,"$12$","$6$","$36$",r`$4\sqrt3$`,r`$4\times3=12$.`],
[r`L'expression conjuguée de $\sqrt7-\sqrt2$ est :`,r`$\sqrt7+\sqrt2$`,r`$\sqrt2-\sqrt7$`,r`$\sqrt5$`,r`$-\sqrt7-\sqrt2$`,r`Leur produit vaut $7-2=5$.`]],
e:[{ref:3,min:12,e:[r`Écrire sous la forme $a\sqrt b$ :`,r`$A=2\sqrt{75}-\sqrt{12}+\sqrt{27}$`,r`$B=\sqrt{72}+3\sqrt8-\sqrt{200}$`,r`$C=\sqrt{14}\times\sqrt{21}$`],
s:[r`$A=2\times5\sqrt3-2\sqrt3+3\sqrt3=11\sqrt3$.`,r`$B=6\sqrt2+3\times2\sqrt2-10\sqrt2=2\sqrt2$.`,r`$C=\sqrt{2\times7\times3\times7}=7\sqrt6$.`]},
{ref:8,min:15,e:[r`Résoudre :`,r`a) $|x+4|=6$`,r`b) $|3x-2|\le7$`,r`c) $|x|>5$`,r`d) $|2x+3|=-1$`],
s:[r`a) $x+4=6$ ou $x+4=-6$ : $S=\{-10\,;2\}$.`,r`b) $-7\le3x-2\le7$, donc $-5\le3x\le9$ : $S=\left[-\dfrac53\,;3\right]$.`,r`c) $x<-5$ ou $x>5$ : $S=]-\infty\,;-5[\,\cup\,]5\,;+\infty[$.`,r`d) Une valeur absolue n'est jamais négative : $S=\varnothing$.`]}]});

K("3AS","math","m3-3","Calcul littéral","الحساب الحرفي",{
r:[r`$k(a+b)=ka+kb$ et $(a+b)(c+d)=ac+ad+bc+bd$.`,r`$(a+b)^2=a^2+2ab+b^2$`,r`$(a-b)^2=a^2-2ab+b^2$`,r`$(a+b)(a-b)=a^2-b^2$`,r`Pour factoriser : chercher d'abord un facteur commun, puis une identité remarquable.`],
q:[[r`$(4x+3)^2$ est égal à :`,r`$16x^2+24x+9$`,r`$16x^2+9$`,r`$4x^2+12x+9$`,r`$16x^2+12x+9$`,r`$2\times4x\times3=24x$.`],
[r`$49x^2-16$ se factorise en :`,r`$(7x-4)(7x+4)$`,r`$(7x-4)^2$`,r`$(49x-4)(x+4)$`,r`$7(x-4)(x+4)$`,r`$a^2-b^2$ avec $a=7x$, $b=4$.`],
[r`$9x^2-6x+1$ est égal à :`,r`$(3x-1)^2$`,r`$(3x+1)^2$`,r`$(9x-1)^2$`,r`$(3x-1)(3x+1)$`,r`$2\times3x\times1=6x$.`],
[r`$205\times195$ est égal à :`,r`$39\,975$`,r`$40\,025$`,r`$40\,000$`,r`$39\,995$`,r`$(200+5)(200-5)=40000-25$.`],
[r`$8x^2+20x$ se factorise en :`,r`$4x(2x+5)$`,r`$4(2x+5)$`,r`$8x(x+20)$`,r`$28x^3$`,r`Facteur commun : $4x$.`]],
e:[{ref:5,min:15,e:[r`Un jardin carré de côté $x+6$ (en m) contient un bassin carré de côté $x$. Le reste est planté d'herbe.`,r`a) Exprimer l'aire de l'herbe comme une différence, puis développer.`,r`b) Factoriser cette aire.`,r`c) La calculer pour $x=5$.`],
s:[r`a) $(x+6)^2-x^2=x^2+12x+36-x^2=12x+36$.`,r`b) $12x+36=12(x+3)$.`,r`c) Pour $x=5$ : $12\times8=96$ m².`]},
{ref:6,min:20,e:[r`Soit $E=(3x-2)^2-(x+4)^2$.`,r`a) Développer et réduire $E$.`,r`b) Factoriser $E$.`,r`c) Calculer $E$ pour $x=3$.`,r`d) Résoudre $E=0$.`],
s:[r`a) $E=9x^2-12x+4-(x^2+8x+16)=8x^2-20x-12$.`,r`b) $E=(3x-2-x-4)(3x-2+x+4)=(2x-6)(4x+2)=4(x-3)(2x+1)$.`,r`c) $8\times9-20\times3-12=0$ ; la forme factorisée donne aussi $0$.`,r`d) $x-3=0$ ou $2x+1=0$ : $S=\left\{-\dfrac12\,;3\right\}$.`]}]});

K("3AS","math","m3-4","Équations, inéquations et systèmes","المعادلات والمتراجحات والجمل",{
r:[r`$ax+b=0$ avec $a\neq0$ : $x=-\dfrac ba$.`,r`Produit nul : $A\times B=0$ équivaut à $A=0$ ou $B=0$.`,r`Diviser une inégalité par un nombre négatif change son sens.`,r`Système : par substitution ou par addition, puis on vérifie le couple trouvé.`,r`Problème : choisir l'inconnue, écrire l'équation, résoudre, répondre par une phrase.`],
q:[[r`$2x+6=0$ a pour solution :`,"$-3$","$3$",r`$-\dfrac13$`,"$6$",r`$2x=-6$.`],
[r`$(x-2)(x+7)=0$ a pour ensemble de solutions :`,r`$\{2\,;-7\}$`,r`$\{-2\,;7\}$`,r`$\{2\,;7\}$`,r`$\{-14\}$`,r`$x=2$ ou $x=-7$.`],
[r`$-3x<12$ équivaut à :`,"$x>-4$","$x>4$","$x<-4$","$x<4$",r`On divise par $-3$ : le sens change.`],
[r`$x^2=4x$ a pour ensemble de solutions :`,r`$\{0\,;4\}$`,r`$\{4\}$`,r`$\{-4\,;4\}$`,r`$\{-2\,;2\}$`,r`$x(x-4)=0$.`],
[r`$\dfrac{x-1}{x-2}$ n'existe pas pour :`,"$x=2$","$x=0$","$x=1$","$x=-2$",r`Le dénominateur s'annule en 2.`]],
e:[{ref:8,min:15,e:[r`Un éleveur vend 4 chèvres et 1 dromadaire pour 46 000 MRU. Une autre fois, il vend 6 chèvres et 2 dromadaires pour 86 000 MRU, aux mêmes prix.`,r`Trouver le prix de chaque animal.`],
s:[r`Soit $x$ le prix d'une chèvre et $y$ celui d'un dromadaire : $4x+y=46000$ et $6x+2y=86000$.`,r`On double la première : $8x+2y=92000$. En soustrayant la seconde : $2x=6000$, donc $x=3000$.`,r`$y=46000-4\times3000=34000$.`,r`Une chèvre coûte 3 000 MRU et un dromadaire 34 000 MRU.`]},
{ref:10,min:12,e:[r`Un examen comporte les mathématiques (coefficient 4), le français (coefficient 3) et l'anglais (coefficient 2). Ali a 12 en mathématiques et 8 en français.`,r`Quelle note minimale lui faut-il en anglais pour avoir au moins 10 de moyenne ?`],
s:[r`Soit $x$ la note d'anglais : $\dfrac{4\times12+3\times8+2x}{9}\ge10$.`,r`$72+2x\ge90$, donc $2x\ge18$ et $x\ge9$.`,r`Il lui faut au moins 9 sur 20.`]}]});

K("3AS","math","m3-5","Angles et cercles","الزوايا والدوائر",{
r:[r`$180^\circ=\pi$ rad.`,r`Longueur d'un arc de $n$ degrés : $L=\dfrac{\pi Rn}{180}$.`,r`L'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc.`,r`Deux angles inscrits qui interceptent le même arc sont égaux.`,r`Si $[AB]$ est un diamètre et $M$ un point du cercle, alors $\widehat{AMB}=90^\circ$.`],
q:[[r`$150^\circ$ en radians :`,r`$\dfrac{5\pi}6$`,r`$\dfrac{2\pi}3$`,r`$\dfrac{3\pi}4$`,r`$\dfrac{6\pi}5$`,r`$150\times\dfrac{\pi}{180}=\dfrac{5\pi}6$.`],
[r`Un angle au centre de $100^\circ$ et un angle inscrit interceptent le même arc. L'angle inscrit mesure :`,r`$50^\circ$`,r`$100^\circ$`,r`$200^\circ$`,r`$80^\circ$`,r`Il vaut la moitié de l'angle au centre.`],
[r`$[AB]$ est un diamètre et $M$ est sur le cercle. $\widehat{AMB}$ mesure :`,r`$90^\circ$`,r`$45^\circ$`,r`$180^\circ$`,r`$60^\circ$`,r`Triangle inscrit dans un demi-cercle.`],
[r`Un angle inscrit de $30^\circ$ correspond à un angle au centre de :`,r`$60^\circ$`,r`$15^\circ$`,r`$30^\circ$`,r`$90^\circ$`,r`$2\times30^\circ$.`],
[r`$\dfrac{3\pi}5$ rad est égal à :`,r`$108^\circ$`,r`$72^\circ$`,r`$120^\circ$`,r`$54^\circ$`,r`$\dfrac{3\times180}5=108$.`]],
e:[{ref:2,min:6,e:[r`Un arc mesure $3\pi$ cm dans un cercle de rayon 12 cm. Quel est l'angle au centre qui l'intercepte ?`],
s:[r`$\dfrac{\pi\times12\times n}{180}=3\pi$ donc $n=\dfrac{3\times180}{12}=45$.`,r`L'angle au centre mesure $45^\circ$.`]},
{ref:4,min:12,e:[r`$[AB]$ est un diamètre d'un cercle de centre $O$ et $M$ un point du cercle tel que $\widehat{BAM}=28^\circ$.`,r`Faire une figure, puis calculer $\widehat{AMB}$, $\widehat{ABM}$, $\widehat{BOM}$ et $\widehat{AOM}$.`],
s:[r`$[AB]$ est un diamètre, donc $\widehat{AMB}=90^\circ$.`,r`$\widehat{ABM}=90^\circ-28^\circ=62^\circ$.`,r`$\widehat{BOM}$ est l'angle au centre associé à $\widehat{BAM}$ : $2\times28^\circ=56^\circ$.`,r`$\widehat{AOM}=180^\circ-56^\circ=124^\circ$.`]}]});

K("3AS","math","m3-6","Théorème de Pythagore","مبرهنة فيثاغورس",{
r:[r`Si $ABC$ est rectangle en $A$, alors $BC^2=AB^2+AC^2$.`,r`Réciproque : si $BC^2=AB^2+AC^2$, alors $ABC$ est rectangle en $A$.`,r`L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus grand côté.`,r`Diagonale d'un carré de côté $a$ : $a\sqrt2$. Hauteur d'un triangle équilatéral : $\dfrac{a\sqrt3}2$.`],
q:[[r`L'hypoténuse est le côté :`,"en face de l'angle droit","horizontal","le plus court","adjacent à l'angle droit",r`C'est le plus grand côté.`],
[r`Côtés de l'angle droit $6$ et $8$. L'hypoténuse mesure :`,"$10$","$14$","$100$","$7$",r`$\sqrt{36+64}=10$.`],
[r`$ABC$ est rectangle en $A$, $BC=5$ et $AB=4$. Alors $AC$ vaut :`,"$3$","$9$","$1$",r`$\sqrt{41}$`,r`$25-16=9$.`],
[r`Un triangle de côtés $4$, $5$, $6$ est :`,"non rectangle","rectangle","isocèle","équilatéral",r`$36\neq16+25$.`],
[r`La diagonale d'un carré de côté $3$ mesure :`,r`$3\sqrt2$`,"$6$","$9$",r`$3\sqrt3$`,r`$\sqrt{9+9}=3\sqrt2$.`]],
e:[{ref:5,min:15,e:[r`Une échelle de 6,5 m est posée contre un mur vertical. Son pied est à 2,5 m du mur.`,r`a) À quelle hauteur touche-t-elle le mur ?`,r`b) On écarte le pied de 1,4 m de plus : de combien le haut descend-il ?`],
s:[r`a) $h^2=6{,}5^2-2{,}5^2=42{,}25-6{,}25=36$ donc $h=6$ m.`,r`b) Le pied est à $3{,}9$ m : $h'^2=42{,}25-15{,}21=27{,}04$ donc $h'=5{,}2$ m.`,r`Le haut descend de $6-5{,}2=0{,}8$ m.`]},
{ref:8,min:8,e:[r`Sidi place une échelle de 3,50 m contre un mur. Elle touche le mur à 3 m de hauteur et son pied est à 1,70 m du mur.`,r`Le mur est-il perpendiculaire au sol ?`],
s:[r`$3{,}5^2=12{,}25$ et $3^2+1{,}7^2=9+2{,}89=11{,}89$.`,r`$12{,}25\neq11{,}89$ : le triangle n'est pas rectangle, donc le mur n'est pas perpendiculaire au sol.`]}]});

K("3AS","math","m3-7","Vecteurs, repères et droites","الأشعة والمعالم والمستقيمات",{
r:[r`Chasles : $\vec{AB}+\vec{BC}=\vec{AC}$.`,r`$\vec{AB}(x_B-x_A\,;y_B-y_A)$ ; milieu : $\left(\dfrac{x_A+x_B}2\,;\dfrac{y_A+y_B}2\right)$.`,r`Repère orthonormé : $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.`,r`$\vec u(x\,;y)$ et $\vec v(x'\,;y')$ : colinéaires si $xy'-x'y=0$, orthogonaux si $xx'+yy'=0$.`,r`$y=mx+p$ : $m$ coefficient directeur, $p$ ordonnée à l'origine. Parallèles : $m=m'$ ; perpendiculaires : $mm'=-1$.`],
q:[[r`$\vec{AB}+\vec{BC}$ est égal à :`,r`$\vec{AC}$`,r`$\vec{CA}$`,r`$\vec{BB}$`,r`$\vec 0$`,r`Relation de Chasles.`],
[r`$A(-1\,;3)$ et $B(5\,;1)$. Alors $\vec{AB}$ a pour coordonnées :`,r`$(6\,;-2)$`,r`$(4\,;4)$`,r`$(-6\,;2)$`,r`$(6\,;4)$`,r`$5+1=6$ et $1-3=-2$.`],
[r`Le milieu de $A(0\,;4)$ et $B(6\,;2)$ est :`,r`$(3\,;3)$`,r`$(6\,;6)$`,r`$(3\,;1)$`,r`$(6\,;-2)$`,r`Moyenne des coordonnées.`],
[r`La droite $y=-2x+5$ a pour coefficient directeur :`,"$-2$","$5$","$2$",r`$\dfrac52$`,r`C'est le coefficient de $x$.`],
[r`La droite perpendiculaire à $y=2x$ a pour coefficient directeur :`,r`$-\dfrac12$`,"$2$","$-2$",r`$\dfrac12$`,r`$2\times\left(-\dfrac12\right)=-1$.`]],
e:[{ref:2,min:10,e:[r`$A(-1\,;3)$, $B(5\,;1)$ et $C(4\,;-3)$. Calculer les coordonnées de $\vec{AB}$, du milieu $I$ de $[BC]$ et du point $D$ tel que $ABCD$ soit un parallélogramme.`],
s:[r`$\vec{AB}(6\,;-2)$.`,r`$I\left(\dfrac{5+4}2\,;\dfrac{1-3}2\right)=(4{,}5\,;-1)$.`,r`$\vec{AB}=\vec{DC}$ : $4-x_D=6$ et $-3-y_D=-2$, donc $D(-2\,;-1)$.`]},
{ref:6,min:20,e:[r`Dans un repère orthonormé : $A(-3\,;-1)$, $B(1\,;-3)$, $C(4\,;3)$.`,r`a) Calculer $AB$, $BC$ et $AC$. Quelle est la nature de $ABC$ ?`,r`b) Trouver $D$ pour que $ABCD$ soit un rectangle.`,r`c) Calculer le centre et le rayon du cercle circonscrit à $ABC$.`],
s:[r`a) $AB=\sqrt{16+4}=2\sqrt5$, $BC=\sqrt{9+36}=3\sqrt5$, $AC=\sqrt{49+16}=\sqrt{65}$. $AB^2+BC^2=20+45=65=AC^2$ : $ABC$ est rectangle en $B$.`,r`b) $\vec{AB}(4\,;-2)=\vec{DC}$ donc $D(0\,;5)$.`,r`c) L'hypoténuse $[AC]$ est un diamètre : centre $\left(\dfrac12\,;1\right)$, rayon $\dfrac{\sqrt{65}}2$.`]}]});

K("3AS","math","m3-8","Projection dans le plan","الإسقاط في المستوي",{
r:[r`Le projeté de $M$ sur $(D)$ parallèlement à $(\Delta)$ est le point de $(D)$ situé sur la parallèle à $(\Delta)$ passant par $M$.`,r`Projection orthogonale : $(\Delta)$ est perpendiculaire à $(D)$.`,r`Un point de $(D)$ est son propre projeté.`,r`La projection conserve le milieu : le milieu de $[AB]$ se projette sur le milieu de $[A'B']$.`],
q:[[r`Le projeté d'un point de $(D)$ sur $(D)$ est :`,"ce point lui-même","le milieu","l'origine","un autre point",r`Il est déjà sur $(D)$.`],
[r`La projection conserve :`,"le milieu","toutes les longueurs","les angles","les aires",r`Propriété fondamentale.`],
[r`Projeter orthogonalement, c'est projeter :`,"perpendiculairement à la droite","parallèlement à la droite",r`à $45^\circ$`,"au hasard",r`Définition.`],
[r`$ABCD$ est un rectangle. Le projeté orthogonal de $C$ sur $(AB)$ est :`,"$B$","$A$","$D$","le centre",r`$(CB)\perp(AB)$.`],
[r`$[AB]$ mesure 8 cm et fait un angle de $60^\circ$ avec $(D)$. Son projeté orthogonal mesure :`,"4 cm","8 cm",r`$4\sqrt3$ cm`,"16 cm",r`$8\cos60^\circ=4$.`]],
e:[{ref:3,min:10,e:[r`$ABC$ est un triangle, $M$ le milieu de $[AB]$. La parallèle à $(BC)$ passant par $M$ coupe $(AC)$ en $N$.`,r`En utilisant la projection sur $(AC)$ parallèlement à $(BC)$, démontrer que $N$ est le milieu de $[AC]$.`],
s:[r`Dans cette projection : $A$ a pour image $A$, $B$ a pour image $C$ et $M$ a pour image $N$.`,r`$M$ est le milieu de $[AB]$ et la projection conserve le milieu, donc $N$ est le milieu de $[AC]$.`]},
{ref:5,min:12,e:[r`Dans un triangle $ABC$ rectangle en $A$ avec $AB=6$ et $AC=8$, $K$ est le milieu de $[BC]$. $E$ et $F$ sont les projetés orthogonaux de $K$ sur $(AB)$ et $(AC)$.`,r`Calculer $AE$ et $AF$ ; quelle est la nature de $AEKF$ ? Calculer $EF$.`],
s:[r`$C$ se projette en $A$ sur $(AB)$ : $E$ est le milieu de $[AB]$, $AE=3$. De même $AF=4$.`,r`$AEKF$ a trois angles droits : c'est un rectangle.`,r`$EF=\sqrt{3^2+4^2}=5$.`]}]});

K("3AS","math","m3-9","Théorème de Thalès","مبرهنة طاليس",{
r:[r`$M\in[AB]$, $N\in[AC]$ et $(MN)\parallel(BC)$ : $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$.`,r`Réciproque : si $\dfrac{AM}{AB}=\dfrac{AN}{AC}$ et si les points sont dans le même ordre, alors $(MN)\parallel(BC)$.`,r`Droite des milieux : elle est parallèle au troisième côté et mesure sa moitié.`,r`Une réduction de rapport $k$ multiplie les aires par $k^2$.`],
q:[[r`$I$ et $J$ sont les milieux de $[AB]$ et $[AC]$, $IJ=3{,}7$ cm. $BC$ mesure :`,"7,4 cm","3,7 cm","1,85 cm","11,1 cm",r`$BC=2\,IJ$.`],
[r`$AM=5$, $AB=8$, $BC=12$ et $(MN)\parallel(BC)$. $MN$ vaut :`,"$7{,}5$","$8$","$19{,}2$","$9$",r`$\dfrac58\times12=7{,}5$.`],
[r`Pour la réciproque, il faut aussi vérifier :`,"l'ordre des points","un angle droit","l'aire","le périmètre",r`Mêmes positions sur les deux droites.`],
[r`Une réduction de rapport $\dfrac12$ multiplie l'aire par :`,r`$\dfrac14$`,r`$\dfrac12$`,"$2$",r`$\dfrac18$`,r`$k^2=\dfrac14$.`],
[r`$OA=4$, $OB=6$, $(AC)\parallel(BD)$ et $AC=5$. $BD$ vaut :`,"$7{,}5$","$7$","$3{,}3$","$10$",r`$5\times\dfrac64=7{,}5$.`]],
e:[{ref:5,min:12,e:[r`Pour mesurer la largeur $AB$ d'un bras du fleuve Sénégal, on place $C$, $D\in[CB]$ et $E\in[CA]$ avec $(AB)\parallel(DE)$. $CD=20$ m, $CB=110$ m, $DE=12$ m.`,r`Calculer $AB$.`],
s:[r`Thalès dans le triangle $CAB$ : $\dfrac{CD}{CB}=\dfrac{DE}{AB}$.`,r`$\dfrac{20}{110}=\dfrac{12}{AB}$ donc $AB=\dfrac{12\times110}{20}=66$ m.`]},
{ref:7,min:12,e:[r`$[AD]$ est un diamètre d'un puits et $C$ est au fond, à la verticale de $D$. Une personne se place en $E$ pour que ses yeux $Y$ soient alignés avec $A$ et $C$. $AD=1{,}5$ m, $EY=1{,}7$ m et $EA=0{,}6$ m.`,r`Calculer la profondeur $DC$ du puits.`],
s:[r`$(EY)$ et $(DC)$ sont verticales, donc parallèles ; $E$, $A$, $D$ sont alignés, ainsi que $Y$, $A$, $C$.`,r`Thalès : $\dfrac{DC}{EY}=\dfrac{AD}{AE}=\dfrac{1{,}5}{0{,}6}=2{,}5$.`,r`$DC=1{,}7\times2{,}5=4{,}25$ m.`]}]});

K("3AS","math","m3-10","Trigonométrie","حساب المثلثات",{
r:[r`$\cos=\dfrac{\text{adjacent}}{\text{hypoténuse}}$, $\sin=\dfrac{\text{opposé}}{\text{hypoténuse}}$, $\tan=\dfrac{\text{opposé}}{\text{adjacent}}$.`,r`$\cos^2x+\sin^2x=1$ et $\tan x=\dfrac{\sin x}{\cos x}$.`,r`$\sin30^\circ=\dfrac12$, $\cos30^\circ=\dfrac{\sqrt3}2$, $\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}2$, $\tan45^\circ=1$.`,r`Angles complémentaires : $\sin(90^\circ-x)=\cos x$.`],
q:[[r`Le cosinus est le quotient :`,"adjacent sur hypoténuse","opposé sur adjacent","opposé sur hypoténuse","hypoténuse sur adjacent",r`Définition.`],
[r`$\cos^2x+\sin^2x$ est égal à :`,"$1$","$2$",r`$\tan x$`,"$0$",r`Relation fondamentale.`],
[r`$\tan45^\circ$ est égal à :`,"$1$",r`$\dfrac{\sqrt2}2$`,r`$\dfrac{\sqrt3}2$`,r`$\sqrt3$`,r`Côtés opposé et adjacent égaux.`],
[r`$\sin20^\circ$ est égal à :`,r`$\cos70^\circ$`,r`$\cos20^\circ$`,r`$\sin70^\circ$`,r`$\tan70^\circ$`,r`$20^\circ+70^\circ=90^\circ$.`],
[r`$\cos\alpha=0{,}8$ avec $\alpha$ aigu. $\sin\alpha$ vaut :`,"$0{,}6$","$0{,}36$","$0{,}2$","$1{,}8$",r`$\sqrt{1-0{,}64}=0{,}6$.`]],
e:[{ref:5,min:10,e:[r`Du haut d'un phare de 45 m, un gardien voit une pirogue sous un angle de $25^\circ$ au-dessous de l'horizontale.`,r`À quelle distance du pied du phare est la pirogue ? (au mètre)`],
s:[r`L'angle entre l'horizontale et la ligne de visée est égal à l'angle au niveau de la pirogue : $25^\circ$.`,r`$\tan25^\circ=\dfrac{45}d$ donc $d=\dfrac{45}{\tan25^\circ}\approx96{,}5$, soit environ 97 m.`]},
{ref:8,min:12,e:[r`De sa fenêtre, à 7 m du sol, Aïcha voit le haut de l'immeuble d'en face sous un angle de $31^\circ$ avec l'horizontale. Les immeubles sont distants de 45 m.`,r`Calculer la hauteur de l'immeuble d'en face, au mètre près.`],
s:[r`Hauteur au-dessus de la fenêtre : $45\times\tan31^\circ\approx27{,}0$ m.`,r`Hauteur totale : $27+7\approx34$ m.`]}]});

K("3AS","math","m3-11","Transformations du plan","التحويلات النقطية",{
r:[r`Symétrie axiale, symétrie centrale et translation conservent les longueurs, les angles et les aires.`,r`Translation : $\vec{MM'}=\vec u$.`,r`Homothétie de centre $O$ et de rapport $k$ : $\vec{OM'}=k\,\vec{OM}$.`,r`L'homothétie multiplie les longueurs par $|k|$ et les aires par $k^2$ ; elle conserve les angles.`],
q:[[r`Un carré possède :`,"4 axes de symétrie","2 axes de symétrie","1 axe de symétrie","aucun axe",r`Les 2 diagonales et les 2 médianes.`],
[r`Une homothétie de rapport $-3$ multiplie les longueurs par :`,"$3$","$-3$","$9$",r`$\dfrac13$`,r`Par $|k|$.`],
[r`Un parallélogramme quelconque possède :`,"un centre de symétrie","un axe de symétrie","4 axes de symétrie","ni centre ni axe",r`Le point d'intersection des diagonales.`],
[r`La translation de vecteur $\vec{AB}$ transforme $A$ en :`,"$B$","$A$","le milieu de $[AB]$","un point hors de $(AB)$",r`$\vec{AA'}=\vec{AB}$.`],
[r`Une homothétie de rapport $2$ transforme une aire de $5$ cm² en :`,"20 cm²","10 cm²","25 cm²","5 cm²",r`$5\times2^2=20$.`]],
e:[{ref:3,min:8,e:[r`Une homothétie a pour rapport $-3$. Un segment mesure 2,5 cm, un angle $70^\circ$, un triangle a une aire de 4 cm². Donner les mesures de leurs images.`,r`Même question avec le rapport $\dfrac23$ et une aire de 18 cm².`],
s:[r`Rapport $-3$ : segment $7{,}5$ cm ; angle $70^\circ$ ; aire $4\times9=36$ cm².`,r`Rapport $\dfrac23$ : segment $2{,}5\times\dfrac23=\dfrac53$ cm ; angle $70^\circ$ ; aire $18\times\dfrac49=8$ cm².`]},
{ref:6,min:8,e:[r`$ABC$ est un triangle, $O$ un point extérieur. $A'$, $B'$, $C'$ sont les milieux de $[OA]$, $[OB]$, $[OC]$.`,r`Quelle homothétie transforme $ABC$ en $A'B'C'$ ? L'aire de $ABC$ est 30 cm² : calculer celle de $A'B'C'$.`],
s:[r`$\vec{OA'}=\dfrac12\vec{OA}$, et de même pour $B'$ et $C'$ : homothétie de centre $O$ et de rapport $\dfrac12$.`,r`Aire : $30\times\dfrac14=7{,}5$ cm².`]}]});

K("3AS","math","m3-12","Fonctions linéaires et affines","الدوال الخطية والتآلفية",{
r:[r`Fonction linéaire : $f(x)=ax$ ; sa droite passe par l'origine.`,r`Fonction affine : $f(x)=ax+b$, avec $b=f(0)$.`,r`$a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.`,r`$a>0$ : croissante ; $a<0$ : décroissante ; $a=0$ : constante.`],
q:[[r`$f(x)=2x-3$. $f(4)$ vaut :`,"$5$","$8$","$-5$","$11$",r`$8-3=5$.`],
[r`L'antécédent de $0$ par $f(x)=x-6$ est :`,"$6$","$-6$","$0$",r`$\dfrac16$`,r`$x-6=0$.`],
[r`$f(x)=-5x+1$ est :`,"décroissante","croissante","constante","linéaire",r`$a=-5<0$.`],
[r`$f$ affine, $f(0)=2$ et $f(1)=5$. $f(x)$ est égal à :`,"$3x+2$","$5x$","$2x+3$","$5x+2$",r`$b=2$ et $a=5-2=3$.`],
[r`La droite de $f(x)=4x-1$ coupe l'axe des ordonnées en :`,"$-1$","$4$","$1$",r`$\dfrac14$`,r`$f(0)=-1$.`]],
e:[{ref:6,min:10,e:[r`Une citerne contient 900 litres. On la vide avec une pompe de 45 litres par minute. $V(t)$ est le volume restant après $t$ minutes.`,r`Donner $V(t)$. Quand reste-t-il 360 litres ? Quand est-elle vide ?`],
s:[r`$V(t)=900-45t$.`,r`$900-45t=360$ donne $t=12$ min.`,r`$900-45t=0$ donne $t=20$ min.`]},
{ref:8,min:12,e:[r`Une bibliothèque propose deux tarifs annuels. Tarif A : 90 MRU par livre. Tarif B : 1 000 MRU d'abonnement, puis 50 MRU par livre.`,r`Exprimer $A(x)$ et $B(x)$ pour $x$ livres. À partir de combien de livres le tarif B est-il plus avantageux ?`],
s:[r`$A(x)=90x$ et $B(x)=50x+1000$.`,r`$B(x)<A(x)$ : $1000<40x$ donc $x>25$.`,r`Le tarif B est plus avantageux à partir de 26 livres.`]}]});

K("3AS","math","m3-13","Probabilités","الاحتمالات",{
r:[r`$P(A)=\dfrac{\text{cas favorables}}{\text{cas possibles}}$ quand les issues ont la même chance.`,r`$0\le P(A)\le1$ et $P(\bar A)=1-P(A)$.`,r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`,r`Arbre : on multiplie le long d'un chemin, on additionne les chemins.`],
q:[[r`On lance un dé équilibré. La probabilité d'obtenir un nombre premier est :`,r`$\dfrac12$`,r`$\dfrac13$`,r`$\dfrac23$`,r`$\dfrac16$`,r`2, 3 et 5.`],
[r`Une probabilité peut être égale à :`,"$0{,}6$","$1{,}3$","$-0{,}2$","$2$",r`Entre 0 et 1.`],
[r`$P(A)=0{,}7$. $P(\bar A)$ vaut :`,"$0{,}3$","$0{,}7$","$1{,}7$","$-0{,}7$",r`$1-0{,}7$.`],
[r`Un événement certain a pour probabilité :`,"$1$","$0$","$0{,}5$","$100$",r`Il se réalise toujours.`],
[r`$P$(verte) $=0{,}35$ et $P$(bleue) $=0{,}4$ ; les autres boules sont noires. $P$(noire) vaut :`,"$0{,}25$","$0{,}75$","$0{,}14$","$0{,}05$",r`$1-0{,}75$.`]],
e:[{ref:3,min:8,e:[r`On tire au hasard une lettre du mot MAURITANIE. Quelle est la probabilité d'obtenir :`,r`a) un A`,r`b) une voyelle`,r`c) une lettre qui n'est pas un I ?`],
s:[r`Il y a 10 lettres.`,r`a) Deux A : $\dfrac2{10}=\dfrac15$.`,r`b) A, U, I, A, I, E : $\dfrac6{10}=\dfrac35$.`,r`c) Deux I : $1-\dfrac2{10}=\dfrac45$.`]},
{ref:5,min:12,e:[r`Dans une classe de 36 élèves, 20 font du football, 14 de l'athlétisme et 8 les deux. Calculer la probabilité qu'un élève choisi au hasard :`,r`a) fasse seulement de l'athlétisme`,r`b) ne fasse aucun des deux sports.`],
s:[r`Football seulement : $20-8=12$ ; athlétisme seulement : $14-8=6$ ; les deux : 8. Aucun : $36-26=10$.`,r`a) $\dfrac6{36}=\dfrac16$.`,r`b) $\dfrac{10}{36}=\dfrac5{18}$.`]}]});

K("3AS","math","m3-14","Pyramide et cône de révolution","الهرم والمخروط الدوراني",{
r:[r`Volume : $V=\dfrac13\times\text{aire de la base}\times h$.`,r`Cône : $g^2=r^2+h^2$, aire latérale $\pi rg$, volume $\dfrac13\pi r^2h$.`,r`Angle du patron d'un cône : $\dfrac{360\times r}g$ degrés.`,r`Section parallèle à la base, rapport $k$ : aires $\times k^2$, volumes $\times k^3$.`],
q:[[r`Une pyramide de base 36 cm² et de hauteur 10 cm a pour volume :`,"120 cm³","360 cm³","180 cm³","46 cm³",r`$\dfrac13\times36\times10$.`],
[r`Cône : $r=3$, $h=4$. La génératrice vaut :`,"$5$","$7$","$12$","$25$",r`$\sqrt{9+16}$.`],
[r`L'aire latérale d'un cône est :`,r`$\pi rg$`,r`$2\pi rg$`,r`$\pi r^2$`,r`$\dfrac13\pi r^2h$`,r`Formule du cours.`],
[r`Réduction de rapport $\dfrac13$ : le volume est divisé par :`,"$27$","$3$","$9$","$6$",r`$3^3=27$.`],
[r`Une pyramide à base rectangulaire possède :`,"5 faces","4 faces","6 faces","8 faces",r`La base et 4 triangles.`]],
e:[{ref:3,min:12,e:[r`Un cône de révolution a pour rayon 9 cm et pour hauteur 12 cm.`,r`Calculer sa génératrice, son aire latérale, son volume et l'angle de son patron.`],
s:[r`$g=\sqrt{81+144}=15$ cm.`,r`Aire latérale : $\pi\times9\times15=135\pi\approx424$ cm².`,r`Volume : $\dfrac13\pi\times81\times12=324\pi\approx1018$ cm³.`,r`Angle : $\dfrac{360\times9}{15}=216^\circ$.`]},
{ref:7,min:12,e:[r`Un cornet de glace est un cône de 11 cm de haut et de 5 cm de diamètre, surmonté d'une demi-boule de même diamètre. Volume d'une boule : $\dfrac43\pi r^3$.`,r`Calculer le volume total de glace, cornet plein, arrondi au cm³.`],
s:[r`$r=2{,}5$ cm. Cône : $\dfrac13\pi\times6{,}25\times11\approx72{,}0$ cm³.`,r`Demi-boule : $\dfrac23\pi\times2{,}5^3\approx32{,}7$ cm³.`,r`Total : environ 105 cm³.`]}]});

/* ===================== PHYSIQUE-CHIMIE 3AS ===================== */
K("3AS","pc","p3-1","Réactions chimiques","التفاعلات الكيميائية",{
r:[r`Réactifs → produits. Les atomes et la masse se conservent (loi de Lavoisier).`,r`Combustion : combustible + dioxygène. Le CO₂ trouble l'eau de chaux ; l'eau bleuit le sulfate de cuivre anhydre.`,r`On équilibre avec des coefficients placés devant les formules : $2H_2+O_2\to2H_2O$.`,r`Combustion incomplète : il se forme du monoxyde de carbone $CO$, gaz toxique et sans odeur.`],
q:[[r`Dans une combustion, le comburant est :`,"le dioxygène","le diazote","le carbone","l'eau",r`Il entretient la combustion.`],
[r`La molécule $C_4H_{10}$ contient :`,"14 atomes","4 atomes","10 atomes","40 atomes",r`$4+10$.`],
[r`L'équation équilibrée est :`,r`$2H_2+O_2\to2H_2O$`,r`$H_2+O_2\to H_2O$`,r`$H_2+2O_2\to2H_2O$`,r`$2H_2+O_2\to H_2O$`,r`4 H et 2 O de chaque côté.`],
[r`Le dioxyde de carbone trouble :`,"l'eau de chaux","l'eau pure","l'huile","l'alcool",r`Test du CO₂.`],
[r`La molécule d'argon $Ar$ est :`,"monoatomique","diatomique","triatomique","composée",r`Un seul atome.`]],
e:[{ref:7,min:10,e:[r`On brûle 16 g de méthane $CH_4$ avec 64 g de dioxygène. Il ne reste aucun réactif. On recueille 44 g de dioxyde de carbone.`,r`a) Calculer la masse d'eau formée.`,r`b) Écrire l'équation-bilan équilibrée.`],
s:[r`a) La masse se conserve : $16+64=44+m$ donc $m=36$ g.`,r`b) $CH_4+2O_2\to CO_2+2H_2O$.`]},
{ref:9,min:10,e:[r`Une famille se chauffe la nuit avec un fourneau à charbon, portes et fenêtres fermées. Au matin, tous ont mal à la tête et des vertiges.`,r`a) Quel gaz dangereux a pu se former ? Donner son nom et sa formule.`,r`b) Pourquoi s'est-il formé ?`,r`c) Pourquoi ne l'a-t-on pas senti ? Que faut-il faire tout de suite ?`],
s:[r`a) Le monoxyde de carbone, $CO$.`,r`b) Le dioxygène a manqué : la combustion est devenue incomplète.`,r`c) Il est incolore et inodore. Il faut sortir tout le monde à l'air libre, ouvrir en grand et appeler les secours.`]}]});

K("3AS","pc","p3-2","Solutions aqueuses","المحاليل المائية",{
r:[r`Soluté + solvant → solution. Si le solvant est l'eau, la solution est aqueuse.`,r`Concentration massique : $C_m=\dfrac mV$, avec $m$ en g et $V$ en L.`,r`Dilution : la masse de soluté ne change pas, $C_0V_0=C_fV_f$.`,r`Dissolution : peser, verser dans la fiole jaugée, agiter, compléter jusqu'au trait.`],
q:[[r`Dans l'eau salée, le sel est :`,"le soluté","le solvant","la solution","le solvant et le soluté",r`Il est dissous dans l'eau.`],
[r`$0{,}5$ L à $8$ g/L contiennent :`,"4 g","16 g","8,5 g","0,06 g",r`$m=C_m\times V$.`],
[r`Un volume précis se prépare dans :`,"une fiole jaugée","un bécher","un entonnoir","un tube à essai",r`Elle porte un trait de jauge.`],
[r`Quand on dilue, la masse de soluté :`,"ne change pas","augmente","diminue","double",r`On ajoute seulement de l'eau.`],
[r`Dans $C_m=\dfrac mV$, $V$ est le volume :`,"de la solution","du soluté","du solvant","de l'eau ajoutée",r`Le volume total.`]],
e:[{ref:5,min:12,e:[r`Pour soigner une diarrhée, on dissout un sachet contenant 13,5 g de glucose et 2,6 g de sel pour obtenir 1 L de solution.`,r`a) Calculer la concentration massique du glucose et celle du sel.`,r`b) Un enfant boit 200 mL. Quelle masse de glucose reçoit-il ?`,r`c) Pourquoi ne faut-il pas utiliser un demi-litre d'eau seulement ?`],
s:[r`a) Glucose : $13{,}5$ g/L ; sel : $2{,}6$ g/L.`,r`b) $13{,}5\times0{,}2=2{,}7$ g.`,r`c) La solution serait deux fois trop concentrée, ce qui est dangereux pour le malade. On respecte toujours le volume indiqué sur le sachet.`]},
{ref:6,min:10,e:[r`On prélève 20 mL d'une solution à 30 g/L, on les verse dans une fiole jaugée et on complète avec de l'eau jusqu'à 100 mL.`,r`a) Calculer la concentration de la solution fille.`,r`b) Calculer la masse de soluté avant et après. Que constate-t-on ?`],
s:[r`a) $C_f=\dfrac{30\times20}{100}=6$ g/L.`,r`b) Avant : $30\times0{,}020=0{,}6$ g ; après : $6\times0{,}100=0{,}6$ g. La masse de soluté se conserve.`]}]});

K("3AS","pc","p3-3","Solutions acides, basiques et neutres","المحاليل الحمضية والقاعدية والمعتدلة",{
r:[r`$pH<7$ : acide. $pH=7$ : neutre. $pH>7$ : basique.`,r`Plus le pH est petit, plus la solution est acide.`,r`En diluant, le pH se rapproche de 7 sans le dépasser.`,r`Papier pH : valeur approchée ; pH-mètre : valeur précise.`,r`Sécurité : lunettes, gants, et toujours verser l'acide dans l'eau.`],
q:[[r`Une solution de $pH=9$ est :`,"basique","acide","neutre","très acide",r`$9>7$.`],
[r`La solution la plus acide a pour pH :`,"$1{,}5$","$4$","$6$","$9$",r`Le plus petit pH.`],
[r`On mesure le pH avec précision avec :`,"un pH-mètre","un papier pH","une balance","un thermomètre",r`Il affiche une valeur décimale.`],
[r`On dilue une solution basique : son pH`,"diminue","augmente","ne change pas","devient inférieur à 7",r`Il se rapproche de 7.`],
[r`L'eau pure a pour pH :`,"$7$","$0$","$14$","$1$",r`Elle est neutre.`]],
e:[{ref:5,min:8,e:[r`Le père de Sidi a des brûlures d'estomac. Le médecin lui déconseille les boissons acides. À la maison : cola (2,6), jus d'orange (3,8), eau minérale (7,2), lait (6,6).`,r`a) Quelle boisson conseiller ? Justifier.`,r`b) Sidi propose : « On ajoute de l'eau au jus d'orange, il deviendra basique. » A-t-il raison ?`],
s:[r`a) L'eau minérale : son pH (7,2) est supérieur à 7, elle n'est pas acide.`,r`b) Non. En diluant, le pH se rapproche de 7 mais le jus ne devient pas basique.`]},
{ref:7,min:10,e:[r`On prélève 10 mL d'un jus de citron de pH 2,4 et on ajoute 90 mL d'eau.`,r`a) Comment s'appelle cette opération ?`,r`b) Par combien la concentration du jus est-elle divisée ?`,r`c) Le pH peut-il devenir : 2 ; 3,4 ; 7,5 ?`],
s:[r`a) Une dilution.`,r`b) Volume final 100 mL : la concentration est divisée par 10.`,r`c) 2 : non, le pH d'un acide augmente quand on dilue. 3,4 : possible. 7,5 : non, une solution acide ne devient pas basique par dilution.`]}]});

K("3AS","pc","p3-4","États physiques de la matière","حالات المادة",{
r:[r`Solide : forme propre et volume propre.`,r`Liquide : volume propre, pas de forme propre ; surface libre horizontale au repos ; incompressible.`,r`Gaz : ni forme ni volume propres ; compressible et expansible.`,r`Molécules : serrées et ordonnées (solide), serrées et désordonnées (liquide), espacées et désordonnées (gaz).`],
q:[[r`Un corps qui a une forme propre est :`,"un solide","un gaz","un liquide","une vapeur",r`Sa forme ne dépend pas du récipient.`],
[r`La surface libre d'un liquide au repos est :`,"horizontale","verticale","inclinée","courbe",r`Même si le récipient est penché.`],
[r`On comprime facilement :`,"l'air","l'eau","le fer","l'huile",r`Les gaz sont compressibles.`],
[r`Le sable est :`,"un solide divisé","un liquide","un gaz","une solution",r`Chaque grain a une forme propre.`],
[r`Un gaz est :`,"expansible","incompressible","ordonné","de volume propre",r`Il occupe tout l'espace offert.`]],
e:[{ref:6,min:8,e:[r`Une seringue bouchée contient 40 mL d'air. On pousse le piston jusqu'à 25 mL, puis on le lâche : il revient à 40 mL.`,r`a) Quelle propriété de l'air montre-t-on en poussant ?`,r`b) Et quand le piston revient ?`,r`c) La masse d'air enfermée a-t-elle changé ? Pourquoi ?`],
s:[r`a) L'air est compressible.`,r`b) L'air est expansible.`,r`c) Non : la seringue est bouchée, aucun gaz n'entre ni ne sort.`]},
{ref:9,min:12,e:[r`Une bouteille de plongée de 12 L contient de l'air comprimé. Si on laisse sortir tout cet air à la surface, il occupe 2400 L.`,r`a) Combien de fois le volume est-il plus grand ?`,r`b) Un plongeur respire 20 L d'air par minute à la surface. Combien de temps dure cette réserve à la surface ?`,r`c) Pourrait-on enfermer 2400 L d'eau dans la même bouteille ?`],
s:[r`a) $2400\div12=200$ fois.`,r`b) $2400\div20=120$ min, soit 2 h.`,r`c) Non : un liquide est pratiquement incompressible.`]}]});

K("3AS","pc","p3-5","Changements d'état","تغيرات حالة المادة",{
r:[r`Fusion : solide → liquide. Solidification : liquide → solide.`,r`Vaporisation : liquide → gaz. Liquéfaction : gaz → liquide.`,r`Sublimation : solide → gaz. Condensation : gaz → solide.`,r`Eau pure : fusion à $0^\circ$C, ébullition à $100^\circ$C ; la température reste constante pendant le changement d'état.`,r`La masse se conserve, le volume change (l'eau qui gèle augmente de volume).`],
q:[[r`Passer de solide à liquide, c'est :`,"la fusion","la solidification","la sublimation","la liquéfaction",r`Exemple : la glace fond.`],
[r`Sous la pression normale, l'eau pure bout à :`,r`$100^\circ$C`,r`$0^\circ$C`,r`$50^\circ$C`,r`$120^\circ$C`,r`Température d'ébullition.`],
[r`$200$ g de glace fondent. On obtient :`,"200 g d'eau","180 g d'eau","220 g d'eau","218 g d'eau",r`La masse se conserve.`],
[r`La liquéfaction va :`,"de gaz à liquide","de liquide à gaz","de solide à gaz","de liquide à solide",r`Exemple : la buée.`],
[r`Quand l'eau gèle, son volume :`,"augmente","diminue","ne change pas","devient nul",r`Une bouteille pleine peut éclater.`]],
e:[{ref:6,min:8,e:[r`Mariam met une casserole d'eau sur le gaz. L'eau bout. Elle augmente la flamme « pour que l'eau soit plus chaude ».`,r`a) Quelle est la température de l'eau pure qui bout ?`,r`b) Augmenter la flamme change-t-il cette température ? Que se passe-t-il ?`,r`c) Donner un conseil pour économiser le gaz.`],
s:[r`a) $100^\circ$C.`,r`b) Non, la température reste à $100^\circ$C ; l'eau s'évapore seulement plus vite.`,r`c) Baisser la flamme dès l'ébullition et couvrir la casserole.`]},
{ref:8,min:12,e:[r`Un vendeur de poisson achète un bloc de glace de 25 kg. La glace occupe 1,09 L par kilogramme et l'eau liquide 1 L par kilogramme.`,r`a) Calculer le volume du bloc.`,r`b) Tout le bloc fond. Donner la masse et le volume de l'eau obtenue.`,r`c) Un bac de 26 L suffit-il pour la glace ? pour l'eau ?`,r`d) Pendant la fusion, quelle est la température du mélange ? Pourquoi est-ce utile au poisson ?`],
s:[r`a) $25\times1{,}09=27{,}25$ L.`,r`b) Masse 25 kg, volume 25 L.`,r`c) Non pour la glace ($27{,}25>26$), oui pour l'eau ($25<26$).`,r`d) $0^\circ$C, constante : le poisson reste au froid pendant toute la fusion.`]}]});

K("3AS","pc","p3-6","Masse et volume","الكتلة والحجم",{
r:[r`Masse : balance, en kg. Volume : éprouvette graduée, en m³ ou en L.`,r`1 cm³ = 1 mL ; 1 dm³ = 1 L ; 1 m³ = 1000 L.`,r`Solide plongé dans l'eau : $V=V_2-V_1$.`,r`Masse volumique : $\rho=\dfrac mV$. Densité : $d=\dfrac{\rho}{\rho_{eau}}$, sans unité.`,r`Le corps flotte si $d<1$ et coule si $d>1$.`],
q:[[r`$250$ mL est égal à :`,"0,25 L","2,5 L","25 L","0,025 L",r`On divise par 1000.`],
[r`La masse volumique est :`,r`$\dfrac mV$`,r`$\dfrac Vm$`,r`$m\times V$`,r`$m-V$`,r`Masse par unité de volume.`],
[r`Un corps de densité $0{,}6$ posé sur l'eau :`,"flotte","coule","se dissout","fond",r`$0{,}6<1$.`],
[r`La densité s'exprime en :`,"aucune unité","g/cm³","kg","cm³",r`C'est un rapport.`],
[r`L'eau monte de $50$ à $80$ mL. Le volume du caillou est :`,"30 cm³","80 cm³","130 cm³","50 cm³",r`$80-50=30$ mL.`]],
e:[{ref:5,min:10,e:[r`Un élève veut connaître la masse volumique du lait. Éprouvette vide : 150 g. Éprouvette avec 200 mL de lait : 356 g.`,r`a) Calculer la masse du lait.`,r`b) Calculer sa masse volumique en g/cm³, puis en kg/m³.`,r`c) Donner la densité du lait.`],
s:[r`a) $356-150=206$ g.`,r`b) $\rho=\dfrac{206}{200}=1{,}03$ g/cm³ $=1030$ kg/m³.`,r`c) $d=1{,}03$.`]},
{ref:8,min:18,e:[r`Un marchand vend une statuette « en or massif » de masse 965 g. On la plonge dans une éprouvette : l'eau monte de 200 mL à 270 mL. $\rho_{or}=19{,}3$ g/cm³, $\rho_{Cu}=8{,}9$ g/cm³.`,r`a) Est-elle en or massif ?`,r`b) Quel volume aurait 965 g d'or pur ?`,r`c) La statuette est un mélange d'or et de cuivre. $x$ étant le volume d'or en cm³, montrer que $19{,}3x+8{,}9(70-x)=965$ et calculer la masse d'or.`],
s:[r`a) $V=70$ cm³ et $\rho=\dfrac{965}{70}\approx13{,}8$ g/cm³ : ce n'est pas de l'or massif.`,r`b) $\dfrac{965}{19{,}3}=50$ cm³.`,r`c) Masse d'or $19{,}3x$ + masse de cuivre $8{,}9(70-x)$ = 965. Donc $10{,}4x=342$, $x\approx32{,}9$ cm³ et la masse d'or est $19{,}3\times32{,}9\approx635$ g.`]}]});

K("3AS","pc","p3-7","Poids et force de gravitation","الثقل وقوة الجاذبية",{
r:[r`Le poids est l'attraction de la Terre : point d'application $G$, vertical, vers le bas.`,r`$P=m\times g$, $m$ en kg, $P$ en newton. Sur la Terre $g\approx9{,}8$ N/kg.`,r`Le poids se mesure avec un dynamomètre, la masse avec une balance.`,r`La masse est la même partout ; le poids dépend du lieu.`],
q:[[r`Le poids se mesure avec :`,"un dynamomètre","une balance","un thermomètre","un pH-mètre",r`En newton.`],
[r`Le poids de $2$ kg ($g=10$ N/kg) est :`,"20 N","5 N","0,2 N","12 N",r`$2\times10$.`],
[r`Quand on s'éloigne de la Terre, $g$ :`,"diminue","augmente","ne change pas","double",r`L'attraction faiblit avec la distance.`],
[r`Sur la Lune, la masse d'un objet est :`,"la même","plus petite","nulle","plus grande",r`Seul le poids change.`],
[r`Le poids est dirigé vers :`,"le bas","le haut","la droite","la gauche",r`Vers le centre de la Terre.`]],
e:[{ref:5,min:10,e:[r`Un robot de masse 180 kg part de la Terre ($g=9{,}8$ N/kg) vers Mars ($g=3{,}7$ N/kg).`,r`a) Quelle est sa masse sur Mars ?`,r`b) Calculer son poids sur la Terre, puis sur Mars.`,r`c) Où est-il le plus facile à soulever ?`],
s:[r`a) 180 kg : la masse ne change pas.`,r`b) Terre : $180\times9{,}8=1764$ N. Mars : $180\times3{,}7=666$ N.`,r`c) Sur Mars, car son poids y est plus petit.`]},
{ref:9,min:8,e:[r`Un ascenseur supporte une charge maximale de 3000 N. $g=10$ N/kg.`,r`a) Quelle masse maximale peut-il transporter ?`,r`b) Cinq personnes de 65 kg veulent monter. Est-ce possible ?`],
s:[r`a) $m=\dfrac Pg=\dfrac{3000}{10}=300$ kg.`,r`b) $5\times65=325$ kg $>300$ kg : non.`]}]});

K("3AS","pc","p3-8","Dipôle ohmique","ثنائي القطب الأومي",{
r:[r`Loi d'Ohm : $U=R\times I$ (V, Ω, A).`,r`La caractéristique est une droite qui passe par l'origine.`,r`Ampèremètre en série ; voltmètre en dérivation.`,r`En série : $R=R_1+R_2$. En dérivation : $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}$.`],
q:[[r`L'unité de la résistance est :`,"l'ohm","le volt","l'ampère","le watt",r`Symbole Ω.`],
[r`La loi d'Ohm s'écrit :`,r`$U=R\times I$`,r`$U=\dfrac RI$`,r`$I=R\times U$`,r`$R=U\times I$`,r`Tension proportionnelle à l'intensité.`],
[r`$10\ \Omega$ et $10\ \Omega$ en série donnent :`,r`$20\ \Omega$`,r`$10\ \Omega$`,r`$5\ \Omega$`,r`$100\ \Omega$`,r`On additionne.`],
[r`Le voltmètre se branche :`,"en dérivation","en série","n'importe où","à la place du générateur",r`Aux bornes du dipôle.`],
[r`$U=6$ V et $I=0{,}2$ A donnent $R$ égal à :`,r`$30\ \Omega$`,r`$1{,}2\ \Omega$`,r`$3\ \Omega$`,r`$0{,}03\ \Omega$`,r`$\dfrac6{0{,}2}$.`]],
e:[{ref:7,min:10,e:[r`Une diode lumineuse doit être traversée par 0,02 A sous 2 V. On dispose d'une pile de 9 V. On met un résistor en série pour la protéger.`,r`a) Quelle est la tension aux bornes du résistor ?`,r`b) Calculer sa résistance.`],
s:[r`a) $9-2=7$ V.`,r`b) En série, l'intensité est la même : $R=\dfrac7{0{,}02}=350\ \Omega$.`]},
{ref:4,min:12,e:[r`Des élèves relèvent : 3 V → 0,05 A ; 6 V → 0,10 A ; 9 V → 0,15 A ; 12 V → 0,20 A.`,r`a) Montrer que le dipôle est ohmique et calculer $R$.`,r`b) Trouver $U$ pour $I=0{,}12$ A.`],
s:[r`a) $\dfrac UI=\dfrac3{0{,}05}=\dfrac6{0{,}10}=\dfrac9{0{,}15}=\dfrac{12}{0{,}20}=60$ : $U$ et $I$ sont proportionnelles, $R=60\ \Omega$.`,r`b) $U=60\times0{,}12=7{,}2$ V.`]}]});

K("3AS","pc","p3-9","Puissance et énergie électriques","الاستطاعة والطاقة الكهربائية",{
r:[r`Puissance : $P=U\times I$ (W, V, A).`,r`Énergie : $E=P\times t$, en joule avec W et s, en kWh avec kW et h.`,r`1 kWh = 1000 Wh = 3 600 000 J.`,r`Facture : énergie = nouvel index − ancien index ; prix = énergie × prix du kWh.`],
q:[[r`La puissance s'exprime en :`,"watt","joule","kWh","volt",r`Symbole W.`],
[r`Une lampe ($12$ V ; $2$ A) reçoit :`,"24 W","6 W","14 W","10 W",r`$12\times2$.`],
[r`$2$ kW pendant $3$ h consomment :`,"6 kWh","1,5 kWh","5 kWh","600 kWh",r`$2\times3$.`],
[r`$1$ Wh est égal à :`,"3600 J","60 J","1000 J","1 J",r`$1\times3600$ s.`],
[r`Au compteur, l'énergie est en :`,"kWh","watt","volt","ampère",r`Unité de la facture.`]],
e:[{ref:5,min:8,e:[r`Un compteur indique 12860 kWh le 1er juin et 12950 kWh le 1er juillet. Le kWh coûte 6 MRU.`,r`a) Calculer l'énergie consommée.`,r`b) Calculer le prix.`,r`c) Quelle est la consommation moyenne d'un jour ?`],
s:[r`a) $12950-12860=90$ kWh.`,r`b) $90\times6=540$ MRU.`,r`c) $90\div30=3$ kWh par jour.`]},
{ref:8,min:8,e:[r`Un ventilateur de 50 W et un téléviseur de 100 W sont branchés sous 220 V.`,r`a) Lequel consomme le plus en une heure ?`,r`b) Le ventilateur marche 8 h et le téléviseur 3 h par jour. Lequel consomme le plus dans la journée ?`],
s:[r`a) Le téléviseur : 100 Wh contre 50 Wh.`,r`b) Ventilateur : $50\times8=400$ Wh ; téléviseur : $100\times3=300$ Wh. Le ventilateur consomme le plus.`]}]});

K("3AS","pc","p3-10","Réflexion et réfraction de la lumière","انعكاس الضوء وانكساره",{
r:[r`Réflexion : $r=i$. Les angles se mesurent avec la normale.`,r`Réfraction : $n_1\sin i_1=n_2\sin i_2$.`,r`De l'air vers l'eau ou le verre : le rayon se rapproche de la normale. Dans l'autre sens, il s'en éloigne.`,r`Réflexion totale : seulement vers un milieu moins réfringent, si $i$ dépasse l'angle limite $\sin i_L=\dfrac{n_2}{n_1}$.`],
q:[[r`Si $i=35^\circ$ sur un miroir, alors $r$ vaut :`,r`$35^\circ$`,r`$55^\circ$`,r`$70^\circ$`,r`$90^\circ$`,r`$r=i$.`],
[r`La surface air-eau est :`,"un dioptre plan","un miroir","une normale","une lentille",r`Surface de séparation de deux milieux transparents.`],
[r`De l'air vers l'eau, le rayon :`,"se rapproche de la normale","s'éloigne de la normale","n'existe pas","fait demi-tour",r`L'eau est plus réfringente.`],
[r`La réflexion totale est possible :`,"de l'eau vers l'air","de l'air vers l'eau","jamais","de l'air vers le verre",r`Vers un milieu moins réfringent.`],
[r`Les angles se mesurent avec :`,"la normale","la surface","le miroir","le sol",r`Convention de l'optique.`]],
e:[{ref:2,min:6,e:[r`Un rayon laser fait un angle de $40^\circ$ avec la surface d'un miroir plan.`,r`a) Calculer $i$ et $r$.`,r`b) Calculer l'angle entre les deux rayons.`],
s:[r`a) $i=90^\circ-40^\circ=50^\circ$ et $r=50^\circ$.`,r`b) $i+r=100^\circ$.`]},
{ref:4,min:8,e:[r`Un rayon passe de l'air dans le verre ($n=1{,}5$) avec un angle d'incidence de $30^\circ$.`,r`Calculer l'angle de réfraction.`],
s:[r`$\sin30^\circ=1{,}5\times\sin i_2$ donc $\sin i_2=\dfrac{0{,}5}{1{,}5}\approx0{,}333$.`,r`$i_2\approx19{,}5^\circ$ : le rayon se rapproche de la normale.`]}]});

/* ===================== TECHNOLOGIE 3AS ===================== */
K("3AS","tec","t3-1","Besoin, objet technique et fonctions","الحاجة والشيء التقني والوظائف",{
r:["Un besoin est ce que l'on souhaite satisfaire : se déplacer, se protéger, communiquer.","Objet naturel : il existe dans la nature. Objet technique : il est fabriqué par l'être humain pour répondre à un besoin.","Fonction d'usage : à quoi sert l'objet ? Fonction d'estime : pourquoi plaît-il (forme, couleur, marque) ?","Fonction technique : comment une partie de l'objet réalise-t-elle l'usage ? Exemple : freiner, pour un vélo.","Contrainte : une condition à respecter (prix, sécurité, taille, environnement)."],
q:[["Lequel est un objet technique ?","un stylo","une pierre","un coquillage","une feuille d'arbre","Il est fabriqué par l'être humain."],
["« À quoi sert l'objet ? » désigne :","la fonction d'usage","la fonction d'estime","la contrainte","le coût","L'usage répond au besoin."],
["La couleur d'un téléphone relève de :","la fonction d'estime","la fonction d'usage","la fonction technique","la sécurité","Elle dépend du goût."],
["« Coûter moins de 500 MRU » est :","une contrainte","un besoin","une fonction technique","un matériau","C'est une limite à respecter."],
["Le besoin satisfait par une gourde est :","transporter et boire de l'eau","se déplacer","s'éclairer","communiquer","On part du besoin de l'utilisateur."]],
e:[{min:10,e:["Classer en objets naturels et objets techniques : une dune, une théière, un galet, une tente, une pirogue, une branche."],
s:["Objets naturels : la dune, le galet, la branche.","Objets techniques : la théière, la tente, la pirogue."]},
{min:12,e:["On étudie une bicyclette.","a) Quel besoin satisfait-elle ?","b) Donner sa fonction d'usage.","c) Citer trois fonctions techniques et l'élément qui réalise chacune.","d) Citer deux contraintes."],
s:["a) Le besoin de se déplacer.","b) Transporter une personne sans moteur.","c) Diriger : le guidon ; freiner : les freins ; transmettre le mouvement : la chaîne.","d) Exemples : la sécurité (freins, éclairage) et le prix."]}]});

K("3AS","tec","t3-2","Le cahier des charges","دفتر الشروط",{
r:["Le cahier des charges fonctionnel décrit le besoin, les fonctions et les contraintes de l'objet à réaliser, sans imposer la solution.","Énoncer le besoin : à qui rend-il service ? Sur quoi agit-il ? Dans quel but ?","Fonction principale (FP) : la raison d'être de l'objet. Fonctions contraintes (FC) : ce qu'il doit respecter.","Chaque fonction a des critères mesurables et des niveaux : par exemple masse, critère ; 2 kg au maximum, niveau.","Il sert d'accord entre celui qui demande et celui qui fabrique."],
q:[["Le cahier des charges décrit :","le besoin, les fonctions et les contraintes","seulement le prix","la publicité","la notice de montage","Il ne donne pas la solution."],
["« Masse maximale : 2 kg ». La valeur 2 kg est :","le niveau","le critère","le besoin","la fonction","Le critère est la masse."],
["La fonction principale exprime :","la raison d'être de l'objet","la couleur","le nom du fabricant","la date de livraison","C'est le service rendu."],
["« À qui l'objet rend-il service ? » On répond par :","l'utilisateur","le matériau","le prix","l'outil","Première question du besoin."],
["Un bon critère est :","mesurable","vague","secret","inutile","On doit pouvoir vérifier le résultat."]],
e:[{min:12,e:["On veut fabriquer une lampe solaire pour qu'un élève puisse étudier le soir.","a) À qui rend-elle service ? Sur quoi agit-elle ? Dans quel but ?","b) Écrire la fonction principale."],
s:["a) À l'élève ; sur l'éclairage de la table de travail ; pour étudier le soir.","b) FP : permettre à l'élève d'éclairer sa table de travail le soir."]},
{min:12,e:["Pour la même lampe, proposer un critère et un niveau pour chaque contrainte : autonomie, coût, encombrement."],
s:["Autonomie : durée d'éclairage ; au moins 4 h.","Coût : prix de revient ; au plus 600 MRU.","Encombrement : hauteur ; au plus 30 cm.","D'autres niveaux raisonnables sont acceptés s'ils sont mesurables."]}]});

/* ===================== INFORMATIQUE 3AS ===================== */
K("3AS","inf","i3-1","PowerPoint : créer une présentation","بوربوينت: إنشاء عرض تقديمي",{
r:["PowerPoint est un logiciel de présentation (PréAO). Un fichier contient des diapositives ; son extension est .pptx.","L'écran : le ruban en haut, les miniatures à gauche, la diapositive au centre, la zone de commentaires en bas.","Nouvelle diapositive : onglet Accueil, bouton Nouvelle diapositive, ou Ctrl + M.","La disposition organise les zones : titre, contenu, image.","Enregistrer : Ctrl + S. Annuler : Ctrl + Z."],
q:[["PowerPoint sert à :","créer des présentations","calculer des tableaux","dessiner des plans de maison","naviguer sur Internet","C'est un logiciel de présentation."],
["Une page d'une présentation s'appelle :","une diapositive","une feuille","un dossier","une cellule","En anglais : slide."],
["L'extension d'un fichier PowerPoint est :",".pptx",".docx",".xlsx",".mp3",".docx est pour Word, .xlsx pour Excel."],
["Le raccourci pour enregistrer est :","Ctrl + S","Ctrl + Z","Ctrl + C","Ctrl + P","S comme Save."],
["Les miniatures des diapositives se trouvent :","à gauche","en haut","en bas à droite","dans la corbeille","En mode Normal."]],
e:[{min:15,e:["Créer une présentation « Mon école » de 3 diapositives : titre ; les matières ; une photo légendée. Écrire les étapes."],
s:["1. Ouvrir PowerPoint et choisir Nouvelle présentation.","2. Diapositive 1 : cliquer sur la zone de titre et écrire « Mon école ».","3. Accueil, Nouvelle diapositive, disposition Titre et contenu : écrire la liste des matières.","4. Nouvelle diapositive, puis Insertion, Images ; ajouter une légende.","5. Ctrl + S, donner un nom, choisir le dossier, Enregistrer."]},
{min:8,e:["Associer chaque raccourci à son action : Ctrl + M ; Ctrl + Z ; Ctrl + C ; Ctrl + V.","Actions : coller ; annuler ; nouvelle diapositive ; copier."],
s:["Ctrl + M : nouvelle diapositive.","Ctrl + Z : annuler.","Ctrl + C : copier.","Ctrl + V : coller."]}]});

K("3AS","inf","i3-2","PowerPoint : mise en forme, animations et diaporama","بوربوينت: التنسيق والحركات وعرض الشرائح",{
r:["Thème : couleurs, polices et fond communs à toute la présentation (onglet Création).","Insérer une image, une forme, un tableau, un son : onglet Insertion.","Transition : effet de passage d'une diapositive à la suivante. Animation : effet sur un objet à l'intérieur d'une diapositive.","Lancer le diaporama : F5 depuis le début, Maj + F5 depuis la diapositive actuelle, Échap pour quitter.","Une bonne diapositive : peu de texte, une grande police, des couleurs contrastées."],
q:[["L'effet entre deux diapositives est :","une transition","une animation","un thème","une police","L'animation concerne un objet."],
["La touche qui lance le diaporama depuis le début est :","F5","F1","Échap","Entrée","Maj + F5 : depuis la diapositive actuelle."],
["Pour ajouter une image, on utilise l'onglet :","Insertion","Accueil","Révision","Affichage","Insertion, puis Images."],
["Pour quitter le diaporama, on appuie sur :","Échap","F5","Ctrl + M","Espace","Espace passe à la suite."],
["Une bonne diapositive contient :","peu de texte et de grands caractères","tout le cours recopié","dix couleurs différentes","un texte très petit","Le public doit lire de loin."]],
e:[{min:10,e:["Expliquer la différence entre transition et animation, avec un exemple pour chacune."],
s:["La transition agit sur le passage d'une diapositive à l'autre. Exemple : la diapositive 2 arrive en fondu.","L'animation agit sur un objet de la diapositive. Exemple : une image apparaît au clic."]},
{min:12,e:["Un élève a écrit 20 lignes en petits caractères jaunes sur fond blanc, avec cinq animations.","Donner quatre corrections."],
s:["1. Garder 4 à 6 lignes courtes et répartir le reste sur d'autres diapositives.","2. Agrandir la police (au moins 24 points).","3. Choisir des couleurs contrastées, par exemple un texte foncé sur fond clair.","4. Garder une seule animation simple, ou aucune."]}]});
