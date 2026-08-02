// مصفوفة البيانات العقارية الشاملة المتوافقة مع كود العرض الخاص بكِ
const propertiesData = [
    {
        id: 1,
        title: "فيلا فاخرة في الحي الدبلوماسي",
        price: "4,500,000",
        type: "بيع",
        category: "فيلا",
        location: "الحي الدبلوماسي، الرياض",
        bedrooms: 5,
        bathrooms: 4,
        area: 450,
        description: "فيلا فاخرة بتصميم حديث في أحد أرقى أحياء الرياض. تتكون من 5 غرف نوم رئيسية، حديقة خاصة ومنطقة خارجية للجلوس، وتتميز بتشطيب فاخر وتصميم داخلي أنيق.",
        images: ["imgs/d1.png"]
    },
    {
        id: 2,
        title: "شقة أنيقة في النخيل",
        price: "8,500",
        type: "إيجار",
        category: "شقة",
        location: "حي النخيل، الرياض",
        bedrooms: 3,
        bathrooms: 2,
        area: 180,
        description: "شقة أنيقة بتصميم عصري في حي النخيل الراقي. تتكون من 3 غرف نوم، صالة معيشة واسعة، ومطبخ مفتوح مجهز بالكامل وشرفة مميزة.",
        images: ["imgs/s1.png"]
    },
    {
        id: 3,
        title: "قصر راقي في السفارات",
        price: "12,000,000",
        type: "بيع",
        category: "قصر",
        location: "حي السفارات، الرياض",
        bedrooms: 8,
        bathrooms: 6,
        area: 1200,
        description: "قصر ملكي فاخر بمساحة واسعة وتصميم متميز في حي السفارات، مجهز بمسابح وحدائق واسعة ومجالس مستقلة.",
        images: ["imgs/k1.png"]
    },
    {
        id: 4,
        title: "دوبلكس عصري في العليا",
        price: "6,500",
        type: "إيجار",
        category: "شقة",
        location: "حي العليا, الرياض",
        bedrooms: 4,
        bathrooms: 3,
        area: 280,
        description: "دوبلكس عصري في حي العليا بتتصميم داخلي متميز ومساحات مفتوحة يناسب العائلات الكبيرة.",
        images: ["imgs/db1.png"]
    },
    {
        id: 5,
        title: "شقة استثمارية في الريان",
        price: "2,800,000",
        type: "بيع",
        category: "شقة",
        location: "حي الريان، الرياض",
        bedrooms: 2,
        bathrooms: 2,
        area: 120,
        description: "شقة استثمارية ممتازة في حي الريان بمواصفات عالية وتشطيبات فاخرة، قريبة من كل الخدمات المرفقية.",
        images: ["imgs/sh1.png"]
    },
    {
        id: 6,
        title: "فيلا عائلية في الياسمين",
        price: "9,800",
        type: "إيجار",
        category: "فيلا",
        location: "حي الياسمين، الرياض",
        bedrooms: 6,
        bathrooms: 5,
        area: 550,
        description: "فيلا عائلية واسعة للإيجار في حي الياسمين تحتوي على حديقة واسعة وتصميم كلاسيكي رائع.",
        images: ["imgs/f1.png"]
    },
    {
        id: 7,
        title: "شقة مودرن مطلة على البحر",
        price: "12,000",
        type: "إيجار",
        category: "شقة",
        location: "حي الشاطئ، جدة",
        bedrooms: 3,
        bathrooms: 3,
        area: 210,
        description: "شقة فاخرة بإطلالة بنورامية كاملة على كورنيش جدة، تشطيب سوبر لوكس وتكييف مركزي بالكامل.",
        images: ["imgs/dbda774dd7fb23044dfdac62bd3a1d24.jpg"]
    },
    {
        id: 8,
        title: "فيلا مع مسبح خاص بالنعيم",
        price: "5,200,000",
        type: "بيع",
        category: "فيلا",
        location: "حي النعيم، جدة",
        bedrooms: 5,
        bathrooms: 5,
        area: 500,
        description: "فيلا مودرن للبيع تتوفر على مسبح ذكي، مصعد داخلي، موقف سيارات يتسع لسيارتين، وغرفة خادمة مستقلة.",
        images: ["imgs/2a8f764d4c1aa45c1f4fcf9dc9978373.jpg"]
    },
    {
        id: 9,
        title: "مكتب تجاري مميز على طريق الملك",
        price: "45,000",
        type: "إيجار",
        category: "مكتب",
        location: "طريق الملك عبد العزيز، جدة",
        bedrooms: 0,
        bathrooms: 2,
        area: 140,
        description: "مكتب إداري مجهز بالكامل للشركات في برج فخم، يحتوي على قاعة اجتماعات وإطلالة على المدينة.",
        images: ["imgs/3f7cdbfd9e449f555eb4ca611442f8e1.jpg"]
    },
    {
        id: 10,
        title: "محل تجاري بموقع حيوي ناصية",
        price: "85,000",
        type: "إيجار",
        category: "محل",
        location: "حي الحمدانية، جدة",
        bedrooms: 0,
        bathrooms: 1,
        area: 85,
        description: "محل تجاري للإيجار بموقع ممتاز على شارع رئيسي حيوي، واجهة زجاجية بالكامل وتجهيزات دفاع مدني.",
        images: ["imgs/66d042437014e0cd0826a239673e3893.jpg"]
    },
    {
        id: 11,
        title: "قصر تاريخي بتصميم أندلسي",
        price: "22,000,000",
        type: "بيع",
        category: "قصر",
        location: "حي المحمدية، جدة",
        bedrooms: 10,
        bathrooms: 9,
        area: 2500,
        description: "قصر فاخر مبني على طراز أندلسي راقٍ مع حدائق شاسعة وملاحق خارجية ومجلس يتسع لأكثر من 50 شخصاً.",
        images: ["imgs/4b5b27e509e3636b4d2b124ca7b7ee0a.jpg"]
    },
    {
        id: 12,
        title: "شقة استوديو أنيقة ومؤثثة",
        price: "4,000",
        type: "إيجار",
        category: "شقة",
        location: "حي الملقا، الرياض",
        bedrooms: 1,
        bathrooms: 1,
        area: 75,
        description: "شقة استوديو بنظام دخول ذكي، مؤثثة بالكامل بأثاث مودرن ممتاز، مثالية للموظفين أو حديثي الزواج.",
        images: ["imgs/10d2c688ada984565ae2493518f3f13d.jpg"]
    },
    {
        id: 13,
        title: "فيلا دبلكس متصلة بالملقا",
        price: "3,950,000",
        type: "بيع",
        category: "فيلا",
        location: "حي الملقا، الرياض",
        bedrooms: 4,
        bathrooms: 4,
        area: 320,
        description: "فيلا متصلة بتصميم استغلال مساحات ذكي، تكييف مخفي وضمانات ممتدة على السباكة والكهرباء والهيكل الإنشائي.",
        images: ["imgs/f856d8002f47a204a611215efbe9cc14.jpg"]
    },
    {
        id: 14,
        title: "محل تجاري في مول مفتوح",
        price: "1,500,000",
        type: "بيع",
        category: "محل",
        location: "حي النرجس، الرياض",
        bedrooms: 0,
        bathrooms: 1,
        area: 60,
        description: "فرصة استثمارية محل تجاري للبيع في مجمع (ستريب مول) شهير بنسبة تشغيل عالية وعائد استثماري ممتاز.",
        images: ["imgs/4acfc154302939b288f8d77ad2658aa6.jpg"]
    },
    {
        id: 15,
        title: "شقة واسعة قريبة من الحرم",
        price: "7,000",
        type: "إيجار",
        category: "شقة",
        location: "حي العزيزية، مكة المكرمة",
        bedrooms: 4,
        bathrooms: 3,
        area: 160,
        description: "شقة عائلية كبيرة للإيجار السنوي، تتميز بموقعها القريب من الحرم المكي ومحيطة بكل الخدمات التموينية.",
        images: ["imgs/hih5656koi.jpg"]
    },
    {
        id: 16,
        title: "فيلا ملكية قريبة من المشاعر",
        price: "6,800,000",
        type: "بيع",
        category: "فيلا",
        location: "حي العوالي، مكة المكرمة",
        bedrooms: 7,
        bathrooms: 6,
        area: 600,
        description: "فيلا فاخرة بحي العوالي الراقي واجهة حجر طبيعي، تتكون من دورين وملحق مع حوش واسع يتسع لثلاث سيارات.",
        images: ["imgs/2d263563660a2e11a4b0d6c83b860be3.jpg"]
    },
    {
        id: 17,
        title: "مكتب إداري للشركات الكبرى",
        price: "120,000",
        type: "إيجار",
        category: "مكتب",
        location: "طريق الملك فهد، الخبر",
        bedrooms: 0,
        bathrooms: 3,
        area: 300,
        description: "مكتب إداري بمساحة مفتوحة مرنة للتقسيم، نظام أمني وكاميرات مراقبة متكاملة ومواقف خاصة بالقبو.",
        images: ["imgs/36c87c7c2778ebb61673f24a87987ec9.jpg"]
    },
    {
        id: 18,
        title: "شقة عائلية بحي الحزام الذهبي",
        price: "5,500",
        type: "إيجار",
        category: "شقة",
        location: "الحزام الذهبي، الخبر",
        bedrooms: 3,
        bathrooms: 3,
        area: 190,
        description: "شقة أنيقة في مجمع سكني مغلق وهادئ يوفر خدمات صيانة ونظافة مستمرة، حراسة أمنية متوفرة 24 ساعة.",
        images: ["imgs/68dc184eb291f083a250b9a660a954b4.jpg"]
    },
    {
        id: 19,
        title: "فيلا مودرن في تلال الدوحة",
        price: "4,200,000",
        type: "بيع",
        category: "فيلا",
        location: "حي الدوحة، الظهران",
        bedrooms: 5,
        bathrooms: 5,
        area: 400,
        description: "فيلا مودرن مبنية بأساليب الكود السعودي الجديد، نوافذ دبل جلاس عازلة وحديقة خلفية لجلوس العائلة.",
        images: ["imgs/3380589d3796bf1a2dcbba9764ee94f0.jpg"]
    },
    {
        id: 20,
        title: "شقة فاخرة بإطلالة على البحيرة",
        price: "1,350,000",
        type: "بيع",
        category: "شقة",
        location: "حي الشاطئ، الدمام",
        bedrooms: 3,
        bathrooms: 2,
        area: 165,
        description: "شقة تمليك جديدة بتشطيبات الترا مودرن، تقع في واجهة الدمام البحرية وتتضمن مطبخ راكب بالكامل.",
        images: ["imgs/e519d4f2974aeb225c3f402c2b695e2e.jpg"]
    },
    {
        id: 21,
        title: "مكتب للشركات الناشئة",
        price: "20,000",
        type: "إيجار",
        category: "مكتب",
        location: "حي الفنار، الدمام",
        bedrooms: 0,
        bathrooms: 1,
        area: 70,
        description: "مكتب اقتصادي وممتاز مجهز بشبكات إنترنت سريعة وعداد كهرباء مستقل يناسب الأنشطة التجارية الجديدة.",
        images: ["imgs/f9bff85afbd0c96cf28129f092aa31ed.jpg"]
    },
    {
        id: 22,
        title: "قصر مميز على البحر مباشرة",
        price: "35,000,000",
        type: "بيع",
        category: "قصر",
        location: "كورنيش الخبر، الخبر",
        bedrooms: 12,
        bathrooms: 14,
        area: 4000,
        description: "قصر استثنائي بخصوصية تامة على شاطئ الخليج العربي مباشرة، يحتوي على مرسى لليخوت وملاحق ترفيهية ضخمة.",
        images: ["imgs/9eb935b90cd93fec1c2dbca91120c49e.jpg"]
    },
    {
        id: 23,
        title: "شقة قريبة من المسجد النبوي",
        price: "9,000",
        type: "إيجار",
        category: "شقة",
        location: "حي بضع، المدينة المنورة",
        bedrooms: 3,
        bathrooms: 2,
        area: 145,
        description: "شقة سكنية ممتازة في موقع هادئ واستراتيجي يبعد دقائق معدودة عن ساحات الحرم النبوي الشريف.",
        images: ["imgs/download.jpg"]
    },
    {
        id: 24,
        title: "فيلا مستقلة بتصميم كلاسيك",
        price: "2,900,000",
        type: "بيع",
        category: "فيلا",
        location: "حي الهجرة، المدينة المنورة",
        bedrooms: 5,
        bathrooms: 4,
        area: 380,
        description: "فيلا دورين بملحق علوي بتشطيب كلاسيكي نظيف، تقع في مربع سكني مأهول وراقي بالمدينة المنورة.",
        images: ["imgs/94c497e808a509e7cf4292ee9c9a11d9.jpg"]
    },
    {
        id: 25,
        title: "محل تجاري مساحة مزدوجة",
        price: "110,000",
        type: "إيجار",
        category: "محل",
        location: "حي سلطانة، المدينة المنورة",
        bedrooms: 0,
        bathrooms: 1,
        area: 150,
        description: "محل ميزانين (دورين) بمساحة ممتازة يصلح ليكون مطعم أو كافيه راقٍ في أكثر الشوارع الحيوية بالمدينة.",
        images: ["imgs/de3fe9c0c161b7edc3bf1f7f02404757.jpg"]
    },
    {
        id: 26,
        title: "شقة روف بساحة سطح خاصة",
        price: "1,100,000",
        type: "بيع",
        category: "شقة",
        location: "حي الياسمين، الرياض",
        bedrooms: 4,
        bathrooms: 3,
        area: 220,
        description: "شقة روف علوية فاخرة مع سطح واسع مجهز لجلسات الشواء الخرجية بنظام خصوصية عالي ومصعد خاص.",
        images: ["imgs/3b863dcc10ed91092059564cf7056e1d.jpg"]
    },
    {
        id: 27,
        title: "فيلا مودرن ذكية (Smart)",
        price: "6,200,000",
        type: "بيع",
        category: "فيلا",
        location: "حي حطين، الرياض",
        bedrooms: 5,
        bathrooms: 6,
        area: 420,
        description: "فيلا ذكية بالكامل يمكن التحكم بالإضاءة والتكييف والمسابح والأبواب عن بعد عبر الهاتف وأنظمة صوتية مدمجة.",
        images: ["imgs/8a7190a94a14bc4c9ca247241f41efbc.jpg"]
    },
    {
        id: 28,
        title: "مكتب إداري في برج ريزيدنس",
        price: "75,000",
        type: "إيجار",
        category: "مكتب",
        location: "حي الصحافة، الرياض",
        bedrooms: 0,
        bathrooms: 2,
        area: 120,
        description: "مكتب تجاري مميز في حي الصحافة المركز الإداري الجديد للرياض، مجهز بالكامل وجاهز للاستخدام الفوري.",
        images: ["imgs/9896d22036ffe9feb3db75fc1a305a92.jpg"]
    },
    {
        id: 29,
        title: "معرض تجاري ضخم (Showroom)",
        price: "350,000",
        type: "إيجار",
        category: "محل",
        location: "طريق خريص، الرياض",
        bedrooms: 0,
        bathrooms: 2,
        area: 500,
        description: "معرض تجاري بمساحة ضخمة جداً وارتفاع سقف دبل هيد، واجهة زجاجية كاملة على طريق خريص مباشرة، ممتاز للتوكيلات.",
        images: ["imgs/4d79a67e82d67ec266f00dce98057e8d.jpg"]
    },
    {
        id: 30,
        title: "شقة أرضية بحوش ومدخل خاص",
        price: "6,000",
        type: "إيجار",
        category: "شقة",
        location: "حي القرطبة، الرياض",
        bedrooms: 3,
        bathrooms: 2,
        area: 170,
        description: "شقة دور أرضي تتمتع بخصوصية تامة، لها مدخل كراج خاص مستقل وحوش جانبي مناسب للعائلات والأطفال.",
        images: ["imgs/54c4e317dac8c631c61c48dcf97c5c2c.jpg"]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const propertiesGrid = document.getElementById('allPropertiesGrid');
    const filterOptions = document.querySelectorAll('.filter-section .filter-option');
    const searchType = document.getElementById('searchType');
    const searchRooms = document.getElementById('searchRooms');
    const searchBtn = document.getElementById('searchBtn');

    // تحديد عناصر المودال لربط البيانات بها
    const modal = document.getElementById('propertyModal');
    const closeModalBtn = document.querySelector('.close-modal');

    // التأكد من أن شبكة العقارات موجودة في الصفحة
    if (!propertiesGrid) return;

    let currentPropertiesList = [...propertiesData];

    // دالة إنشاء كروت العقارات وعرضها في السيرفر/الصفحة
    function displayProperties(properties) {
        propertiesGrid.innerHTML = "";
        
        if (properties.length === 0) {
            propertiesGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666; font-size: 1.1rem;">
                    🔍 عذراً، لا توجد عقارات تطابق خيارات التصفية الحالية.
                </div>`;
            return;
        }

        properties.forEach((property) => {
            const card = document.createElement('div');
            card.className = 'property-card';
            
            // إضافة Event Listener للكارت بالكامل عشان يفتح المودال عند الضغط عليه
            card.addEventListener('click', () => openPropertyModal(property.id));
            
            card.innerHTML = `
                <div class="property-image">
                    <img src="${property.images[0]}" alt="${property.title}">
                    <span class="property-type ${property.type === 'بيع' ? 'sale' : 'rent'}">لل${property.type}</span>
                </div>
                <div class="property-details">
                    <h3>${property.title}</h3>
                    <div class="property-location">📍 ${property.location}</div>
                    <div class="property-features">
                        <span>🛏 ${property.bedrooms} غرف</span>
                        <span>📐 ${property.area} م²</span>
                    </div>
                    <div class="property-price">
                        <div class="price">${property.price} ر.س</div>
                        <button class="view-details">التفاصيل</button>
                    </div>
                </div>
            `;
            propertiesGrid.appendChild(card);
        });
    }

    // ================= دالة تشغيل المودال وملء البيانات المطلوبة =================
    function openPropertyModal(propertyId) {
        // البحث عن العقار المحدد بالـ ID جوه المصفوفة
        const property = propertiesData.find(p => p.id === propertyId);
        if (!property || !modal) return;

        // ملء عناصر المودال بالبيانات الصحيحة
        if (document.getElementById('modalImage')) {
            document.getElementById('modalImage').src = property.images[0];
            document.getElementById('modalImage').alt = property.title;
        }
        if (document.getElementById('modalTitle')) document.getElementById('modalTitle').innerText = property.title;
        if (document.getElementById('modalLocation')) document.getElementById('modalLocation').innerText = property.location;
        if (document.getElementById('modalBedrooms')) document.getElementById('modalBedrooms').innerText = property.bedrooms;
        if (document.getElementById('modalBathrooms')) document.getElementById('modalBathrooms').innerText = property.bathrooms;
        if (document.getElementById('modalArea')) document.getElementById('modalArea').innerText = property.area;
        if (document.getElementById('modalPrice')) document.getElementById('modalPrice').innerText = property.price;
        if (document.getElementById('modalDescription')) document.getElementById('modalDescription').innerText = property.description;

        // إظهار المودال للمستخدم
        modal.style.display = 'flex';
    }

    // ================= إغلاق المودال =================
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // يمنع تداخل الضغطات
            modal.style.display = 'none';
        });
    }

    // إغلاق المودال عند الضغط في أي مكان خارج محتوى الصندوق الأبيض
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // ================= منطق تشغيل صندوق البحث =================
    function filterSearchBox() {
        const selectedType = searchType.value;       // شقة، فيلا، قصر...
        const typedRooms = parseInt(searchRooms.value); // عدد الغرف المكتوب

        currentPropertiesList = propertiesData.filter(property => {
            // التحقق من نوع العقار
            const matchType = (selectedType === 'الكل' || property.category === selectedType);
            // التحقق من عدد الغرف (إذا ترك فارغاً يتخطى الفحص)
            const matchRooms = (!typedRooms || property.bedrooms === typedRooms);

            return matchType && matchRooms;
        });

        displayProperties(currentPropertiesList);
    }

    // تشغيل الفلترة التفاعلية فوراً عند تغيير النوع أو كتابة عدد الغرف
    if (searchType) searchType.addEventListener('change', filterSearchBox);
    if (searchRooms) searchRooms.addEventListener('input', filterSearchBox);
    if (searchBtn) searchBtn.addEventListener('click', filterSearchBox);


    // ================= منطق تشغيل أزرار التصفية السريعة السفلية =================
    filterOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            // تغيير الزر النشط إلكترونياً
            filterOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            const filterValue = option.getAttribute('data-filter');
            
            // تصفير الصندوق العلوي عند استخدام الفلتر السفلي لمنع التعارض
            if (searchType) searchType.value = "الكل";
            if (searchRooms) searchRooms.value = "";

            if (filterValue === 'الكل') {
                currentPropertiesList = [...propertiesData];
            } else {
                // الفلترة إما بناء على المعاملة (بيع/إيجار) أو تصنيف العقار (شقة/فيلا..)
                currentPropertiesList = propertiesData.filter(item => 
                    item.type === filterValue || item.category === filterValue
                );
            }
            displayProperties(currentPropertiesList);
        });
    });

    // عرض كل العقارات بشكل افتراضي عند فتح الموقع لأول مرة
    displayProperties(propertiesData);
});