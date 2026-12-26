// Multiple choice questions, one per line, grouped by category (# id).
// difficulty | question TR | question DE | right | wrong | wrong | wrong | fact TR | fact DE
// An option that differs per language is written tr~de. Facts are optional.
window.BANK_CHOICE = String.raw`
# geo
1|Avustralya'nın başkenti neresidir?|Wie heißt die Hauptstadt von Australien?|Canberra|Sidney~Sydney|Melbourne|Perth|Sidney ile Melbourne başkentlik için çekişince ikisinin arasına yeni bir şehir kuruldu.|Weil Sydney und Melbourne sich nicht einigen konnten, baute man dazwischen eine neue Stadt.
1|Kanada'nın başkenti hangisidir?|Was ist die Hauptstadt von Kanada?|Ottawa|Toronto|Vancouver|Montreal
1|Yüzölçümü en büyük ülke hangisidir?|Welches Land hat die größte Fläche?|Rusya~Russland|Kanada|Çin~China|ABD~USA|Rusya on bir saat dilimine yayılır.|Russland erstreckt sich über elf Zeitzonen.
1|Hangi şehir iki kıtaya birden yayılır?|Welche Stadt liegt auf zwei Kontinenten?|İstanbul~Istanbul|Kahire~Kairo|Atina~Athen|Moskova~Moskau
1|Gize piramitleri hangi ülkededir?|In welchem Land stehen die Pyramiden von Gizeh?|Mısır~Ägypten|Meksika~Mexiko|Sudan|Ürdün~Jordanien
1|Deniz seviyesine göre dünyanın en yüksek dağı hangisidir?|Welcher Berg ist, vom Meeresspiegel gemessen, der höchste der Welt?|Everest~Mount Everest|K2|Kilimanjaro~Kilimandscharo|Mont Blanc|Okyanus tabanından ölçülürse Hawaii'deki Mauna Kea daha uzundur.|Vom Meeresboden aus gemessen ist der Mauna Kea auf Hawaii höher.
2|Nil Nehri hangi denize dökülür?|In welches Meer mündet der Nil?|Akdeniz~Mittelmeer|Kızıldeniz~Rotes Meer|Karadeniz~Schwarzes Meer|Umman Denizi~Arabisches Meer
1|Dünyanın en küçük ülkesi hangisidir?|Welches ist der kleinste Staat der Welt?|Vatikan~Vatikanstadt|Monako~Monaco|San Marino|Lihtenştayn~Liechtenstein|Vatikan yaklaşık 0,5 kilometrekaredir.|Die Vatikanstadt ist nur rund einen halben Quadratkilometer groß.
2|Machu Picchu hangi ülkededir?|In welchem Land liegt Machu Picchu?|Peru|Şili~Chile|Bolivya~Bolivien|Ekvador~Ecuador
2|Tuna Nehri kaç başkentin içinden geçer?|Durch wie viele Hauptstädte fließt die Donau?|4|2|3|6|Viyana, Bratislava, Budapeşte ve Belgrad.|Wien, Bratislava, Budapest und Belgrad.
3|Denizaşırı topraklarıyla en çok saat dilimine sahip ülke hangisidir?|Welches Land hat samt Überseegebieten die meisten Zeitzonen?|Fransa~Frankreich|Rusya~Russland|ABD~USA|Birleşik Krallık~Vereinigtes Königreich|Fransa denizaşırı bölgeleriyle on iki saat dilimi kullanır.|Mit seinen Überseegebieten kommt Frankreich auf zwölf Zeitzonen.
2|Dünyanın en derin gölü hangisidir?|Welcher See ist der tiefste der Welt?|Baykal Gölü~Baikalsee|Tanganika Gölü~Tanganjikasee|Hazar Denizi~Kaspisches Meer|Superior Gölü~Oberer See|Yaklaşık 1.640 metre derindir ve donmamış tatlı suyun beşte birini tutar.|Er ist rund 1.640 Meter tief und fasst etwa ein Fünftel des flüssigen Süßwassers der Erde.
2|Kilimanjaro hangi ülkededir?|In welchem Land liegt der Kilimandscharo?|Tanzanya~Tansania|Kenya~Kenia|Uganda|Etiyopya~Äthiopien
2|Ren Nehri hangi denize dökülür?|In welches Meer mündet der Rhein?|Kuzey Denizi~Nordsee|Baltık Denizi~Ostsee|Akdeniz~Mittelmeer|Adriyatik~Adria
3|Vaduz hangi ülkenin başkentidir?|Welches Land hat die Hauptstadt Vaduz?|Lihtenştayn~Liechtenstein|Andorra|Malta|Lüksemburg~Luxemburg
2|Fas'ın başkenti neresidir?|Was ist die Hauptstadt von Marokko?|Rabat|Kazablanka~Casablanca|Marakeş~Marrakesch|Fes
3|Hangi ülkenin denize kıyısı yoktur?|Welches dieser Länder hat keine Küste?|Paraguay|Uruguay|Ekvador~Ecuador|Surinam~Suriname
3|Hangi ülke tamamen Güney Afrika ile çevrilidir?|Welches Land ist vollständig von Südafrika umgeben?|Lesotho|Botsvana~Botswana|Namibya~Namibia|Malavi~Malawi
2|Yeni Zelanda'nın başkenti hangisidir?|Was ist die Hauptstadt von Neuseeland?|Wellington|Auckland|Christchurch|Hobart
3|Dünyanın en kalabalık adası hangisidir?|Welche Insel hat weltweit die meisten Einwohner?|Cava~Java|Honşu~Honshu|Büyük Britanya~Großbritannien|Madagaskar
2|Bering Boğazı Asya'yı hangi kıtadan ayırır?|Von welchem Kontinent trennt die Beringstraße Asien?|Kuzey Amerika~Nordamerika|Avrupa~Europa|Afrika|Avustralya~Australien
3|Atacama Çölü'nün büyük bölümü hangi ülkededir?|In welchem Land liegt der größte Teil der Atacama-Wüste?|Şili~Chile|Arjantin~Argentinien|Namibya~Namibia|Moğolistan~Mongolei
1|Eyfel Kulesi hangi şehirdedir?|In welcher Stadt steht der Eiffelturm?|Paris|Lyon|Brüksel~Brüssel|Marsilya~Marseille|Yazın ısınan demir genleşir ve kule birkaç santim uzar.|Im Sommer dehnt sich das Eisen aus und der Turm wächst um einige Zentimeter.
2|Hangi ülkenin hem Atlas Okyanusu'na hem Akdeniz'e kıyısı vardır?|Welches Land grenzt an den Atlantik und an das Mittelmeer?|İspanya~Spanien|Portekiz~Portugal|İtalya~Italien|Hırvatistan~Kroatien

# his
1|Amerika kıtasına 1492'de ulaşan denizci kimdir?|Welcher Seefahrer erreichte 1492 Amerika?|Kristof Kolomb~Christoph Kolumbus|Vasco da Gama|Ferdinand Macellan~Ferdinand Magellan|James Cook
1|İkinci Dünya Savaşı Avrupa'da hangi yıl bitti?|In welchem Jahr endete der Zweite Weltkrieg in Europa?|1945|1939|1943|1948
1|Berlin Duvarı hangi yıl yıkıldı?|In welchem Jahr fiel die Berliner Mauer?|1989|1985|1991|1979
1|Ay'da yürüyen ilk insan kimdir?|Wer betrat als erster Mensch den Mond?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin~Juri Gagarin|John Glenn|İkinci kişi Buzz Aldrin'di, Michael Collins yörüngede kaldı.|Buzz Aldrin war der Zweite, Michael Collins blieb in der Umlaufbahn.
1|İstanbul'u 1453'te fetheden padişah kimdir?|Welcher Sultan eroberte 1453 Konstantinopel?|II. Mehmed~Mehmed II.|I. Süleyman~Süleyman I.|I. Selim~Selim I.|Osman Bey~Osman I.|Sultan o sırada henüz 21 yaşındaydı.|Der Sultan war damals erst 21 Jahre alt.
2|Fransız Devrimi hangi yıl başladı?|In welchem Jahr begann die Französische Revolution?|1789|1815|1848|1701
2|Titanik hangi yıl battı?|In welchem Jahr sank die Titanic?|1912|1905|1918|1923
2|Matbaada hareketli harfleri Avrupa'da yaygınlaştıran kimdir?|Wer führte in Europa den Buchdruck mit beweglichen Lettern ein?|Johannes Gutenberg|Martin Luther|Leonardo da Vinci|Galileo Galilei
2|Magna Carta hangi ülkede kabul edildi?|In welchem Land entstand die Magna Carta?|İngiltere~England|Fransa~Frankreich|İtalya~Italien|İspanya~Spanien
3|Magna Carta hangi yıl imzalandı?|Aus welchem Jahr stammt die Magna Carta?|1215|1066|1348|1492
2|Kleopatra hangi hanedandandı?|Welcher Dynastie gehörte Kleopatra an?|Ptolemaios~Ptolemäer|Selevkos~Seleukiden|Abbasi~Abbasiden|Habsburg~Habsburger|Hanedan Makedon kökenliydi. Kleopatra zaman olarak Ay'a inişe piramitlerin yapımından daha yakındır.|Die Dynastie stammte aus Makedonien. Kleopatra lebte zeitlich näher an der Mondlandung als am Bau der Pyramiden.
2|Roma'nın ilk imparatoru kimdir?|Wer war der erste römische Kaiser?|Augustus|Julius Caesar|Nero|Trajan|Julius Caesar diktatördü ama hiç imparator olmadı.|Julius Caesar war Diktator, aber nie Kaiser.
3|Otuz Yıl Savaşları'nı bitiren antlaşma hangisidir?|Welcher Frieden beendete den Dreißigjährigen Krieg?|Vestfalya Barışı~Westfälischer Friede|Versay Antlaşması~Vertrag von Versailles|Augsburg Barışı~Augsburger Religionsfriede|Viyana Kongresi~Wiener Kongress
2|Yazıyı ilk kullanan uygarlıklardan biri olan Sümerler nerede yaşadı?|Wo lebten die Sumerer, die eine der ersten Schriften nutzten?|Mezopotamya~Mesopotamien|Nil Vadisi~Niltal|Anadolu~Anatolien|İndus Vadisi~Industal
3|Hititlerin başkenti hangisiydi?|Wie hieß die Hauptstadt der Hethiter?|Hattuşa~Hattuscha|Truva~Troja|Efes~Ephesos|Babil~Babylon|Kalıntıları bugün Çorum'un Boğazkale ilçesindedir.|Die Ruinen liegen heute bei Boğazkale in der Provinz Çorum.
2|Napolyon'un son yenilgisi hangi savaştı?|In welcher Schlacht wurde Napoleon endgültig besiegt?|Waterloo|Austerlitz|Leipzig|Trafalgar
2|Uzaya giden ilk insan kimdir?|Wer war der erste Mensch im Weltall?|Yuri Gagarin~Juri Gagarin|Neil Armstrong|Valentina Tereşkova~Walentina Tereschkowa|Alan Shepard|1961'deki uçuşu 108 dakika sürdü.|Sein Flug im Jahr 1961 dauerte 108 Minuten.
3|Kadınlara ulusal seçimlerde oy hakkını 1893'te ilk hangi ülke tanıdı?|Welches Land führte 1893 als erstes das nationale Frauenwahlrecht ein?|Yeni Zelanda~Neuseeland|Finlandiya~Finnland|İsviçre~Schweiz|ABD~USA|İsviçre'de kadınlar federal düzeyde ancak 1971'de oy hakkı aldı.|In der Schweiz kam das Frauenwahlrecht auf Bundesebene erst 1971.
2|Nelson Mandela hangi ülkenin devlet başkanıydı?|Von welchem Land war Nelson Mandela Präsident?|Güney Afrika~Südafrika|Kenya~Kenia|Nijerya~Nigeria|Gana~Ghana
3|Piri Reis'in ünlü dünya haritası hangi yıla aittir?|Aus welchem Jahr stammt die berühmte Weltkarte des Piri Reis?|1513|1453|1602|1683
1|Piramitleri yaptıran Mısır hükümdarlarına ne denir?|Wie nennt man die Herrscher des alten Ägypten?|Firavun~Pharao|Çar~Zar|Şah~Schah|Kayzer~Kaiser
2|Truva Savaşı efsanesinde şehre ne sokuldu?|Was wurde der Sage nach in die Stadt Troja gebracht?|Tahta at~Ein hölzernes Pferd|Altın aslan~Ein goldener Löwe|Taş boğa~Ein steinerner Stier|Bronz gemi~Ein bronzenes Schiff

# sci
1|Suyun kimyasal formülü nedir?|Wie lautet die chemische Formel von Wasser?|H₂O|CO₂|O₂|NaCl
1|Güneş'e en yakın gezegen hangisidir?|Welcher Planet ist der Sonne am nächsten?|Merkür~Merkur|Venüs~Venus|Mars|Dünya~Erde
1|Güneş sisteminin en büyük gezegeni hangisidir?|Welcher ist der größte Planet im Sonnensystem?|Jüpiter~Jupiter|Satürn~Saturn|Neptün~Neptun|Uranüs~Uranus
2|Güneş sisteminin en sıcak gezegeni hangisidir?|Welcher Planet im Sonnensystem ist der heißeste?|Venüs~Venus|Merkür~Merkur|Mars|Jüpiter~Jupiter|Kalın karbondioksit atmosferi ısıyı hapseder, yüzey yaklaşık 465 derecedir.|Die dichte CO₂-Atmosphäre hält die Hitze fest, die Oberfläche ist rund 465 Grad heiß.
2|Altının kimyasal sembolü nedir?|Welches chemische Symbol hat Gold?|Au|Ag|Go|Fe|Latince aurum sözcüğünden gelir.|Es kommt vom lateinischen Wort aurum.
1|İnsan vücudunun en büyük organı hangisidir?|Welches ist das größte Organ des Menschen?|Deri~Haut|Karaciğer~Leber|Akciğer~Lunge|Beyin~Gehirn
2|Yetişkin bir insanın kaç kemiği vardır?|Wie viele Knochen hat ein erwachsener Mensch?|206|186|230|312|Bebeklerde yaklaşık 300 parça vardır, büyürken bir kısmı kaynaşır.|Babys haben rund 300 Knochenteile, viele wachsen später zusammen.
2|Havanın en büyük bölümünü hangi gaz oluşturur?|Welches Gas macht den größten Teil der Luft aus?|Azot~Stickstoff|Oksijen~Sauerstoff|Karbondioksit~Kohlendioxid|Argon
2|Elektrik direncinin birimi nedir?|In welcher Einheit misst man den elektrischen Widerstand?|Ohm|Volt|Amper~Ampere|Watt
2|DNA'da bulunmayan baz hangisidir?|Welche Base kommt in der DNA nicht vor?|Urasil~Uracil|Adenin|Guanin|Sitozin~Cytosin|Urasil RNA'da timinin yerini alır.|Uracil ersetzt in der RNA das Thymin.
1|Bitkiler fotosentez sırasında hangi gazı alır?|Welches Gas nehmen Pflanzen bei der Fotosynthese auf?|Karbondioksit~Kohlendioxid|Oksijen~Sauerstoff|Azot~Stickstoff|Helyum~Helium
3|Mutlak sıfır yaklaşık kaç santigrat derecedir?|Bei welcher Temperatur liegt der absolute Nullpunkt?|-273 °C|-180 °C|-100 °C|-459 °C
2|Penisilini 1928'de kim keşfetti?|Wer entdeckte 1928 das Penicillin?|Alexander Fleming|Louis Pasteur|Robert Koch|Marie Curie|Tatilden dönünce küflenmiş bir petri kabı buldu.|Er fand es nach dem Urlaub in einer verschimmelten Petrischale.
2|İki farklı dalda Nobel Ödülü alan ilk kişi kimdir?|Wer erhielt als erste Person Nobelpreise in zwei verschiedenen Fächern?|Marie Curie|Albert Einstein|Linus Pauling|Niels Bohr|Fizik 1903, kimya 1911.|Physik 1903 und Chemie 1911.
3|Periyodik tabloda atom numarası 1 olan element hangisidir?|Welches Element hat die Ordnungszahl 1?|Hidrojen~Wasserstoff|Helyum~Helium|Oksijen~Sauerstoff|Karbon~Kohlenstoff
3|Oda sıcaklığında sıvı olan metal hangisidir?|Welches Metall ist bei Raumtemperatur flüssig?|Cıva~Quecksilber|Kurşun~Blei|Kalay~Zinn|Çinko~Zink
2|Işık boşlukta saniyede yaklaşık kaç kilometre yol alır?|Wie viele Kilometer legt Licht im Vakuum pro Sekunde etwa zurück?|300.000|30.000|3.000.000|150.000
2|Depremlerin büyüklüğüyle anılan ölçek hangisidir?|Welche Skala ist für die Stärke von Erdbeben bekannt?|Richter|Beaufort|Kelvin|Mohs
3|Mohs ölçeği neyi ölçer?|Was gibt die Mohs-Skala an?|Minerallerin sertliğini~Die Härte von Mineralen|Rüzgarın hızını~Die Windstärke|Acının şiddetini~Die Schärfe|Sesin yüksekliğini~Die Lautstärke
1|Dünya'nın Güneş çevresindeki bir turu ne kadar sürer?|Wie lange braucht die Erde für eine Runde um die Sonne?|Yaklaşık 365 gün~Etwa 365 Tage|Yaklaşık 28 gün~Etwa 28 Tage|24 saat~24 Stunden|10 yıl~10 Jahre
2|Hangi vitamin güneş ışığıyla deride üretilir?|Welches Vitamin bildet die Haut durch Sonnenlicht?|D vitamini~Vitamin D|C vitamini~Vitamin C|A vitamini~Vitamin A|K vitamini~Vitamin K
3|Genel görelilik kuramı hangi yıl tamamlandı?|In welchem Jahr vollendete Einstein die allgemeine Relativitätstheorie?|1915|1895|1927|1939
2|Ses hangi ortamda hiç yayılamaz?|Wo kann sich Schall überhaupt nicht ausbreiten?|Boşlukta~Im Vakuum|Suda~Im Wasser|Çelikte~In Stahl|Havada~In der Luft

# nat
1|Karada en hızlı koşan hayvan hangisidir?|Welches Tier ist an Land am schnellsten?|Çita~Gepard|Aslan~Löwe|Antilop~Antilope|At~Pferd
1|Yaşayan en büyük hayvan hangisidir?|Welches ist das größte lebende Tier?|Mavi balina~Blauwal|Afrika fili~Afrikanischer Elefant|Balina köpekbalığı~Walhai|Zürafa~Giraffe|Kalbi küçük bir motosiklet kadar ağır olabilir.|Sein Herz kann so viel wiegen wie ein kleines Motorrad.
1|Bir örümceğin kaç bacağı vardır?|Wie viele Beine hat eine Spinne?|8|6|10|12
2|Ahtapotun kaç kalbi vardır?|Wie viele Herzen hat ein Oktopus?|3|1|2|8|İkisi solungaçlara, biri vücuda kan pompalar. Kanı da mavidir.|Zwei versorgen die Kiemen, eines den Körper. Sein Blut ist außerdem blau.
1|Hangi kuş geriye doğru uçabilir?|Welcher Vogel kann rückwärts fliegen?|Sinek kuşu~Kolibri|Kartal~Adler|Serçe~Spatz|Papağan~Papagei
2|Uçabilen tek memeli hangisidir?|Welches ist das einzige Säugetier, das aktiv fliegen kann?|Yarasa~Fledermaus|Uçan sincap~Gleithörnchen|Devekuşu~Strauß|Uçan balık~Fliegender Fisch
2|Pandalar neredeyse yalnızca ne yer?|Wovon ernähren sich Große Pandas fast ausschließlich?|Bambu~Bambus|Okaliptüs~Eukalyptus|Balık~Fisch|Bal~Honig
2|Koala en çok hangi ağacın yapraklarını yer?|Von welchem Baum frisst der Koala vor allem die Blätter?|Okaliptüs~Eukalyptus|Akasya~Akazie|Meşe~Eiche|Bambu~Bambus|Koalalar günde yaklaşık 20 saat uyur.|Koalas schlafen bis zu 20 Stunden am Tag.
2|Hangi hayvanın dışkısı küp biçimindedir?|Welches Tier hat würfelförmigen Kot?|Vombat~Wombat|Kanguru~Känguru|Rakun~Waschbär|Porsuk~Dachs
2|Yumurtlayan memeli hangisidir?|Welches Säugetier legt Eier?|Ornitorenk~Schnabeltier|Yunus~Delfin|Kirpi~Igel|Tembel hayvan~Faultier
3|Bir grup karga İngilizcede hangi adla anılır?|Wie heißt im Englischen eine Gruppe von Krähen?|Murder (cinayet)~Murder (Mord)|Party (parti)~Party (Fest)|Army (ordu)~Army (Armee)|School (okul)~School (Schule)
2|Kışın kürkü beyazlaşan hayvan hangisidir?|Welches Tier bekommt im Winter ein weißes Fell?|Kutup tilkisi~Polarfuchs|Bozayı~Braunbär|Kunduz~Biber|Yaban domuzu~Wildschwein
2|Bal arısı kovanındaki erkek arının işi nedir?|Welche Aufgabe hat eine Drohne im Bienenvolk?|Kraliçeyi döllemek~Die Königin begatten|Bal yapmak~Honig machen|Kovanı savunmak~Den Stock verteidigen|Polen toplamak~Pollen sammeln
3|Yaşayan en uzun ağaç türü hangisidir?|Welche Baumart wird am höchsten?|Kıyı sekoyası~Küstenmammutbaum|Meşe~Eiche|Baobab|Sedir~Zeder|Hyperion adlı ağaç yaklaşık 116 metredir.|Der Baum namens Hyperion misst rund 116 Meter.
1|Tırtıl büyüyünce neye dönüşür?|Was wird aus einer Raupe?|Kelebek~Schmetterling|Kurbağa~Frosch|Uğur böceği~Marienkäfer|Çekirge~Heuschrecke
2|Hangi hayvan ayakta da uyuyabilir?|Welches Tier kann im Stehen schlafen?|At~Pferd|Kedi~Katze|Ayı~Bär|Tavşan~Kaninchen
3|Grönland köpekbalığının bilinen özelliği nedir?|Wofür ist der Grönlandhai bekannt?|Yüzyıllarca yaşaması~Er wird mehrere hundert Jahre alt|Işık saçması~Er leuchtet im Dunkeln|Uçabilmesi~Er kann gleiten|Dişsiz olması~Er hat keine Zähne
2|Zürafanın boynunda kaç omur vardır?|Wie viele Halswirbel hat eine Giraffe?|7|14|21|32|İnsanla aynı sayıda, yalnızca her biri çok daha uzun.|Genauso viele wie der Mensch, nur viel längere.
1|Penguenler doğal olarak nerede yaşamaz?|Wo leben Pinguine nicht in freier Natur?|Kuzey Kutbu~Nordpol|Antarktika~Antarktis|Güney Afrika~Südafrika|Şili~Chile
2|Sonbaharda yapraklar sararır, çünkü hangi boya maddesi azalır?|Welcher Farbstoff verschwindet im Herbst aus den Blättern?|Klorofil~Chlorophyll|Karoten~Carotin|Hemoglobin~Hämoglobin|Melanin
3|Aksolotl hangi özelliğiyle ünlüdür?|Wofür ist der Axolotl berühmt?|Kopan uzuvları yeniden çıkar~Er lässt Gliedmaßen nachwachsen|Zehir tükürür~Er spuckt Gift|Renk değiştirir~Er wechselt die Farbe|Karada koşar~Er rennt an Land

# mat
1|Bir üçgenin iç açıları toplamı kaç derecedir?|Wie groß ist die Winkelsumme im Dreieck?|180°|90°|270°|360°
1|Bir düzine kaç adettir?|Wie viele Stücke sind ein Dutzend?|12|10|6|20
2|Pi sayısının ilk üç basamağı hangisidir?|Womit beginnt die Zahl Pi?|3,14|3,41|2,71|1,61
2|En küçük asal sayı kaçtır?|Welches ist die kleinste Primzahl?|2|1|3|0|2 aynı zamanda tek çift asal sayıdır.|Die 2 ist zugleich die einzige gerade Primzahl.
2|Kenarları 3 ve 4 olan dik üçgenin hipotenüsü kaçtır?|Wie lang ist die Hypotenuse, wenn die Katheten 3 und 4 messen?|5|6|7|12
2|Roma rakamıyla XL kaçtır?|Welche Zahl ist römisch XL?|40|60|45|90
1|Saat 15.30'da akrep ile yelkovandan hangisi 6'nın üzerindedir?|Welcher Zeiger steht um 15:30 Uhr auf der 6?|Yelkovan~Der Minutenzeiger|Akrep~Der Stundenzeiger|İkisi de~Beide|Hiçbiri~Keiner
2|Bir küpün kaç kenarı (ayrıtı) vardır?|Wie viele Kanten hat ein Würfel?|12|8|6|16
2|100 liralık ürün önce %20 zamlanıp sonra %20 indirilirse kaç lira olur?|Ein Preis von 100 Euro steigt um 20 % und sinkt dann um 20 %. Wie hoch ist er?|96|100|104|80
3|Bir topla sopa 110 lira. Sopa toptan 100 lira pahalı. Top kaç lira?|Schläger und Ball kosten 110 Euro. Der Schläger kostet 100 Euro mehr als der Ball. Was kostet der Ball?|5|10|15|1|Çoğu kişi refleksle 10 der. 105 artı 5 eder 110.|Viele sagen spontan 10. Richtig: 105 plus 5 sind 110.
3|5 makine 5 parçayı 5 dakikada yapıyor. 100 makine 100 parçayı kaç dakikada yapar?|5 Maschinen machen 5 Teile in 5 Minuten. Wie lange brauchen 100 Maschinen für 100 Teile?|5|100|20|1
3|Nilüfer yaprakları her gün iki katına çıkıyor ve gölü 48 günde kaplıyor. Gölün yarısı kaçıncı günde kaplıydı?|Seerosen verdoppeln sich täglich und bedecken den See nach 48 Tagen. Wann war er halb bedeckt?|47. gün~Am Tag 47|24. gün~Am Tag 24|36. gün~Am Tag 36|12. gün~Am Tag 12
2|İki zar atıldığında en olası toplam kaçtır?|Welche Summe ist beim Wurf mit zwei Würfeln am wahrscheinlichsten?|7|6|8|12
2|1'den 10'a kadar sayıların toplamı kaçtır?|Was ergibt die Summe der Zahlen von 1 bis 10?|55|50|45|60
3|Bir odadaki 23 kişiden ikisinin aynı gün doğmuş olma olasılığı yaklaşık kaçtır?|Wie wahrscheinlich haben von 23 Personen zwei am selben Tag Geburtstag?|%50~50 %|%6~6 %|%23~23 %|%90~90 %|Buna doğum günü paradoksu denir. 23 kişiden 253 farklı çift çıkar.|Das ist das Geburtstagsparadoxon: 23 Personen bilden 253 Paare.
1|Bir saat kaç saniyedir?|Wie viele Sekunden hat eine Stunde?|3600|360|6000|1440
2|2 üzeri 10 kaçtır?|Was ist 2 hoch 10?|1024|512|1000|2048
3|Googol sayısında 1'den sonra kaç sıfır vardır?|Wie viele Nullen hat die Zahl Googol?|100|10|1000|64|Google'ın adı bu sayıdan esinlenmiştir.|Der Name Google ist von dieser Zahl abgeleitet.
2|Sekizgenin iç açıları toplamı kaç derecedir?|Wie groß ist die Innenwinkelsumme eines Achtecks?|1080°|720°|900°|1440°
3|Fibonacci dizisinde 21'den sonra gelen sayı kaçtır?|Welche Zahl folgt in der Fibonacci-Folge auf 21?|34|42|29|55
2|Yarım litre kaç mililitredir?|Wie viele Milliliter sind ein halber Liter?|500|50|250|5000
2|Bir tren saatte 90 km hızla 20 dakikada kaç km gider?|Ein Zug fährt 90 km/h. Wie weit kommt er in 20 Minuten?|30|18|45|27

# log
1|Bilmece: Ne kadar çok alırsan o kadar büyür. Bu nedir?|Rätsel: Je mehr man davon wegnimmt, desto größer wird es. Was ist das?|Çukur~Ein Loch|Dağ~Ein Berg|Borç~Ein Kredit|Ağaç~Ein Baum
1|Bilmece: Dişleri var ama ısıramaz. Bu nedir?|Rätsel: Es hat Zähne und kann nicht beißen. Was ist das?|Tarak~Kamm|Bıçak~Messer|Fırça~Bürste|Çatal~Gabel
1|Bilmece: Kuruturken ıslanan şey nedir?|Rätsel: Was wird beim Trocknen nass?|Havlu~Handtuch|Sünger~Schwamm|Güneş~Sonne|Saç kurutma makinesi~Föhn
2|Bilmece: Şehirleri var evleri yok, nehirleri var suyu yok. Bu nedir?|Rätsel: Es hat Städte ohne Häuser und Flüsse ohne Wasser. Was ist das?|Harita~Landkarte|Rüya~Traum|Masal~Märchen|Ayna~Spiegel
2|Bilmece: Senindir ama başkaları senden çok kullanır. Bu nedir?|Rätsel: Es gehört dir, aber andere benutzen es öfter. Was ist das?|Adın~Dein Name|Telefonun~Dein Handy|Gölgen~Dein Schatten|Kapın~Deine Tür
2|Bilmece: Hiç yürümeden hep koşan nedir?|Rätsel: Was läuft immer und hat doch keine Beine?|Su~Wasser|Taş~Stein|Kitap~Buch|Masa~Tisch
2|Bilmece: Konuşulunca kırılan şey nedir?|Rätsel: Was zerbricht, sobald man es ausspricht?|Sessizlik~Das Schweigen|Bardak~Das Glas|Ayna~Der Spiegel|Yumurta~Das Ei
1|Bir yarışta ikinciyi geçtin. Kaçıncı oldun?|Du überholst im Rennen den Zweiten. Welcher Platz ist deiner?|İkinci~Zweiter|Birinci~Erster|Üçüncü~Dritter|Sonuncu~Letzter
2|Bir çiftçinin 17 koyunu var. 9'u hariç hepsi kaçıyor. Kaç koyun kaldı?|Ein Bauer hat 17 Schafe. Alle bis auf 9 laufen weg. Wie viele bleiben?|9|8|17|0
2|Bazı ayların 31 günü var. Kaç ayın 28 günü vardır?|Manche Monate haben 31 Tage. Wie viele haben 28?|12|1|2|11|Her ayın en az 28 günü vardır.|Jeder Monat hat mindestens 28 Tage.
2|Hangisi diğerlerine uymaz?|Was passt nicht in die Reihe?|Yarasa~Fledermaus|Kartal~Adler|Güvercin~Taube|Leylek~Storch|Yarasa bir memelidir, diğerleri kuştur.|Die Fledermaus ist ein Säugetier, die anderen sind Vögel.
2|Hangi sayı diziyi tamamlar: 2, 6, 12, 20, ?|Welche Zahl setzt die Reihe fort: 2, 6, 12, 20, ?|30|28|26|32
3|Hangi sayı diziyi tamamlar: 1, 11, 21, 1211, ?|Welche Zahl setzt die Reihe fort: 1, 11, 21, 1211, ?|111221|2111|121121|1331|Her satır bir öncekini okur: bir tane 1, bir tane 2, iki tane 1.|Jede Zahl liest die vorige vor: eine 1, eine 2, zwei Einsen.
2|Ali Berk'ten uzun, Berk Can'dan uzun. Kim en kısadır?|Ali ist größer als Ben, Ben ist größer als Cem. Wer ist am kleinsten?|Can~Cem|Ali|Berk~Ben|Bilinemez~Unklar
3|Bir odada 3 kapalı lamba var, anahtarlar dışarıda. Odaya bir kez girebiliyorsun. Hangi ipucu ışık dışında yardım eder?|Drei Lampen, drei Schalter draußen, du darfst nur einmal hinein. Welcher Hinweis hilft außer dem Licht?|Ampulün ısısı~Die Wärme der Birne|Lambanın rengi~Die Farbe der Lampe|Kablonun boyu~Die Länge des Kabels|Odanın kokusu~Der Geruch im Raum|Birini uzun süre açık bırak, kapat, ikinciyi aç ve gir.|Einen Schalter lange an, dann aus, den zweiten an und hinein.
2|Dün pazartesiden önceki gündü. Yarın hangi gün?|Gestern war der Tag vor Montag. Welcher Tag ist morgen?|Salı~Dienstag|Pazartesi~Montag|Çarşamba~Mittwoch|Pazar~Sonntag
3|Bir babayla oğlu toplam 36 yaşında. Baba oğlundan 30 yaş büyük. Oğlu kaç yaşında?|Vater und Sohn sind zusammen 36. Der Vater ist 30 Jahre älter. Wie alt ist der Sohn?|3|6|4|5
2|Bilmece: Hem kapıyı açar hem müziği başlatır. Bu nedir?|Rätsel: Er öffnet Türen und steht am Anfang jeder Notenzeile. Was ist das?|Anahtar~Schlüssel|Zil~Klingel|Nota~Note|Kilit~Schloss|Müzikte satırın başında sol anahtarı durur.|Am Anfang der Notenzeile steht zum Beispiel der Violinschlüssel.
1|Bilmece: Ne kadar yaş alırsa boyu o kadar kısalır. Bu nedir?|Rätsel: Je älter sie wird, desto kleiner wird sie. Was ist das?|Mum~Kerze|Ağaç~Tanne|Kaplumbağa~Schildkröte|Nehir~Straße
2|Bir elektrikli tren kuzeye gidiyor, rüzgar güneye esiyor. Duman ne yöne gider?|Eine Elektrolok fährt nach Norden, der Wind weht nach Süden. Wohin zieht der Rauch?|Duman yoktur~Es gibt keinen Rauch|Kuzeye~Nach Norden|Güneye~Nach Süden|Yukarı~Nach oben
3|Altı bardak yan yana: ilk üçü dolu, son üçü boş. Dolu boş dizmek için en az kaç bardağa dokunursun?|Sechs Gläser: drei volle, dann drei leere. Wie viele musst du mindestens anfassen, damit voll und leer abwechseln?|1|2|3|4|İkinci bardağı alıp beşinciye boşalt ve yerine koy.|Nimm das zweite Glas, gieße es ins fünfte und stell es zurück.

# spo
1|Bir futbol takımı sahaya kaç oyuncuyla çıkar?|Mit wie vielen Spielern beginnt eine Fußballmannschaft?|11|10|9|12
1|Olimpiyat bayrağında kaç halka vardır?|Wie viele Ringe hat die olympische Flagge?|5|4|6|7
1|Basketbolda bir takım sahada kaç kişidir?|Wie viele Spieler hat ein Basketballteam auf dem Feld?|5|6|7|4
2|Almanya erkeklerde 2014 Dünya Kupası finalinde kimi yendi?|Gegen wen gewann Deutschland das WM-Finale 2014?|Arjantin~Argentinien|Brezilya~Brasilien|Hollanda~Niederlande|İspanya~Spanien|Tek golü 113. dakikada Mario Götze attı.|Mario Götze traf in der 113. Minute zum 1:0.
2|Türkiye 2002 Dünya Kupası'nda kaçıncı oldu?|Welchen Platz belegte die Türkei bei der WM 2002?|Üçüncü~Dritter|İkinci~Zweiter|Dördüncü~Vierter|Beşinci~Fünfter|Hakan Şükür üçüncülük maçında 11. saniyede gol attı, bu Dünya Kupası rekorudur.|Hakan Şükür traf im Spiel um Platz drei nach 11 Sekunden, WM-Rekord.
2|Maraton kaç kilometredir?|Wie lang ist ein Marathon?|42,195 km|40 km|45,5 km|38,6 km
2|Teniste 0 puana ne denir?|Wie heißt null Punkte im Tennis?|Love|Zero|Blank|Ace
2|Wimbledon hangi zeminde oynanır?|Auf welchem Belag wird Wimbledon gespielt?|Çim~Rasen|Toprak~Sand|Sert zemin~Hartplatz|Halı~Teppich
1|Usain Bolt hangi ülkedendir?|Aus welchem Land kommt Usain Bolt?|Jamaika|ABD~USA|Küba~Kuba|Bahamalar~Bahamas
2|Usain Bolt'un 100 metre dünya rekoru kaç saniyedir?|Wie lautet Usain Bolts Weltrekord über 100 Meter?|9,58|9,69|9,81|10,02
2|En çok Formula 1 şampiyonluğunu Michael Schumacher ile kim paylaşıyor?|Wer teilt sich mit Michael Schumacher den Rekord von sieben Formel-1-Titeln?|Lewis Hamilton|Sebastian Vettel|Ayrton Senna|Alain Prost
2|Galatasaray UEFA Kupası'nı hangi yıl kazandı?|In welchem Jahr gewann Galatasaray den UEFA-Pokal?|2000|1996|2002|1998|Finalde Arsenal'i penaltılarla yendi.|Im Finale schlug man Arsenal im Elfmeterschießen.
2|Voleybolda bir set normalde kaç sayıda biter?|Bis zu wie viel Punkten geht ein normaler Volleyballsatz?|25|21|15|30
3|İlk modern Olimpiyatlar 1896'da nerede yapıldı?|Wo fanden 1896 die ersten Olympischen Spiele der Neuzeit statt?|Atina~Athen|Paris|Londra~London|Roma~Rom
1|Satrançta yalnızca çapraz giden taş hangisidir?|Welche Schachfigur zieht nur diagonal?|Fil~Läufer|Kale~Turm|At~Springer|Şah~König
2|Satranç tahtasında kaç kare vardır?|Wie viele Felder hat ein Schachbrett?|64|48|81|100
3|İlk futbol Dünya Kupası'nı 1930'da kim kazandı?|Wer gewann 1930 die erste Fußball-WM?|Uruguay|Brezilya~Brasilien|İtalya~Italien|Arjantin~Argentinien
2|Fransa Bisiklet Turu liderinin forması ne renktir?|Welche Farbe hat das Trikot des Führenden der Tour de France?|Sarı~Gelb|Yeşil~Grün|Kırmızı~Rot|Beyaz~Weiß
2|Naim Süleymanoğlu hangi sporda efsane oldu?|In welcher Sportart wurde Naim Süleymanoğlu zur Legende?|Halter~Gewichtheben|Güreş~Ringen|Boks~Boxen|Judo|Lakabı Cep Herkülü'ydü.|Sein Spitzname war Taschenherkules.
3|Golfte bir deliği par'dan iki vuruş az bitirmeye ne denir?|Wie heißt beim Golf ein Loch mit zwei Schlägen unter Par?|Eagle|Birdie|Bogey|Albatros
2|Dart tahtasında tek okla alınabilecek en yüksek puan kaçtır?|Was ist die höchste Punktzahl mit einem einzigen Dartpfeil?|60|50|20|100|Üçlü 20, tam ortadaki 50'den daha değerlidir.|Die dreifache 20 bringt mehr als das Bullseye mit 50.
2|Steffi Graf 1988'de neyi başardı?|Was gelang Steffi Graf im Jahr 1988?|Golden Slam|Üç maraton~Drei Marathons|Kış Olimpiyatı altını~Winter-Olympiagold|F1 galibiyeti~Ein F1-Sieg|Dört Grand Slam ve Olimpiyat altınını aynı yılda aldı.|Vier Grand Slams und Olympiagold in einem Jahr.

# film
1|Harry Potter hangi okula gider?|Welche Schule besucht Harry Potter?|Hogwarts|Narnia|Rivendell~Bruchtal|Durmstrang
1|Buz Devri'ndeki sakar tembel hayvanın adı nedir?|Wie heißt das Faultier in Ice Age?|Sid|Manny|Diego|Scrat
1|Titanik filminde Jack'i kim oynar?|Wer spielt Jack in Titanic?|Leonardo DiCaprio|Brad Pitt|Johnny Depp|Matt Damon
1|Kayıp Balık Nemo hangi tür balıktır?|Was für ein Fisch ist Nemo?|Palyaço balığı~Clownfisch|Japon balığı~Goldfisch|Kılıç balığı~Schwertfisch|Balon balığı~Kugelfisch
2|Yüzüklerin Efendisi filmlerini kim yönetti?|Wer führte Regie bei Der Herr der Ringe?|Peter Jackson|Steven Spielberg|James Cameron|Ridley Scott
2|Inception filminin yönetmeni kimdir?|Wer drehte den Film Inception?|Christopher Nolan|Quentin Tarantino|Martin Scorsese|David Fincher
2|Breaking Bad'de Walter White'ın mesleği neydi?|Welchen Beruf hatte Walter White in Breaking Bad ursprünglich?|Kimya öğretmeni~Chemielehrer|Avukat~Anwalt|Doktor~Arzt|Polis~Polizist
2|Matrix'te Neo hangi renk hapı alır?|Welche Pille nimmt Neo in Matrix?|Kırmızı~Die rote|Mavi~Die blaue|Yeşil~Die grüne|Siyah~Die schwarze
1|Batman hangi şehri korur?|Welche Stadt beschützt Batman?|Gotham City|Metropolis|New York|Star City
2|Star Wars'ta Luke Skywalker'ın babası kimdir?|Wer ist in Star Wars der Vater von Luke Skywalker?|Darth Vader|Obi-Wan Kenobi|Han Solo|Yoda|Filmde tam replik "Hayır, ben senin babanım"dır, "Luke" adı geçmez.|Das Zitat lautet "Nein, ich bin dein Vater". Der Name Luke fällt darin nicht.
2|Baba filminde Vito Corleone'yi kim oynadı?|Wer spielte Vito Corleone in Der Pate?|Marlon Brando|Al Pacino|Robert De Niro|Jack Nicholson
2|Hababam Sınıfı'nda Kel Mahmut'u kim oynadı?|Wer spielte im türkischen Kultfilm Hababam Sınıfı den Lehrer Mahmut?|Münir Özkul|Kemal Sunal|Adile Naşit|Şener Şen
2|"Das Leben der Anderen" (Başkalarının Hayatı) filmi hangi kurumu anlatır?|Welche Behörde steht im Mittelpunkt von Das Leben der Anderen?|Stasi|KGB|CIA|BND|2007'de en iyi yabancı film Oscar'ını aldı.|Der Film gewann 2007 den Oscar als bester fremdsprachiger Film.
3|Nuri Bilge Ceylan hangi filmiyle Altın Palmiye kazandı?|Mit welchem Film gewann Nuri Bilge Ceylan die Goldene Palme?|Kış Uykusu~Winterschlaf|Uzak~Uzak (Weit)|Üç Maymun~Drei Affen|Bir Zamanlar Anadolu'da~Once Upon a Time in Anatolia
3|Fatih Akın'ın 2004'te Altın Ayı kazanan filmi hangisidir?|Mit welchem Film gewann Fatih Akin 2004 den Goldenen Bären?|Duvara Karşı~Gegen die Wand|Soul Kitchen|Yaşamın Kıyısında~Auf der anderen Seite|Kısa ve Acısız~Kurz und schmerzlos
1|Shrek hangi renktir?|Welche Farbe hat Shrek?|Yeşil~Grün|Mavi~Blau|Mor~Lila|Sarı~Gelb
2|"La Casa de Papel" dizisinde soyguncular hangi ressamın maskesini takar?|Welche Künstlermaske tragen die Räuber in Haus des Geldes?|Salvador Dalí|Pablo Picasso|Frida Kahlo|Joan Miró
2|Dark dizisi hangi ülkenin yapımıdır?|Aus welchem Land stammt die Serie Dark?|Almanya~Deutschland|İsveç~Schweden|Fransa~Frankreich|Danimarka~Dänemark
2|Jurassic Park'ta dinozor DNA'sı neyin içinde bulunur?|Worin wird in Jurassic Park die Dino-DNA gefunden?|Kehribar~Bernstein|Buz~Eis|Altın~Gold|Kömür~Kohle
2|Kara Şövalye'de Joker'i kim oynadı?|Wer spielte den Joker in The Dark Knight?|Heath Ledger|Joaquin Phoenix|Jared Leto|Jack Nicholson
3|İlk uzun metrajlı bilgisayar animasyonu filmi hangisidir?|Welcher war der erste komplett computeranimierte Spielfilm?|Oyuncak Hikâyesi~Toy Story|Shrek|Kayıp Balık Nemo~Findet Nemo|Aslan Kral~Der König der Löwen

# mus
1|Standart bir gitarın kaç teli vardır?|Wie viele Saiten hat eine normale Gitarre?|6|4|7|8
1|Thriller albümü kime aittir?|Von wem ist das Album Thriller?|Michael Jackson|Prince|Madonna|Stevie Wonder|Dünyanın en çok satan albümü sayılır.|Es gilt als das meistverkaufte Album der Welt.
1|Bohemian Rhapsody hangi grubundur?|Von welcher Band ist Bohemian Rhapsody?|Queen|The Beatles|Led Zeppelin|Pink Floyd
2|Ay Işığı Sonatı'nı kim besteledi?|Wer komponierte die Mondscheinsonate?|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Frédéric Chopin|Franz Schubert
2|Standart bir piyanoda kaç tuş vardır?|Wie viele Tasten hat ein normales Klavier?|88|76|64|92
2|Türk Marşı (Rondo alla Turca) kimindir?|Von wem stammt das Rondo alla Turca (Türkischer Marsch)?|Mozart|Bach|Haydn|Brahms
2|The Beatles hangi şehirde kuruldu?|In welcher Stadt wurden die Beatles gegründet?|Liverpool|Londra~London|Manchester|Dublin
1|Kemanla aynı aileden en büyük yaylı çalgı hangisidir?|Welches Streichinstrument ist das größte?|Kontrbas~Kontrabass|Viyola~Bratsche|Çello~Cello|Keman~Geige
2|99 Luftballons şarkısını kim söyledi?|Wer sang 99 Luftballons?|Nena|Falco|Nina Hagen|Sarah Connor
2|Sertab Erener hangi şarkıyla Eurovision'u kazandı?|Mit welchem Lied gewann Sertab Erener den Eurovision Song Contest?|Everyway That I Can|Dum Tek Tek|We Could Be the Same|Düm Düm~Rimi Rimi Ley|2003'te Riga'da, Türkiye'nin tek birinciliği.|2003 in Riga, der bisher einzige türkische Sieg.
2|Lena hangi şarkıyla 2010 Eurovision'u kazandı?|Mit welchem Song gewann Lena 2010 den ESC?|Satellite|Taken by a Stranger|Euphoria|Fairytale
2|"Uzun İnce Bir Yoldayım" kimin eseridir?|Von wem ist das türkische Volkslied Uzun İnce Bir Yoldayım?|Âşık Veysel|Neşet Ertaş|Barış Manço|Cem Karaca
2|Tarkan'ın dünya çapında tanınan "öpücüklü" şarkısı hangisidir?|Welcher Tarkan-Hit wurde in Deutschland als Kuss-Lied berühmt?|Şımarık|Kuzu Kuzu|Dudu|Yolla
3|Dört Mevsim kimin eseridir?|Wer komponierte Die vier Jahreszeiten?|Antonio Vivaldi|Johann Sebastian Bach|Giuseppe Verdi|Georg Friedrich Händel
2|Reggae müziğin en ünlü ismi kimdir?|Wer ist der berühmteste Vertreter des Reggae?|Bob Marley|Jimmy Cliff|Shaggy|Sean Paul
3|Beethoven'ın Avrupa Birliği marşına kaynaklık eden senfonisi hangisidir?|Aus welcher Sinfonie Beethovens stammt die Europahymne?|Dokuzuncu~Aus der neunten|Beşinci~Aus der fünften|Üçüncü~Aus der dritten|Altıncı~Aus der sechsten|Beethoven bu eseri bestelerken neredeyse tamamen sağırdı.|Als er sie schrieb, war Beethoven fast völlig taub.
3|Wacken'da her yıl hangi müziğin festivali yapılır?|Für welche Musik ist das Festival in Wacken bekannt?|Heavy metal~Heavy Metal|Caz~Jazz|Tekno~Techno|Reggae
2|Rammstein'ın solisti kimdir?|Wer ist der Sänger von Rammstein?|Till Lindemann|Campino|Herbert Grönemeyer|Farin Urlaub
2|Portede kaç çizgi vardır?|Wie viele Linien hat ein Notensystem?|5|4|6|7
3|"Fortissimo" ne anlama gelir?|Was bedeutet fortissimo?|Çok kuvvetli~Sehr laut|Çok hızlı~Sehr schnell|Çok yumuşak~Sehr leise|Yavaşlayarak~Langsamer werdend
2|Kraftwerk hangi şehirden çıktı?|Aus welcher Stadt stammt Kraftwerk?|Düsseldorf|Berlin|Münih~München|Hamburg

# art
1|Mona Lisa'yı kim yaptı?|Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffaello~Raffael|Rembrandt
1|Yıldızlı Gece kimin tablosudur?|Von wem ist das Gemälde Sternennacht?|Vincent van Gogh|Claude Monet|Paul Cézanne|Edvard Munch
1|Romeo ve Juliet'i kim yazdı?|Wer schrieb Romeo und Julia?|William Shakespeare|Charles Dickens|Molière|Oscar Wilde
2|Faust'u kim yazdı?|Wer schrieb Faust?|Johann Wolfgang von Goethe|Friedrich Schiller|Thomas Mann|Heinrich Heine
2|Nobel Edebiyat Ödülü alan Türk yazar kimdir?|Welcher türkische Autor erhielt den Literaturnobelpreis?|Orhan Pamuk|Yaşar Kemal|Nâzım Hikmet|Sabahattin Ali|Ödülü 2006'da aldı.|Er bekam ihn 2006.
2|Kürk Mantolu Madonna'nın yazarı kimdir?|Wer schrieb Die Madonna im Pelzmantel?|Sabahattin Ali|Orhan Pamuk|Oğuz Atay|Ahmet Hamdi Tanpınar|Hikâyenin büyük bölümü 1920'lerin Berlin'inde geçer.|Ein großer Teil spielt im Berlin der 1920er Jahre.
2|İnce Memed'i kim yazdı?|Wer schrieb den Roman Memed mein Falke?|Yaşar Kemal|Orhan Kemal|Kemal Tahir|Aziz Nesin
2|Dönüşüm'de Gregor Samsa bir sabah neye dönüşmüş olarak uyanır?|Worin verwandelt sich Gregor Samsa in Kafkas Die Verwandlung?|Böceğe~In ein Ungeziefer|Kurda~In einen Wolf|Heykele~In eine Statue|Kuşa~In einen Vogel
2|Guernica tablosu kime aittir?|Wer malte Guernica?|Pablo Picasso|Salvador Dalí|Francisco de Goya|Joan Miró
2|Kaplumbağa Terbiyecisi'nin ressamı kimdir?|Wer malte Der Schildkrötenerzieher?|Osman Hamdi Bey|Şeker Ahmet Paşa|İbrahim Çallı|Abidin Dino
2|Sistina Şapeli'nin tavanını kim boyadı?|Wer bemalte die Decke der Sixtinischen Kapelle?|Michelangelo|Leonardo da Vinci|Botticelli|Caravaggio
2|Küçük Prens'in yazarı kimdir?|Wer schrieb Der kleine Prinz?|Antoine de Saint-Exupéry|Jules Verne|Albert Camus|Victor Hugo|Yazar aynı zamanda bir pilottu ve 1944'te uçuşta kayboldu.|Der Autor war Pilot und verschwand 1944 auf einem Flug.
2|1984 romanını kim yazdı?|Wer schrieb den Roman 1984?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells
1|Kırmızı Başlıklı Kız'ı derleyen kardeşler kimlerdir?|Welche Brüder sammelten Märchen wie Rotkäppchen?|Grimm|Lumière|Wright|Mann
2|Çığlık tablosunun ressamı hangi ülkedendir?|Aus welchem Land stammt der Maler von Der Schrei?|Norveç~Norwegen|Hollanda~Niederlande|Avusturya~Österreich|İsveç~Schweden
3|Öpücük tablosu ve altın yapraklarıyla ünlü ressam kimdir?|Welcher Maler ist für Der Kuss und Blattgold bekannt?|Gustav Klimt|Egon Schiele|Franz Marc|Paul Klee
3|Bauhaus 1919'da hangi şehirde kuruldu?|In welcher Stadt wurde 1919 das Bauhaus gegründet?|Weimar|Dessau|Berlin|Köln
2|Selimiye Camii'nin mimarı kimdir?|Wer ist der Architekt der Selimiye-Moschee in Edirne?|Mimar Sinan|Mimar Kemaleddin|Sedefkâr Mehmed Ağa|Davud Ağa|Sinan bu yapıyı ustalık eseri olarak görürdü.|Sinan selbst nannte sie sein Meisterwerk.
2|Don Kişot neye karşı savaşır?|Wogegen kämpft Don Quijote?|Yel değirmenlerine~Gegen Windmühlen|Ejderhalara~Gegen Drachen|Korsanlara~Gegen Piraten|Hayaletlere~Gegen Geister
3|Sefiller'in kahramanı Jean Valjean ne çaldığı için hapse girdi?|Was stahl Jean Valjean in Die Elenden?|Ekmek~Ein Brot|At~Ein Pferd|Altın~Gold|Kitap~Ein Buch
2|Suç ve Ceza'nın yazarı kimdir?|Wer schrieb Schuld und Sühne?|Dostoyevski~Dostojewski|Tolstoy~Tolstoi|Çehov~Tschechow|Gogol

# food
1|Guacamole'nin ana malzemesi nedir?|Was ist die Hauptzutat von Guacamole?|Avokado~Avocado|Bezelye~Erbsen|Salatalık~Gurke|Kivi
1|Sushi hangi ülkeden dünyaya yayıldı?|Aus welchem Land wurde Sushi weltbekannt?|Japonya~Japan|Tayland~Thailand|Vietnam|Kore~Korea
1|Humusun ana malzemesi nedir?|Woraus wird Hummus hauptsächlich gemacht?|Nohut~Kichererbsen|Mercimek~Linsen|Fasulye~Bohnen|Patates~Kartoffeln
2|Dünyanın en pahalı baharatı hangisidir?|Welches Gewürz ist das teuerste der Welt?|Safran|Vanilya~Vanille|Kakule~Kardamom|Tarçın~Zimt|Bir kilo için 150 bin kadar çiçek elle toplanır.|Für ein Kilo werden rund 150.000 Blüten von Hand geerntet.
2|Tofu neyden yapılır?|Woraus wird Tofu hergestellt?|Soya fasulyesi~Sojabohnen|Pirinç~Reis|Süt~Milch|Nohut~Kichererbsen
2|Mantının geleneksel olarak ünlü olduğu şehir hangisidir?|Welche türkische Stadt ist für Mantı berühmt?|Kayseri|İzmir|Trabzon|Edirne
2|Klasik İskender kebap hangi şehirden çıkmıştır?|Aus welcher Stadt stammt der İskender-Kebab?|Bursa|Adana|Şanlıurfa|Ankara
2|Dresden'in ünlü Noel çöreği hangisidir?|Wie heißt das klassische deutsche Weihnachtsgebäck aus Dresden?|Stollen|Brezel~Brezel|Berliner|Lebkuchen
2|Sauerkraut hangi sebzeden yapılır?|Aus welchem Gemüse wird Sauerkraut gemacht?|Lahana~Weißkohl|Pırasa~Lauch|Marul~Kopfsalat|Kereviz~Sellerie
2|Hangisi botanik açıdan üzümsü meyvedir?|Was ist botanisch gesehen eine Beere?|Muz~Banane|Çilek~Erdbeere|Ahududu~Himbeere|Böğürtlen~Brombeere|Muz botanikte üzümsü meyve sayılır, çilek ise sayılmaz.|Die Banane ist botanisch eine Beere, die Erdbeere nicht.
2|Parmesan hangi ülkenin peyniridir?|Aus welchem Land kommt Parmesan?|İtalya~Italien|Fransa~Frankreich|İsviçre~Schweiz|İspanya~Spanien
1|Çikolata hangi bitkinin çekirdeğinden yapılır?|Aus den Bohnen welcher Pflanze macht man Schokolade?|Kakao|Kahve~Kaffee|Vanilya~Vanille|Fındık~Haselnuss
2|Antep fıstığı hangi tatlının yıldızıdır?|Welche Süßspeise aus Gaziantep steht für Pistazien?|Baklava|Sütlaç|Aşure|Lokum
3|Biberin acılığı hangi ölçekle ölçülür?|Welche Skala misst die Schärfe von Chilis?|Scoville|Richter|Oechsle|Brix
3|Biberi acı yapan madde hangisidir?|Welcher Stoff macht Chilis scharf?|Kapsaisin~Capsaicin|Kafein~Koffein|Teobromin~Theobromin|Piperin
2|Karpuzun yaklaşık yüzde kaçı sudur?|Zu wie viel Prozent besteht eine Wassermelone aus Wasser?|%92~92 %|%60~60 %|%75~75 %|%45~45 %
2|Kişi başına çay tüketiminde dünya birincisi olarak bilinen ülke hangisidir?|Welches Land gilt als Weltmeister beim Teetrinken pro Kopf?|Türkiye~Türkei|İngiltere~England|Çin~China|Hindistan~Indien
2|Gelato, tiramisu ve pesto hangi mutfağa aittir?|Zu welcher Küche gehören Gelato, Tiramisu und Pesto?|İtalyan~Italienisch|Fransız~Französisch|İspanyol~Spanisch|Yunan~Griechisch
3|Umami hangi dilden gelen bir sözcüktür?|Aus welcher Sprache stammt das Wort umami?|Japonca~Japanisch|Çince~Chinesisch|Korece~Koreanisch|Hawaii dili~Hawaiisch
3|Bozulmadan binlerce yıl kalabilen besin hangisidir?|Welches Lebensmittel kann Jahrtausende überdauern?|Bal~Honig|Zeytinyağı~Olivenöl|Tereyağı~Butter|Ekmek~Brot|Eski Mısır mezarlarında hâlâ yenebilir bal bulunduğu anlatılır.|In altägyptischen Gräbern soll noch essbarer Honig gefunden worden sein.
2|Bir espressonun makineden akması yaklaşık ne kadar sürer?|Wie lange dauert die Extraktion eines Espressos ungefähr?|25 saniye~25 Sekunden|2 dakika~2 Minuten|5 dakika~5 Minuten|3 saniye~3 Sekunden

# tec
1|WWW neyin kısaltmasıdır?|Wofür steht WWW?|World Wide Web|World Web Window|Wide World Wire|Web World Wide
1|iPhone'u hangi şirket üretir?|Welche Firma stellt das iPhone her?|Apple|Samsung|Google|Nokia
2|World Wide Web'i kim icat etti?|Wer erfand das World Wide Web?|Tim Berners-Lee|Bill Gates|Steve Jobs|Linus Torvalds|1989'da Cenevre'deki CERN'de önerdi.|Er schlug es 1989 am CERN in Genf vor.
2|1 bayt kaç bittir?|Wie viele Bit hat ein Byte?|8|4|16|10
2|İkilik sistemde 101 onlukta kaçtır?|Welche Dezimalzahl ist binär 101?|5|3|6|101
2|CPU ne işe yarar?|Wofür ist die CPU zuständig?|İşlem yapmak~Rechnen und Steuern|Kalıcı depolama~Dauerhaft speichern|Soğutma~Kühlen|Ses çıkarma~Ton ausgeben
2|İlk otomobil patentini 1886'da kim aldı?|Wer meldete 1886 das erste Automobil zum Patent an?|Carl Benz|Henry Ford|Gottlieb Daimler|Rudolf Diesel|Uzun yolda ilk süren kişi eşi Bertha Benz'di.|Die erste Fernfahrt machte seine Frau Bertha Benz.
2|İlk programlanabilir bilgisayarlardan Z3'ü kim yaptı?|Wer baute 1941 den Computer Z3?|Konrad Zuse|Alan Turing|John von Neumann|Charles Babbage
2|Ada Lovelace neyle tanınır?|Wofür ist Ada Lovelace bekannt?|İlk bilgisayar programıyla~Das erste Computerprogramm|İlk telefonla~Das erste Telefon|Radyoaktiviteyle~Die Radioaktivität|Röntgenle~Die Röntgenstrahlen
2|HTTP hata kodu 404 ne demektir?|Was bedeutet der Fehlercode 404?|Bulunamadı~Nicht gefunden|Sunucu çöktü~Server abgestürzt|Yasak~Verboten|Zaman aşımı~Zeit abgelaufen
2|USB'nin U harfi neyi ifade eder?|Wofür steht das U in USB?|Universal|United|Ultra|Unique
2|Linux'un maskotu hangi hayvandır?|Welches Tier ist das Maskottchen von Linux?|Penguen~Pinguin|Tilki~Fuchs|Yunus~Delfin|Kertenkele~Eidechse
3|Bluetooth adını kimden alır?|Woher hat Bluetooth seinen Namen?|Bir Viking kralından~Von einem Wikingerkönig|Bir balinadan~Von einem Wal|Bir gemiden~Von einem Schiff|Bir mühendisten~Von einem Ingenieur|Danimarka kralı Harald Blåtand, yani Mavi Diş.|Vom dänischen König Harald Blåtand, also Blauzahn.
1|Röntgen ışınlarını kim keşfetti?|Wer entdeckte die Röntgenstrahlen?|Wilhelm Conrad Röntgen|Max Planck|Heinrich Hertz|Otto Hahn|1901'deki ilk Nobel Fizik Ödülü onundur.|Er erhielt 1901 den allerersten Physik-Nobelpreis.
2|Minecraft'ta en çok hangi biçim görülür?|Aus welcher Form besteht die Welt von Minecraft?|Küp~Würfel|Küre~Kugel|Piramit~Pyramide|Silindir~Zylinder
2|QR kodu hangi ülkede geliştirildi?|In welchem Land wurde der QR-Code entwickelt?|Japonya~Japan|ABD~USA|Güney Kore~Südkorea|Almanya~Deutschland|1994'te otomobil parçalarını izlemek için yapıldı.|1994 wurde er erfunden, um Autoteile zu verfolgen.
3|Turing Testi neyi sınar?|Was prüft der Turing-Test?|Makinenin insan gibi görünüp görünmediğini~Ob eine Maschine menschlich wirkt|İnternet hızını~Die Internetgeschwindigkeit|Pil ömrünü~Die Akkulaufzeit|Şifre gücünü~Die Passwortstärke
2|Pac-Man'i kimler kovalar?|Wer jagt Pac-Man?|Hayaletler~Geister|Zombiler~Zombies|Robotlar~Roboter|Ejderhalar~Drachen
2|SAP hangi ülkenin yazılım şirketidir?|Aus welchem Land kommt der Softwarekonzern SAP?|Almanya~Deutschland|Hollanda~Niederlande|İsviçre~Schweiz|ABD~USA
3|MP3 biçiminin geliştirilmesinde öne çıkan enstitü hangisidir?|Welches Institut war maßgeblich an MP3 beteiligt?|Fraunhofer|Max Planck|MIT|CERN
2|GPS konumu bulmak için neyi kullanır?|Womit bestimmt GPS die Position?|Uyduları~Mit Satelliten|Denizaltı kablolarını~Mit Seekabeln|Yıldızları~Mit Sternen|Rüzgarı~Mit Wind

# lan
1|Dünyada anadili olarak en çok konuşulan dil hangisidir?|Welche Sprache hat die meisten Muttersprachler?|Mandarin Çincesi~Mandarin|İngilizce~Englisch|İspanyolca~Spanisch|Hintçe~Hindi
1|"Merci" hangi dilde teşekkürdür?|In welcher Sprache sagt man merci für danke?|Fransızca~Französisch|İtalyanca~Italienisch|Portekizce~Portugiesisch|Lehçe~Polnisch
2|Almanca "Handschuh" sözcüğü kelimesi kelimesine ne demektir?|Was heißt das türkische Wort eldiven auf Deutsch?|El ayakkabısı~Handschuh|El çantası~Handtasche|El feneri~Taschenlampe|El sıkışma~Händedruck
2|Türkçe "yakamoz" neyi anlatır?|Was beschreibt das türkische Wort yakamoz?|Suda parlayan ışığı~Das Leuchten auf dem Wasser|Sabah sisini~Morgennebel|Yaz yağmurunu~Sommerregen|Kuş sürüsünü~Einen Vogelschwarm|2007'de Almanya'daki bir yarışmada dünyanın en güzel sözcüğü seçildi.|2007 wurde es bei einem Wettbewerb in Deutschland zum schönsten Wort der Welt gewählt.
2|Türk alfabesinde kaç harf vardır?|Wie viele Buchstaben hat das türkische Alphabet?|29|26|28|31
2|Almancaya özgü ß harfinin adı nedir?|Wie heißt der Buchstabe ß noch?|Eszett|Umlaut|Ypsilon|Digamma
2|Brezilya'da hangi dil konuşulur?|Welche Sprache spricht man in Brasilien?|Portekizce~Portugiesisch|İspanyolca~Spanisch|Brezilyaca~Brasilianisch|Fransızca~Französisch
2|"Yoğurt" sözcüğü dünyaya hangi dilden yayıldı?|Aus welcher Sprache stammt das Wort Joghurt?|Türkçe~Türkisch|Yunanca~Griechisch|Bulgarca~Bulgarisch|Arapça~Arabisch
2|Almanca "Dolmetscher" sözcüğünün kökeniyle ilişkili Türkçe sözcük hangisidir?|Mit welchem türkischen Wort ist Dolmetscher verwandt?|Dilmaç~dilmaç|Dolmuş~dolmuş|Dolma~dolma|Demirci~demirci|Dilmaç eski Türkçede çevirmen demektir.|Dilmaç ist ein altes türkisches Wort für Übersetzer.
2|Düz ve ters okunduğunda aynı olan sözcüğe ne denir?|Wie heißt ein Wort, das vorwärts und rückwärts gleich ist?|Palindrom|Anagram~Anagramm|Akronim~Akronym|Sinonim~Synonym
1|Hangisi bir palindromdur?|Welches Wort ist ein Palindrom?|kayak~Rentner|kitap~Lehrer|araba~Garten|deniz~Fenster
2|"Schadenfreude" ne demektir?|Was bedeutet Schadenfreude?|Başkasının derdine sevinmek~Freude am Pech anderer|Yolculuk özlemi~Sehnsucht nach der Ferne|Orman yalnızlığı~Einsamkeit im Wald|Baş ağrısı~Kopfschmerzen|İngilizce dahil birçok dile olduğu gibi geçmiştir.|Das Wort wurde unverändert ins Englische übernommen.
2|"Fernweh" hangi duyguyu anlatır?|Was ist Fernweh?|Uzaklara özlem~Sehnsucht nach der Ferne|Ev özlemi~Sehnsucht nach zu Hause|Göz ağrısı~Schmerz in den Augen|Uçuş korkusu~Angst vorm Fliegen
3|Esperanto'yu kim yarattı?|Wer schuf die Sprache Esperanto?|L. L. Zamenhof|J. R. R. Tolkien|Noam Chomsky|Konrad Duden
2|Türkçe "etekleri zil çalmak" deyimi ne anlatır?|Was bedeutet die türkische Redewendung, jemandem klingeln die Rockschöße?|Çok sevinmek~Sich riesig freuen|Çok korkmak~Große Angst haben|Geç kalmak~Zu spät kommen|Üşümek~Frieren
2|Almanca "Tomaten auf den Augen haben" deyimi ne demektir?|Was heißt Tomaten auf den Augen haben?|Göz önündekini görmemek~Etwas Offensichtliches übersehen|Çok utanmak~Sich schämen|Aç olmak~Hungrig sein|Uykulu olmak~Müde sein
2|"Ich verstehe nur Bahnhof" ne demektir?|Was meint man mit Ich verstehe nur Bahnhof?|Hiçbir şey anlamıyorum~Ich verstehe gar nichts|Treni kaçırdım~Ich habe den Zug verpasst|Gara gidiyorum~Ich gehe zum Bahnhof|Yolculuğu severim~Ich reise gern
3|Hangi dilin yakın akrabası yoktur?|Welche Sprache gilt als isoliert, ohne Verwandte?|Baskça~Baskisch|Katalanca~Katalanisch|Galce~Walisisch|Flamanca~Flämisch
2|Rusça hangi alfabeyle yazılır?|Mit welchem Alphabet schreibt man Russisch?|Kiril~Kyrillisch|Latin~Lateinisch|Yunan~Griechisch|Glagolitik~Glagolitisch
2|"Dolmuş" sözcüğü hangi fiilden gelir?|Was bedeutet dolmuş, der Name des türkischen Sammeltaxis, wörtlich?|Dolmak~Gefüllt|Dönmek~Gedreht|Durmak~Angehalten|Dolaşmak~Gewandert
3|Finlandiya'nın kendi dilindeki adı nedir?|Wie heißt Finnland auf Finnisch?|Suomi|Norge|Sverige|Eesti

# trd
1|Türkiye'nin başkenti neresidir?|Was ist die Hauptstadt der Türkei?|Ankara|İstanbul~Istanbul|İzmir|Bursa
1|Almanya kaç eyaletten oluşur?|Wie viele Bundesländer hat Deutschland?|16|12|14|18
1|Türkiye kaç ilden oluşur?|Wie viele Provinzen hat die Türkei?|81|67|76|90
1|Türkiye Cumhuriyeti hangi yıl kuruldu?|In welchem Jahr wurde die Republik Türkei gegründet?|1923|1919|1920|1938
2|Alman Birliği Günü ne zaman kutlanır?|Wann ist der Tag der Deutschen Einheit?|3 Ekim~3. Oktober|9 Kasım~9. November|1 Mayıs~1. Mai|23 Mayıs~23. Mai
2|Türkiye'nin en büyük gölü hangisidir?|Welcher ist der größte See der Türkei?|Van Gölü~Vansee|Tuz Gölü~Tuz Gölü (Salzsee)|Beyşehir Gölü~Beyşehir-See|Eğirdir Gölü~Eğirdir-See
2|Türkiye'nin en yüksek dağı hangisidir?|Welcher ist der höchste Berg der Türkei?|Ağrı Dağı~Ararat|Erciyes|Uludağ|Süphan
2|Almanya'nın en yüksek dağı hangisidir?|Welcher ist der höchste Berg Deutschlands?|Zugspitze|Watzmann|Brocken|Feldberg|2.962 metredir ve Avusturya sınırındadır.|Sie ist 2.962 Meter hoch und liegt an der Grenze zu Österreich.
2|Almanya ile Türkiye arasındaki işçi alımı anlaşması hangi yıl imzalandı?|Wann wurde das Anwerbeabkommen zwischen Deutschland und der Türkei geschlossen?|1961|1955|1970|1983|30 Ekim 1961'de Bad Godesberg'de imzalandı.|Es wurde am 30. Oktober 1961 in Bad Godesberg unterzeichnet.
2|Kapadokya'nın ünlü kaya oluşumlarına ne denir?|Wie heißen die berühmten Felsformen in Kappadokien?|Peribacaları~Feenkamine|Dev mantarları~Riesenpilze|Taş askerler~Steinsoldaten|Ay kuleleri~Mondtürme
1|Oktoberfest hangi şehirde yapılır?|In welcher Stadt findet das Oktoberfest statt?|Münih~München|Berlin|Köln|Stuttgart|Adına rağmen çoğunlukla eylülde başlar.|Trotz des Namens beginnt es im September.
2|Neuschwanstein Şatosu hangi eyalettedir?|In welchem Bundesland steht Schloss Neuschwanstein?|Bavyera~Bayern|Hessen|Saksonya~Sachsen|Baden-Württemberg
2|BioNTech'i kuran çift kimlerdir?|Welches Ehepaar gründete BioNTech mit?|Özlem Türeci ve Uğur Şahin~Özlem Türeci und Uğur Şahin|Marie ve Pierre Curie~Marie und Pierre Curie|Aylin ve Can Yılmaz~Aylin und Can Yılmaz|Bertha ve Carl Benz~Bertha und Carl Benz|Şirketin merkezi Mainz'dadır.|Die Firma sitzt in Mainz, An der Goldgrube.
2|Göbeklitepe hangi ildedir?|In welcher Provinz liegt Göbekli Tepe?|Şanlıurfa|Gaziantep|Mardin|Diyarbakır|Yaklaşık 11.500 yıllıktır, piramitlerden çok daha eskidir.|Die Anlage ist rund 11.500 Jahre alt und damit viel älter als die Pyramiden.
2|Almanya'nın nüfusu en fazla olan eyaleti hangisidir?|Welches Bundesland hat die meisten Einwohner?|Kuzey Ren-Vestfalya~Nordrhein-Westfalen|Bavyera~Bayern|Berlin|Aşağı Saksonya~Niedersachsen
2|Pamukkale'nin beyaz terasları neyden oluşur?|Woraus bestehen die weißen Terrassen von Pamukkale?|Kireçten (traverten)~Aus Kalk (Travertin)|Tuzdan~Aus Salz|Kardan~Aus Schnee|Mermerden~Aus Marmor
3|Almanya Federal Cumhuriyeti'nin ilk başbakanı kimdir?|Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Willy Brandt|Ludwig Erhard|Helmut Schmidt
2|Brandenburg Kapısı'nın üstünde ne vardır?|Was steht oben auf dem Brandenburger Tor?|Dört atlı araba~Eine Quadriga|Kartal~Ein Adler|Aslan~Ein Löwe|Saat~Eine Uhr
2|Türkiye'nin plaka kodu 34 olan ili hangisidir?|Welche türkische Stadt hat das Kennzeichen 34?|İstanbul~Istanbul|Ankara|İzmir|Antalya
2|Almanya'da B plaka kodu hangi şehrindir?|Welche Stadt hat das Autokennzeichen B?|Berlin|Bremen|Bonn|Bochum
3|Nasreddin Hoca'nın türbesi hangi ilçededir?|In welcher Stadt liegt das Grab von Nasreddin Hodscha?|Akşehir|Sivrihisar|Beypazarı|Safranbolu
2|Köln Katedrali'nin yapımı ne kadar sürdü?|Wie lange dauerte es vom Baubeginn bis zur Fertigstellung des Kölner Doms?|600 yıldan fazla~Über 600 Jahre|30 yıl~30 Jahre|100 yıl~100 Jahre|10 yıl~10 Jahre|1248'de başladı, 1880'de bitti.|Begonnen wurde 1248, fertig war er 1880.
`;
