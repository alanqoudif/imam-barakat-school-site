// مثال على كيفية إظهار رابط اختيار المواد بناءً على نوع المستخدم
window.onload = function() {
    // استخدام الجلسات (Sessions) لجلب نوع المستخدم من السيرفر
    // هنا سنفترض أن نوع المستخدم تم تخزينه في متغير JavaScript
    // يمكنك تعديل هذا الجزء ليتوافق مع نظام الجلسات الخاص بك

    // مثال باستخدام AJAX لجلب نوع المستخدم من السيرفر
    fetch('get_user_type.php')
        .then(response => response.json())
        .then(data => {
            if (data.user_type === 'admin' || data.user_type === 'student') {
                document.getElementById('courses-link').style.display = 'block';
            }
        })
        .catch(error => console.error('Error:', error));
}






// تحديث حالة الأزرار (مفتوح / مغلق) لقارئات الشاشة
function updateExpandedState() {
    document.querySelectorAll('[aria-controls]').forEach(button => {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        button.setAttribute('aria-expanded', String(!panel.classList.contains('hidden')));
    });
}

// إظهار لوحة أو إخفاؤها، مع إخفاء اللوحات الأخرى المطابقة للمحدد
function togglePanel(panelId, otherPanels) {
    const panel = document.getElementById(panelId);
    const willOpen = panel.classList.contains('hidden');
    document.querySelectorAll(otherPanels).forEach(p => p.classList.add('hidden'));
    panel.classList.toggle('hidden', !willOpen);
    updateExpandedState();
    return willOpen;
}

// صفحة الهيئة الدراسية: الصفوف ثم المواد
function toggleSubBoxes(deptId) {
    togglePanel(deptId, '[id^="dept"], [id^="subdept"]');
}

function toggleLinkBoxes(subdeptId) {
    togglePanel(subdeptId, '[id^="subdept"]');
}

// صفحة الجداول المدرسية: جدول كل صف
function toggleSchedule(gradeId) {
    const isOpen = togglePanel(gradeId, 'section[id^="grade"]');
    document.getElementById('content').classList.toggle('hidden', isOpen);
}

// وظيفة لتسجيل الخروج
function logout() {
    // إزالة حالة تسجيل الدخول من المخزن المحلي أو الـ session
    localStorage.removeItem("loggedInUser"); // إذا كنت تستخدم localStorage لتخزين حالة المستخدم
    sessionStorage.removeItem("loggedInUser"); // إذا كنت تستخدم sessionStorage
    
    // إعادة توجيه المستخدم إلى صفحة تسجيل الدخول
    window.location.href = "login.html";
    }








    // دالة لعرض الجدول الدراسي للمستخدم
function displayUserSchedule() {
    var loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    var schedules = JSON.parse(localStorage.getItem("userSchedules"));
    
    if (loggedInUser && schedules) {
        var userSchedule = schedules[loggedInUser.username];
    
        if (userSchedule) {
            var tableBody = document.querySelector(".schedule-table tbody");
            tableBody.innerHTML = ""; // تنظيف الجدول الحالي
    
            // إنشاء الجدول بناءً على جدول المستخدم
            for (var day in userSchedule) {
                var row = document.createElement("tr");
    
                // اليوم
                var dayCell = document.createElement("td");
                dayCell.textContent = day;
                row.appendChild(dayCell);
    
                // الحصص
                var classCell = document.createElement("td");
                classCell.textContent = userSchedule[day][1] + " (" + userSchedule[day][0] + ")";
                row.appendChild(classCell);
    
                tableBody.appendChild(row);
            }
        } else {
            alert("لم يتم العثور على جدول دراسي لهذا المستخدم.");
        }
    }
    }
    
    // استدعاء الدالة عند تحميل الصفحة
    window.onload = function() {
    displayUserSchedule();
    };