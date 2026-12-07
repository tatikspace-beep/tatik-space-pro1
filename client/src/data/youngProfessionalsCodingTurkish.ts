import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_TR: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "5–7 yaş · Ok Robotu",
      goal: "Sıralar ve talimatlar",
      task: "4 × 4'lük bir ızgara çizin. Robotunuz olarak bir oyuncak ve hedef olarak başka bir oyuncak seçin. İleriye gidin, sağa dönün ve sol okları çevirin, ardından bir rota oluşturup test edin.",
      hint: "Her seferinde bir talimat verin. Robot yanlış yöne giderse sadece bir oku değiştirin.",
    },
    {
      title: "5–7 yaş · Zemin Lav",
      goal: "Planlama ve hata ayıklama",
      task: "Lav karelerinin bulunduğu ızgaraya bakın. Yıldıza güvenli bir rota programlayın, ardından başka bir sıra deneyin ve onu lavlara dokunmadan düzeltin.",
      hint: "Sol kenarı yukarıya doğru takip edin, ardından üst kenar boyunca geçin.",
    },
    {
      title: "5–7 yaş · Üç Komutta Bir Hikaye",
      goal: "Eylem sırası",
      task: "Bir karakter seçin ve başında, ortasında ve sonunda ne olacağını söyleyin. Üç eylemi çizimlerle veya ScratchJr bloklarıyla gösterin.",
      hint: "Bir eylemi hareket ettirin ve hikayenin nasıl değiştiğini kontrol edin.",
    },
    {
      title: "5–7 yaş · Karakter Hareketleri",
      goal: "Olayları ve hareketi başlatın",
      task: "ScratchJr'da bir arka plan ve karakter seçin. Karakteri bir nesnenin yakınına getirmek için bir başlangıç bloğu ve hareket blokları ekleyin.",
      hint: "Birkaç adımla başlayın ve karakterin nerede bittiğini kontrol edin.",
    },
    {
      title: "5–7 yaş · Dansı Tekrarla",
      goal: "Tekrarlama",
      task: "İki farklı hareketle bir dans yaratın. Diziyi üç kez çalıştırmak için Tekrarla bloğunu kullanın, ardından bunu döngüsüz sürümle karşılaştırın.",
      hint: "Repeat bloğunun içine yalnızca tekrarlamak istediğiniz hareketleri koyun.",
    },
    {
      title: "5–7 yaş · Kaplumbağa Yarışı",
      goal: "Parametrelerin karşılaştırılması",
      task: "İki karakter seçin ve kısa bir yarış ayarlayın. Her birinin ne kadar uzağa gideceğini değiştirin ve hangisinin önce varacağını görün.",
      hint: "Etkisini görebilmek için her seferinde bir sayıyı değiştirin.",
    },
    {
      title: "5–7 yaş · Büyük, Küçük, Görünmez",
      goal: "Görünüm ve sıra",
      task: "Bir karakterin boyutunu değiştirin: küçük, sonra büyük, sonra tekrar küçük. Eylemler arasına bir duraklama ekleyin.",
      hint: "Her seferinde dizinin baştan başlayıp başlamadığını kontrol edin.",
    },
    {
      title: "5–7 yaş · Ses Yıldızları",
      goal: "Dokunma etkinlikleri",
      task: "Sahneye üç yıldız ekleyin. Her birini bir dokunuşa farklı bir ses veya hareketle tepki verecek şekilde programlayın.",
      hint: "Hepsini birlikte test etmeden önce her yıldızı tek başına test edin.",
    },
    {
      title: "5–7 yaş · Uzayda Bir Buluşma",
      goal: "Olaylar ve etkileşim",
      task: "Bir roketi bir gezegene doğru hareket ettirin. İki karakter buluştuğunda gezegeni döndürün veya bir mesaj gösterin.",
      hint: "Önce toplantının çalışmasını sağlayın, ardından efekti ekleyin.",
    },
    {
      title: "5–7 yaş · Renk Mesajı",
      goal: "Karakterler arasındaki iletişim",
      task: "Bir karakterin renkli bir mesaj göndermesini sağlayın ve mesajı aldığında tepki verecek ikinci bir karakter programlayın.",
      hint: "Gönderme ve alma blokları aynı rengi kullanmalıdır.",
    },
    {
      title: "5–7 yaş · Bir Kapı, İki Sahne",
      goal: "Hikaye dizisi",
      task: "İki sayfa oluşturun. İlkinde karakter bir kapıya ulaşır. İkincisinde karakter yeni bir odaya girer ve merhaba der.",
      hint: "Hikaye ikinci sayfaya geçmeden önce ne olması gerektiğine karar verin.",
    },
    {
      title: "5–7 yaş · Karakterin Sesi",
      goal: "Ses ve hikaye anlatımı",
      task: "Bir karakter için kısa bir satır kaydedin ve bunu hikayeye doğru zamanda ekleyin. Bir yetişkinden mikrofon izinleri konusunda yardım isteyin.",
      hint: "Basit bir satır kaydedin; Tam adı veya kişisel bilgiyi söyleme.",
    },
    {
      title: "5–7 yaş · Hareket Halinde Balık",
      goal: "Sürekli döngüler",
      task: "Bir diziyi tekrarlayarak hareket eden iki balığın bulunduğu bir akvaryum oluşturun. Sahneyi durdurmanın veya yeniden başlatmanın basit bir yolunu ekleyin.",
      hint: "Sonsuz döngüyü yalnızca devam etmesi gereken bir eylem için kullanın.",
    },
    {
      title: "5–7 yaş · Dostça Labirent",
      goal: "Hassasiyet ve hata ayıklama",
      task: "Birkaç yolu olan bir labirent çizin. Karakteri çıkışa ulaşacak şekilde programlayın, rotayı test edin ve duvara çarpmasını sağlayacak adımları düzeltin.",
      hint: "Sıkışırsa son doğru noktaya dönün ve sonraki komutu değiştirin.",
    },
    {
      title: "5–7 yaş · Yıldızı Yakala",
      goal: "Bir oyun kuralı tasarlama",
      task: "Basit bir oyun yapın: karakter bir yıldıza doğru hareket eder ve ona dokunduğunda kutlama yapar. Kuralı birden fazla test edin.",
      hint: "Her seferinde tek bir kural oluşturun: Hareket, ardından yıldızla buluşma, ardından kutlama.",
    },
    {
      title: "5–7 yaş · Project: Oyunum",
      goal: "Tasarım ve test",
      task: "Bir kahraman, bir hedef ve iki nesne içeren bir oyun ekranı çizin. Sahneyi oluşturun, oynamayı deneyin ve bir yetişkine nasıl kazanılacağını açıklayın.",
      hint: "Küçük çocuklar bu aktiviteyi bir yetişkinle birlikte yapmalıdır.",
    },
  ],
  "8-10": [
    {
      title: "8–10 yaş · Koordinatları keşfedin",
      goal: "X ve Y koordinatları",
      task: "Scratch'te bir hareketli grafik oluşturun ve koordinatları kullanarak onu ortaya ve ardından dört köşenin her birine yerleştirin. Her konumu etiketleyin.",
      hint: "Her seferinde bir koordinatı değiştirin ve karakterin hangi yöne hareket ettiğine dikkat edin.",
    },
    {
      title: "8–10 yaş · Pürüzsüz Bir Animasyon",
      goal: "Döngüler ve kostümler",
      task: "Bir döngü içinde iki karakter kostümü arasında geçiş yapın ve kısa bir bekleme süresi ekleyin. Hareket doğal görünene kadar zamanlamayı ayarlayın.",
      hint: "Bekleme olmadan döngü. 'i göremeyecek kadar hızlı çalışabilir",
    },
    {
      title: "8–10 yaş · Klavye Kontrolleri",
      goal: "Olaylar ve girdi",
      task: "Ok tuşlarıyla kontrol edilen bir karakter oluşturun. Ekrandan çıkamayacak şekilde sınırlar ekleyin.",
      hint: "Önce bir yönü test edin, ardından aynı fikri diğerleri için kullanın.",
    },
    {
      title: "8–10 yaş · Görünmez Duvar",
      goal: "Koşullar",
      task: "Renkli bir labirent çizin. Karakter bir duvara dokunursa onu önceki noktaya veya başlangıç noktasına geri gönderin.",
      hint: "Labirentin tamamını bitirmeden önce çarpışma kontrolünü test edin.",
    },
    {
      title: "8–10 yaş · Efekt Düğmesi",
      goal: "Olaylar ve görünüm",
      task: "Tıklandığında karakterin rengini ve boyutunu değiştiren bir düğme ekleyin. Orijinal görünümü geri getiren ikinci bir tıklama ekleyin.",
      hint: "Proje başladığında efektleri sıfırlayın.",
    },
    {
      title: "8–10 yaş · Karakter Bir Soru Sorar",
      goal: "Giriş ve yanıtlar",
      task: "Karaktere birisinin en çok hangi hayvanı sevdiğini sormasını sağlayın ve cevabı bir cümle oluşturmak için kullanın. Test için uydurma cevapları kullanın.",
      hint: "Gerçek isimleri, iletişim bilgilerini veya kişisel bilgileri toplamayın.",
    },
    {
      title: "8–10 yaş · Apple için puanlar",
      goal: "Değişkenler",
      task: "Skor adında, sıfırdan başlayan ve oyuncu bir elmaya dokunduğunda artan bir değişken oluşturun. Skor beşe ulaştığında bir bitiş ekranı ekleyin.",
      hint: "Oyun yeniden başlatıldığında skoru sıfırlayın.",
    },
    {
      title: "8–10 yaş · Oyun Zamanlayıcısı",
      goal: "Zaman ve koşullar",
      task: "30 saniyelik geri sayım ekleyin. Süre dolduğunda hareketi durdurun ve skoru gösterin.",
      hint: "Zamanlayıcıyı yalnızca bitiş mesajı göründüğünde değil, başlangıçtan başlatın.",
    },
    {
      title: "8–10 yaş · Düşen Klonlar",
      goal: "Tekrarlama ve nesneler",
      task: "Üst kısımdan küçük yıldızların kopyalarının düzenli aralıklarla görünmesini sağlayın. Aşağıya ulaştığında her yıldızı silin.",
      hint: "Oyunu doldurmamaları için artık görünmeyen kopyaları kaldırın.",
    },
    {
      title: "8–10 yaş · İki Sorulu Test",
      goal: "Mesajlar ve koşullar",
      task: "İki çoktan seçmeli soru içeren bir test oluşturun. Doğru veya yanlış seçim için farklı bir yanıt gösterin ve puanı güncelleyin.",
      hint: "Soruları hazırlayın ve oyuncudan kişisel bilgi istemeyin.",
    },
    {
      title: "8–10 yaş · Spritelar Arasındaki Mesajlar",
      goal: "Etkinlikleri koordine etmek",
      task: "Bir karakterin hedefe ulaştığında mesaj göndermesini sağlayın; başka bir karakterin bir cümle göstererek tepki vermesi gerekir.",
      hint: "Anlaşılır mesaj adları kullanın ve gönderme ve alma işlemlerinin eşleşip eşleşmediğini kontrol edin.",
    },
    {
      title: "8–10 yaş · Doğru Zamanda Bir Ses",
      goal: "Olaylar ve sıra",
      task: "Başlangıçta bir ses ve oyun tamamlandığında bir ses ekleyin ancak hareket sırasında ses yok. Olayların ayrı olup olmadığını kontrol edin.",
      hint: "Uygulama kitaplığındaki sesleri veya bir yetişkin tarafından onaylanan kayıtları kullanın.",
    },
    {
      title: "8–10 yaş · Seviye Labirenti",
      goal: "Modüler tasarım",
      task: "Zorlaşan iki seviye oluşturun. Oyuncu ilk çıkışa ulaştığında ikinci seviyeye geçin.",
      hint: "Her seviyede karakteri başlangıç konumuna döndürün.",
    },
    {
      title: "8–10 yaş · Hata Dedektifi",
      goal: "Hata ayıklama",
      task: "Küçük bir projeyi çoğaltın ve iki kat artan puan gibi zararsız bir hata ekleyin. Buna neden olan bloğu bulun ve düzeltin.",
      hint: "Olanları izleyin, tahminde bulunun ve tek seferde bir değişikliği test edin.",
    },
    {
      title: "8–10 yaş · Project: Nesneleri Yakala",
      goal: "Kavramları birleştirmek",
      task: "Kontroller, toplanabilir nesneler, puan ve bitiş koşuluyla bir oyun oluşturun. Kuralları yazın ve birinden bunu test etmesini isteyin.",
      hint: "İlk önce en basit çalışan oyunu yapın; Kurallar işe yaradıktan sonra efektler ekleyin.",
    },
    {
      title: "8–10 yaş · Project: Sürüm 2",
      goal: "Test etme ve iyileştirme",
      task: "Bir test cihazından oyunu denemesini isteyin. Bir sorunu not edin, düzeltin ve ilk sürümü güncellenmiş sürümle karşılaştırın.",
      hint: "Oyun hakkında geri bildirim isteyin; testçinin kişisel bilgilerini toplamaz.",
    },
  ],
  "11-13": [
    {
      title: "11–13 yaş · Giriş ve Çıkış",
      goal: "Değişkenler ve dönüşümler",
      task: "Bir sayı isteyen ve değerini iki ve üç katına çıkaran bir Python programı yazın. Sayısal girişi yönetin ve geçersiz bir girişi de deneyin.",
      hint: "input(), text: değerini döndürür, değeri dönüştürür ve ValueError. 'i işler",
    },
    {
      title: "11–13 yaş · Birim Dönüştürücü",
      goal: "Operatörler ve işlevler",
      task: "Kilometreyi metreye, dakikaları saniyeye dönüştürmek için bir işlev oluşturun. Beklenen sonuçları içeren üç test ekleyin.",
      hint: "Her işleve açıklayıcı bir ad verin ve sonucunu döndürün.",
    },
    {
      title: "11–13 yaş · Kaplumbağa: Çokgenler",
      goal: "Döngüler ve açılar",
      task: "Üçgen, kare ve altıgen çizmek için kaplumbağa ve for döngüsünü kullanın. Kenar sayısını alan bir işlevi yeniden kullanın.",
      hint: "Dış açı 360 derecenin kenar sayısına bölümüdür.",
    },
    {
      title: "11–13 yaş · Hazırlanmış Bir Alışveriş Listesi",
      goal: "Listeler ve indeksleme",
      task: "Beş hazır ürünün bir listesini oluşturun. Bir öğe ekleyin, birini kaldırın ve ilk ve son öğeleri yazdırın.",
      hint: "Bir index. kullanmadan önce liste uzunluğunu kontrol edin",
    },
    {
      title: "11–13 yaş · Sayıyı tahmin et",
      goal: "Döngüler ve koşullar",
      task: "1'den 20'ye kadar rastgele bir sayı oluşturun ve kullanıcı bu sayıyı elde edene kadar tahmin istemeye devam edin. Her tahminin çok yüksek mi yoksa çok düşük mü olduğunu söyleyin.",
      hint: "Tahmin sayısını sınırlayın ve anlaşılır bir çıkış mesajı kullanın.",
    },
    {
      title: "11–13 yaş · Taş, Kağıt, Makas",
      goal: "Seçimler ve mantık",
      task: "Kullanıcının bir hamle seçmesine, bilgisayarın hamlesini oluşturmasına ve beraberlik mi yoksa kimin kazanacağına karar vermesine izin verin. Her kombinasyonu test edin.",
      hint: "Önce eşitliği kontrol edin, ardından üç kazanma koşulunu ele alın.",
    },
    {
      title: "11–13 yaş · Bir Sayma Fonksiyonu",
      goal: "İşlevler ve toplama",
      task: "Sayıların bir listesini alan ve minimum, maksimum ve ortalamayı döndüren bir fonksiyon yazın. Boş listeleri ve ondalık değerleri kontrol edin.",
      hint: "Liste boşken sıfıra bölmeyin.",
    },
    {
      title: "11–13 yaş · Puan Sözlüğü",
      goal: "Sözlükler ve güncellemeler",
      task: "Oluşturulan takım adlarından ve puanlarından oluşan bir sözlük oluşturun. Bir puanı güncelleyin ve en çok puana sahip takımı yazdırın.",
      hint: "Sınıf arkadaşlarınızın adlarını değil, kurgusal adları kullanın.",
    },
    {
      title: "11–13 yaş · Bir Öğe Ara",
      goal: "Doğrusal arama",
      task: "Listedeki bir değeri arayan ve konumunu veya bulunamadı mesajını döndüren bir fonksiyon yazın. İlk öğeyi, son öğeyi ve eksik değeri test edin.",
      hint: "it. yazmadan önce işlevin neyi döndürmesi gerektiğine karar verin",
    },
    {
      title: "11–13 yaş · Sıralamasız Sırala()",
      goal: "Sıralama algoritmaları",
      task: "Seçtiğiniz basit bir sıralama yöntemini kullanarak kısa bir sayı listesini sıralayın. Nasıl değiştiğini görmek için her adımdan sonra listeyi yazdırın.",
      hint: "Yalnızca birkaç değer kullanın ve algoritmanın kuralını yazın.",
    },
    {
      title: "11–13 yaş · CSV'yi okuyun",
      goal: "Dosyalar ve yapılandırılmış satırlar",
      task: "Hazır kitap verileriyle elle bir CSV oluşturun. Python'un csv modülüyle satırlarını okuyun ve her başlığı ve sayfa sayısını yazdırın. Kişisel verileri kullanmayın.",
      hint: 'Metni elle bölmek yerine newline="" ve csv modülünü kullanın.',
    },
    {
      title: "11–13 yaş · Küçük Bir Test",
      goal: "Veri yapıları ve puanlama",
      task: "Üç soruyu bir sözlük listesine kaydedin, seçenekleri gösterin ve son puanı hesaplayın. Doğru cevap için bir açıklama ekleyin.",
      hint: "Soru metnini, seçenekleri ve beklenen yanıtı ayrı tutun.",
    },
    {
      title: "11–13 yaş · Bir Hipotezle Hata Ayıklama",
      goal: "Test etme ve hata ayıklama",
      task: "Ortalama hesaplayan bir fonksiyon için üç basit test yazın. Kasıtlı olarak bir uç durum hatası ekleyin ve ardından test mesajını kullanarak bunu düzeltin.",
      hint: "Hatayı mümkün olan en küçük örnekle yeniden üretin.",
    },
    {
      title: "11–13 yaş · Kelime Sayacı",
      goal: "Dizeler ve sözlükler",
      task: "Uydurulmuş bir cümleyi analiz edin, büyük harf kullanımını ve noktalama işaretlerini normalleştirin ve her kelimenin ne sıklıkta göründüğünü sayın.",
      hint: "Özel metin girmeyin veya başka birinin mesajlarını kopyalamayın.",
    },
    {
      title: "11–13 yaş · Project: Yolunu Seç Macerası",
      goal: "Bir programı birleştirme",
      task: "Üç seçenek, bir envanter ve en az iki son içeren bir metin hikayesi oluşturun. Kodlamadan önce seçim şemasını çizin.",
      hint: "Sahneler için küçük işlevler kullanın ve her seçimin bir sona ulaşıp ulaşamayacağını kontrol edin.",
    },
    {
      title: "11–13 yaş · Project: Kodu İyileştirin",
      goal: "Yeniden düzenleme ve sunum",
      task: "Macerayı işlevler halinde düzenleyin, talimatlar ekleyin ve her yolu test edin. Bir tasarım seçeneği ve düzelttiğiniz bir hatayı sunun.",
      hint: "Code. 'i değiştirmeden önce çalışan bir kopyasını saklayın",
    },
  ],
  "14-17": [
    {
      title: "14–17 yaş · Python: Türleri ve Dönüşümleri",
      goal: "Türler, giriş ve doğrulama",
      task: "Ölçüm birimlerini dönüştüren bir komut satırı aracı yazın. Sayısal olmayan ve aralık dışı girişi doğrulayın; dönüştürme mantığını ve arayüzü işlevlere ayırın.",
      hint: "Dönüştürme fonksiyonları saf olmalı ve bağımsız testlere sahip olmalıdır.",
    },
    {
      title: "14–17 yaş · Sözleşmeli İşlevler",
      goal: "Arayüzler ve testler",
      task: "Ortalamayı ve medyanı hesaplamak için işlevleri uygulayın. Boş giriş, ondalık sayılar ve geçersiz değerler için davranışı tanımlayın, ardından birim testleri ekleyin.",
      hint: "Ön koşulları, dönüş türlerini ve olası istisnaları açıkça belirtin.",
    },
    {
      title: "14–17 yaş · Koleksiyonlar ve Karmaşıklık",
      goal: "Listeler, tuple'lar ve sözlükler",
      task: "Aynı sayma problemini bir liste ve sözlükle çözün. Giderek daha büyük sentetik veri kümeleri kullanarak okunabilirliği ve gereken çalışmayı karşılaştırın.",
      hint: "Programın en sık gerçekleştirdiği işlemlere göre bir veri yapısı seçin.",
    },
    {
      title: "14–17 yaş · Metin Ayrıştırıcı",
      goal: "Dizeler ve güvenilmeyen giriş",
      task: "Tanımladığınız formatta satırlar için bir ayrıştırıcı oluşturun. Tüm programı durdurmadan eksik satırları, boşlukları ve beklenmeyen ayırıcıları ele alın.",
      hint: "Kullanmadan önce her alanı doğrulayın ve anlaşılır hatalar döndürün.",
    },
    {
      title: "14–17 yaş · Ara ve Sırala",
      goal: "Algoritmalar ve karmaşıklık",
      task: "Sıralanmış veriler üzerinde doğrusal ve ikili arama uygulayın. Boş girişi, eksik değerleri ve kopyaları kontrol edin; karşılaştırma sayısını karşılaştırın.",
      hint: "İkili arama, önce verilerin sıralanmasını gerektirir.",
    },
    {
      title: "14–17 yaş · CSV Okuma ve Yazma",
      goal: "Sağlam dosya G/Ç",
      task: "Sentetik bir CSV okuyun, başlıklarını ve değerlerini doğrulayın, bir özet hesaplayın ve bunu yeni bir dosyaya yazın. Orijinalin üzerine yazmayın.",
      hint: "Pathlib ve csv'yi kullanın; eksik dosyaları ve hatalı biçimlendirilmiş satırları yönetin.",
    },
    {
      title: "14–17 yaş · Hataları Açıkça Ele Alın",
      goal: "İstisnalar ve günlük kaydı",
      task: "Eksik bir dosyayı, geçersiz bir biçimi ve geçersiz girişi açıkça ele alın. Beklenmedik istisnaları gizlemeden yararlı bir mesaj günlüğe kaydedin.",
      hint: "Her hatayı başarıya dönüştüren geniş bir hariç tutma bloğu kullanmayın.",
    },
    {
      title: "14–17 yaş · Modüller ve Paketler",
      goal: "Düzenleme kodu",
      task: "Küçük bir programı mantık, G/Ç ve komut satırı arayüzü için modüllere ayırın. Bir giriş noktası tanımlayın ve proje klasöründen içe aktarmaları kontrol edin.",
      hint: "İçe aktarma sırasında işlemleri çalıştırmaktan veya dosyaları okumaktan kaçının.",
    },
    {
      title: "14–17 yaş · Sorumlulukları olan Sınıflar",
      goal: "Temel nesne yönelimli programlama",
      task: "Kitap ve Katalog sınıflarıyla hayali bir kütüphane modelleyin. Arama ve ödünç alma ekleyin, ardından mevcut ve zaten ödünç alınmış kitapları test edin.",
      hint: "Nesneleri yalnızca durumu ve davranışı basitleştirdikleri zaman kullanın; dekoratif sınıflardan kaçının.",
    },
    {
      title: "14–17 yaş · Otomatik Testler",
      goal: "Birim testleri ve uç durumlar",
      task: "Veri normalleştirme işlevi için pytest testleri yazın. Her biri beklenen sonuca sahip geçerli, boş ve hatalı biçimlendirilmiş değerleri dahil edin.",
      hint: "Bir test, dahili ayrıntıları değil, gözlemlenebilir davranışı kontrol etmelidir.",
    },
    {
      title: "14–17 yaş · Genel API'yi Güvenle Kullanın",
      goal: "HTTP ve JSON",
      task: "Belgelenmiş bir genel uç noktayı arayın, durumu ve yanıt şemasını doğrulayın ve yalnızca kişisel olmayan alanları yazdırın. Hizmetin sınırlarını ve koşullarını takip edin.",
      hint: "Gizli anahtarları koda koymayın veya kişisel veriler göndermeyin; bir yetişkinin denetlemesini isteyin.",
    },
    {
      title: "14–17 yaş · Esnek İstekler",
      goal: "Zaman aşımları ve başarısız yanıtlar",
      task: "Öğrenen bir istemciye zaman aşımları, HTTP durum yönetimi ve alan doğrulama ekleyin. Boş bir yanıtı ve ulaşılamayan bir isteği test edin.",
      hint: "Sınır olmadan yeniden denemeyin veya ağ hatalarını göz ardı etmeyin.",
    },
    {
      title: "14–17 yaş · Parametreli SQL",
      goal: "Sorgular ve veri güvenliği",
      task: "Hazır verilerle yerel bir SQLite veritabanı oluşturun. Parametreleri kullanarak SELECT sorguları ve filtreler yazın, ardından sonuçları testlerle doğrulayın.",
      hint: "Bir kullanıcı. tarafından sağlanan değerleri birleştirerek sorgular oluşturmayın",
    },
    {
      title: "14–17 yaş · Küçük Bir Komut Satırı Aracı",
      goal: "Argümanlar ve kullanılabilirlik",
      task: "Analiz etmek için bir CSV yolunu ve bir sütunu kabul eden bir komut satırı aracı oluşturun. Yardımı gösterin, bağımsız değişkenleri doğrulayın ve uygun çıkış kodlarını döndürün.",
      hint: "Argparse ve kısa mesajları kullanın; tüm veri kümesini yazdırma.",
    },
    {
      title: "14–17 yaş · Project: Yerel Veri Analizörü",
      goal: "Uçtan uca tasarım",
      task: "Sentetik CSV okuyan, verileri doğrulayan, istatistikleri hesaplayan, sonuçları ve grafiği kaydeden bir araç oluşturun. Belge kurulumu ve sınırlamaları.",
      hint: "Girdiyi, hesaplamaları ve çıktıyı ayrı tutun ve dönüşümleri test edin.",
    },
    {
      title: "14–17 yaş · Project: Profesyonel İncelemesi",
      goal: "Kalite, dokümantasyon ve demo",
      task: "Projeyi inceleyin: bir README, uç durum testleri ve tekrarlanabilir bir örnek ekleyin. Teknik seçimlerinizi ve kalan bir sınırlamayı sunun.",
      hint: "Yalnızca kurgusal verileri veya doğrulanmış bir lisansa sahip genel verileri kullanın.",
    },
  ],
};
