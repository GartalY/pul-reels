import json
S=[(0,1.75,"Bu gəmi sahilə çıxmayıb."),(1.75,4.5,"O, Xəzər dənizinin|dibində dayanıb!"),(4.5,7.26,"Əgər alimlərin proqnozu|doğru çıxarsa,"),(7.26,11.3,"iki min yüzüncü ildə Bakı sahili|təxminən belə görünə bilər."),
(11.3,13.7,"Bunun necə baş verdiyini|anlamaq üçün"),(13.7,15.5,"gəlin zamanı geri qaytaraq."),(15.5,17.95,"1882-ci ildə Xəzər"),(17.95,21.25,"ölçmələr tarixində ən yüksək|səviyyəsinə çatmışdı."),
(21.25,24.28,"Sonra su yavaş-yavaş|çəkilməyə başladı"),(24.28,29.2,"və 1977-ci ilə qədər dəniz|dörd metrə yaxın aşağı düşdü."),(29.2,31.7,"Çoxları Xəzərin|quruyacağını düşünürdü,"),(31.7,34.2,"amma gözlənilməz|bir şey baş verdi:"),
(34.2,39.25,"su geri qayıtdı və 18 ilə|təxminən iki metr yarım qalxdı."),(39.25,41.45,"İndi isə dəniz yenidən çəkilir"),(41.45,45.75,"və bu il Xəzər ölçmələr tarixində|ən aşağı səviyyəsinə düşdü."),(45.75,46.8,"Bəs niyə?"),
(46.8,49.86,"Xəzərə gələn suyun çoxunu|Volqa çayı gətirir."),(49.86,52.4,"Amma son illər|Volqanın suyu azalıb,"),(52.4,55.75,"isti hava isə dənizi|daha sürətlə buxarlandırır."),(55.75,59.15,"Alimlərin hesablamasına görə,|əsrin sonuna qədər su"),
(59.15,62.8,"daha 9 metrdən 18 metrə qədər|enə bilər."),(62.8,65.1,"Xəzər bir dəfə|geri qayıtmışdı."),(65.1,69.4,"Sizcə, bu dəfə də qayıdacaq?")]
M=dict(dib=1.9,eger=4.6,back=11.3,y1882=15.6,y1977=21.3,t1977=25.6,dusdu=28.6,cox=29.3,y1995=34.2,qalxdi=38.6,y2026=39.4,asagi=44.4,why=45.85,volqa=47.0,amma=50.0,evap=52.5,y2100=55.8,nine=59.6,enable=62.2,ask=63.0,sizce=65.2)
json.dump(dict(dur=69.4,marks=M,subs=[dict(t0=a,t1=b,text=t) for a,b,t in S]),open('timing.json','w'),ensure_ascii=False)
