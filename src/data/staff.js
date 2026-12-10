// Müəllim kollektivi.
// Şəkil: public/photos/staff/ qovluğunda, olduğu kimi (kəsilmir; ~800px kifayətdir). photo-ya fayl adını yazın.
// photo boşdursa şəkil sorğusu getmir, emoji göstərilir.
// color: kartın çərçivə rəngi (red, blue, green, sun, gold). Boşdursa sıra ilə avtomatik seçilir.
// caption: şəklin üzərində yazı yoxdursa, aşağıda lent kimi görünən mətn (AZ/RU).
export const staff = [
  { name: 'Arzu Əliyeva', photo: 'arzu-eliyeva.jpg', emoji: '👩‍💼', color: 'gold',
    role: { az: 'Akademiya rəhbəri', ru: 'Руководитель академии' },
    // Şəkildə vəzifə yazılmadığı üçün altda lent kimi göstərilir
    caption: { az: 'Akademiya Rəhbəri', ru: 'Руководитель академии' } },
  { name: 'Şəhla Xəlilova', photo: 'sehla-xelilova.jpg', emoji: '🧸',
    role: { az: 'Kiçik yaş qrupu müəllimi', ru: 'Педагог младшей возрастной группы' } },
  { name: 'Aynurə Muradova', photo: 'aynure-muradova.jpg', emoji: '📚',
    role: { az: 'Orta yaş qrupu müəllimi', ru: 'Педагог средней возрастной группы' } },
  { name: 'Elnarə Əliyeva', photo: 'elnare-eliyeva.jpg', emoji: '🎨',
    role: { az: 'Böyük yaş qrupu müəllimi', ru: 'Педагог старшей возрастной группы' } },
  { name: 'Aytən Əlizadə', photo: 'ayten-elizade.jpg', emoji: '🎒',
    role: { az: 'Məktəbəqədər qrup müəllimi', ru: 'Педагог подготовительной группы' } },
  { name: 'Aytən Muradova', photo: 'ayten-muradova.jpg', emoji: '🩺',
    role: { az: 'Tibb bacısı', ru: 'Медсестра' } },
]
