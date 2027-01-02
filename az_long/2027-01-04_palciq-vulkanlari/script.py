# single source of the three scripts. *...* = sentence with his face ([ÜZ]). Run: python3 script.py
import re,json
TITLE="Vulkanlarımız niyə soyuqdur?"
LONG=[
("Soyuq vulkan","""*Vulkan deyəndə ağlınıza nə gəlir? Yəqin ki, od, tüstü, bir də qıpqırmızı lava.* Amma Qobustana gedənlər bilir ki, bizim vulkanların palçığı isti deyil, adi, sərin palçıqdır.

Balaca bir təpənin başında boz palçıq köpük kimi şişir və partlayır. Baxanda elə bilirsən ki, qaynayır. Əslində isə onu aşağıdan gələn qaz tərpədir.

Özü də belə vulkan bizdə bir-iki dənə deyil. Azərbaycanda üç yüzdən çox palçıq vulkanı var, bəzi alimlər dörd yüzdən çox deyir. Bütün dünyada isə cəmi min yüzə yaxın palçıq vulkanı tanınır. Hesablamalar fərqlidir, amma bu vulkanların təxminən üçdə biri bizim ölkədədir.

*Bəs niyə məhz bizdə? Və bu palçıq soyuqdursa, niyə bəzən oradan göyə yüz metrlərlə alov qalxır? Gəlin, lap dərindən başlayaq.*"""),
("Onu istilik yox, təzyiq qaldırır","""Adi vulkanın altında ərimiş daş olur. Onu yuxarı qaldıran da yerin dərinliyindəki istilikdir. Palçıq vulkanında isə ərimiş daş yoxdur, burada bütün işi təzyiq görür.

Yerin altında, bir neçə kilometr dərinlikdə gil, su və qaz bir yerdə sıxılıb qalıb. Qazın çoxu metandır, yəni mətbəxdə yandırdığımız qaz. Qaz həmişə yuxarı çıxmağa yol axtarır. Yerdə çat tapanda suyu da, palçığı da özü ilə qaldırır.

Üzə çıxan palçıq quruyur, üstünə təzəsi gəlir və illər keçdikcə təpə böyüyür. Ən böyüklərinin hündürlüyü dörd yüz metrə çatır. Bu, Bakıdakı Alov qüllələrindən iki dəfədən də çox hündürdür.

*Yaxşı, bəs bu qədər palçıq yerin altına haradan yığılıb?*"""),
("Ayağımızın altında nə var?","""Onu bura çaylar gətirib. Milyonlarla il əvvəl qədim Volqa, Kür və Samur çayları indiki Xəzərin yerinə qum və gil daşıyırdı. Hər il bir az çökürdü, üstünə təzə qat gəlirdi.

*İndi fikir verin: Xəzərin cənubunda bu qatların qalınlığı iyirmi kilometrdən çoxdur.* İki Everesti üst-üstə qoysanız belə, o dərinlikdən üzə çıxmaz. Alimlər deyir ki, bu, dünyanın ən qalın çöküntü qatlarından biridir.

Həm də bu qatlar çox tez yığılıb. Ona görə içindəki su və qaz vaxtında çıxa bilməyib, altda qalıb. Üstəlik, Ərəbistan tərəfdən gələn nəhəng yer plitəsi buranı şimala doğru itələyir.

Yəni bu qatları yuxarıdan öz ağırlığı basır, yandan da plitələr sıxır. *Palçıq da, qaz da çıxış yolu axtarır. Bəs o qaz havaya çıxanda nə olur?*"""),
("Od haradan gəlir?","""İki min iyirmi birinci ilin dörd iyulunda bakılılar axşam dənizin üstündə böyük bir od gördülər. Bəziləri elə bildi ki, neft platforması partlayıb. Amma platformalar yerində idi. Püskürən Xəzərdəki Daşlı ada idi, o da palçıq vulkanıdır.

Alovun hündürlüyü beş yüz metrə çatmışdı. Bu, Alov qüllələrindən iki dəfə yarım hündürdür. Özü də ada Bakıdan yetmiş kilometrdən çox aralıdadır, amma od şəhərdən görünürdü.

Bəs soyuq palçığın içindən od necə çıxır? Yanan palçıq deyil, onunla çıxan qazdır. Alimlərin bir izahı belədir: püskürmə vaxtı daşlar bir-birinə dəyir, qığılcım çıxır və qaz alışır.

*Ona görə də püskürən vulkana yaxın getmək olmaz. Yaxşı, bəs niyə biri sakitcə köpüklənir, o biri isə birdən partlayır?*"""),
("Dəvə batan yer","""Bunun cavabı Bakının lap yanında, Lökbatandadır. Lök dəvə deməkdir. Deyirlər ki, vaxtilə buradan karvan yolu keçirmiş, dəvələr də bataqlığa batırmış. Lökbatan adı da oradan qalıb.

Lökbatan dünyanın ən fəal palçıq vulkanlarından biridir. Son iki yüz ildə azı iyirmi dəfə püskürüb. Alimlər oraya cihaz qoyub baxdılar və gördülər ki, püskürmələrin arasında bu vulkan qazı demək olar ki, buraxmır.

Püskürəndən sonra palçıq geri tökülür, quruyur və ağzını tıxac kimi bağlayır. Altda isə qaz yığılmaqda davam edir. *Qazlı suyu silkələyib qapağını birdən açanda nə olur? Bax, Lökbatanda da təxminən elə olur.*

Qobustandakı balaca vulkanlar isə qazı az-az buraxır, ona görə də sakitdir. *Bəs vulkan quruda yox, dənizin dibində püskürəndə nə baş verir?*"""),
("Görünüb yoxa çıxan ada","""*Onda dənizin ortasında təzə ada yaranır.*

İki min iyirmi üçüncü ilin əvvəlində Xəzərdə, sahildən təxminən iyirmi beş kilometr aralıda, Kumani deyilən yerdə sualtı palçıq vulkanı püskürdü. Bir neçə günün içində orada eni dörd yüz metrə yaxın bir ada göründü. Bu, yan-yana düzülmüş dörd futbol meydançası deməkdir.

Amma bu ada daşdan deyildi, palçıqdan idi. Dalğalar onu yavaş-yavaş yudu. İki ildən az vaxt keçdi, peyk bir də şəkil çəkəndə adadan demək olar ki, heç nə qalmamışdı. NASA ona kabus ada adını verdi.

Həm də bu, birinci dəfə deyildi. Eyni yerdə hələ min səkkiz yüz altmış birinci ildə də ada yaranmışdı, o da bir ilə çatmamış yoxa çıxmışdı.

*Yaxşı, bu vulkanların bizə bir xeyri olub, ya yox?*"""),
("Neftin ünvanı","""Olub, özü də çox böyük. Bir vaxtlar mübahisə edirdilər: bəziləri deyirdi ki, palçıq vulkanı olan yerdə neft qalmaz, vulkan onu dağıdar.

Min doqquz yüz otuz üçüncü ildə Lökbatan vulkanının yanında qırx beş nömrəli quyunu qazdılar. Quyudan elə bir neft fontanı vurdu ki, gündə iyirmi min tona qədər neft verdi. Onda başa düşdülər ki, bu vulkanlar neftin və qazın yerini göstərən nişandır.

*Yəni bizim vulkanlar ona görə soyuqdur ki, onları od yox, təzyiq qaldırır. Ona görə çoxdur ki, altımızda iyirmi kilometrdən qalın gil, qum və qaz yatır.*

*Bir dostunuz Qobustandan qayıdıb deyibsə ki, orada palçıqdan başqa heç nə yoxdur, bu videonu ona göndərin. Siz palçıq vulkanını yaxından görmüsünüz? Hansını? Şərhlərdə yazın. Kanala da abunə olun.*"""),
]
ARIF=[
"""Vulkan deyəndə ağlımıza od, tüstü və qıpqırmızı lava gəlir. Amma Qobustana gedənlər bilir ki, oradakı vulkanların palçığı isti deyil, adi, sərin palçıqdır. Onu köpükləndirən istilik yox, aşağıdan gələn qazdır. Azərbaycanda üç yüzdən çox belə vulkan var. Bütün dünyada isə cəmi min yüzə yaxın palçıq vulkanı tanınır. Hesablamalar fərqlidir, amma bu vulkanların təxminən üçdə biri bizim ölkədədir. Bəs niyə məhz bizdə? Və bu palçıq soyuqdursa, niyə bəzən oradan göyə yüz metrlərlə alov qalxır?""",
"""Adi vulkanı yerin dərinliyindəki istilik işlədir. Palçıq vulkanında isə bütün işi təzyiq görür. Bir neçə kilometr dərinlikdə gil, su və qaz bir yerdə sıxılıb qalıb. Qazın çoxu metandır, yəni mətbəxdə yandırdığımız qaz. Qaz yerdə çat tapanda suyu da, palçığı da özü ilə yuxarı qaldırır. Palçıq quruyur, üstünə təzəsi gəlir və təpə böyüyür. Ən böyüklərinin hündürlüyü dörd yüz metrə çatır. Bəs bu qədər palçıq yerin altına haradan yığılıb?""",
"""Onu bura qədim çaylar gətirib. Milyonlarla il ərzində Volqa, Kür və Samur indiki Xəzərin yerinə qum və gil daşıyıb. Xəzərin cənubunda bu qatların qalınlığı iyirmi kilometrdən çoxdur. İki Everesti üst-üstə qoysanız belə, o dərinlikdən üzə çıxmaz. Bu, dünyanın ən qalın çöküntü qatlarından biridir. Qatlar çox tez yığıldığı üçün su və qaz altda qalıb. Üstəlik, Ərəbistan plitəsi buranı cənubdan itələyir və sıxır. Bəs o qaz havaya çıxanda nə olur?""",
"""İki min iyirmi birinci ilin dörd iyulunda bakılılar axşam dənizin üstündə böyük bir od gördülər. Bəziləri elə bildi ki, neft platforması partlayıb. Əslində isə püskürən Xəzərdəki palçıq vulkanı, Daşlı ada idi. Alovun hündürlüyü beş yüz metrə çatmışdı. Bu, Alov qüllələrindən iki dəfə yarım hündürdür. Yanan palçıq deyildi, onunla çıxan qaz idi. Alimlərin bir izahı belədir: püskürmə vaxtı daşlar bir-birinə dəyir, qığılcım çıxır və qaz alışır. Ona görə də püskürən vulkana yaxın getmək olmaz. Bəs niyə biri sakitcə köpüklənir, o biri isə birdən partlayır?""",
"""Bunun cavabı Bakının yanında, Lökbatandadır. Lök dəvə deməkdir. Deyirlər ki, vaxtilə karvanların dəvələri burada bataqlığa batırmış. Lökbatan vulkanı son iki yüz ildə azı iyirmi dəfə püskürüb. Hər püskürmədən sonra palçıq quruyur və onun ağzını tıxac kimi bağlayır. Altda isə qaz yığılmaqda davam edir. Bu, silkələnmiş qazlı suya oxşayır: qapaq açılan kimi hamısı birdən çıxır. Bəs vulkan dənizin dibində püskürəndə nə baş verir?""",
"""Onda dənizin ortasında təzə ada yaranır. İki min iyirmi üçüncü ilin əvvəlində sahildən təxminən iyirmi beş kilometr aralıda, Kumani deyilən yerdə belə bir ada göründü. Onun eni dörd yüz metrə yaxın idi. Amma ada palçıqdan idi və dalğalar onu yavaş-yavaş yudu. İki ildən az vaxtda ondan demək olar ki, heç nə qalmadı. NASA ona kabus ada adını verdi. Eyni yerdə min səkkiz yüz altmış birinci ildə də ada yaranmış və yoxa çıxmışdı. Bəs bu vulkanların bizə bir xeyri olub?""",
"""Olub, özü də çox böyük. Min doqquz yüz otuz üçüncü ildə Lökbatan vulkanının yanında qazılan quyu gündə iyirmi min tona qədər neft verdi. Onda başa düşdülər ki, bu vulkanlar neftin və qazın yerini göstərən nişandır. Yəni bizim vulkanlar soyuqdur, çünki onları təzyiq qaldırır. Çoxdur, çünki altımızda iyirmi kilometrdən qalın gil, qum və qaz yatır. Bu videonu Qobustana getmiş bir dostunuza göndərin. Siz palçıq vulkanını yaxından görmüsünüz? Şərhlərdə yazın və kanala abunə olun.""",
]
SHORT=("Yardımlıya göydən düşən dəmir","""*Yardımlıya bir dəfə göydən yüz əlli kiloqram dəmir düşüb.*

Min doqquz yüz əlli doqquzuncu ilin noyabrı idi. Səhər hava dumanlı idi, amma birdən göydə günəşdən də parlaq bir işıq göründü. Bir neçə saniyə hər tərəf işıqlandı, ardınca da göy guruldadı.

*Bəs bu nə idi?* Bu, kosmosdan gələn dəmir meteorit idi. O, havada parçalandı və Yardımlının Ərus kəndinin yaxınlığına düşdü. Oradan bir neçə parça tapdılar. Ən böyüyünün çəkisi yüz iyirmi yeddi kiloqram idi, yəni iki adamın çəkisi qədər.

Azərbaycana düşdüyü bilinən ilk dəmir meteorit budur. Onun balaca bir parçası indi Vyanadakı muzeydədir. Dünyanın meteorit siyahısında da adı belə yazılıb: Yardımlı.

*Siz yardımlısınız? Bəlkə nənəniz, babanız o səhəri xatırlayır? Soruşun və şərhdə yazın.*""")
if __name__=='__main__':
    n=lambda t:len(re.sub(r'\*','',t).split())
    print('long',[n(t) for _,t in LONG],sum(n(t) for _,t in LONG)); print('arif',[n(t) for t in ARIF],sum(map(n,ARIF)),sum(map(len,ARIF))); print('short',n(SHORT[1]))
    for name,t in LONG+[SHORT]: assert t.count('*')%2==0,name
    f=lambda t:re.sub(r'\*([^*]+)\*',r'[ÜZ] \1 [/ÜZ]',t)
    L=f"# {TITLE}\nUzun video, Gartal oxuyur. [ÜZ] ... [/ÜZ] = üzü görünür.\n\n"+"\n\n".join(f"## {i+1}. {a}\n\n{f(b)}" for i,(a,b) in enumerate(LONG))
    open('script_gartal.md','w').write(L+"\n")
    json.dump([{"id":i+1,"title":LONG[i][0],"text":t} for i,t in enumerate(ARIF)],open('script_arif.json','w'),ensure_ascii=False,indent=1)
    open('script_short.md','w').write(f"# {SHORT[0]}\n\n{f(SHORT[1])}\n")
