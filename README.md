# 📝 Görev Listem – React TODO Uygulaması

React ve Bootstrap 5 ile geliştirilmiş, görev ekleme, listeleme, güncelleme ve silme (CRUD) işlemlerini yapan bir görev takip uygulaması. Görevler tarayıcının LocalStorage'ında saklanır; sayfa yenilense de kaybolmaz.

**Canlı demo:** https://todo-app-e3st.netlify.app

![Uygulama ekran görüntüsü](screenshots/uygulama.png)

## Özellikler
- **Ekle:** Yeni görev oluşturma
- **Listele:** Tüm görevleri, toplam ve tamamlanan görev sayısıyla gösterme
- **Güncelle:** Görev metnini düzenleme ve görevi tamamlandı olarak işaretleme
- **Sil:** Görevi listeden kaldırma
- **Kalıcılık:** Görevler LocalStorage'da saklanır

## Kullanılan Teknolojiler
- React 19
- Vite
- Bootstrap 5
- LocalStorage

## Klasör Yapısı
```
src/
├── components/
│   ├── TodoForm.jsx   # Görev ekleme formu
│   ├── TodoItem.jsx   # Tek görev satırı (düzenle / tamamla / sil)
│   └── TodoList.jsx   # Görev listesi
├── pages/
│   └── Home.jsx       # Ana sayfa: durum yönetimi, CRUD ve LocalStorage
├── interfaces/
│   └── Todo.js        # Görev veri modeli
├── App.jsx
└── main.jsx
```

## Kurulum ve Çalıştırma
```
git clone https://github.com/ahmetfurkandemir4104/todo-app.git
cd todo-app
npm install
npm run dev
```
Uygulama `http://localhost:5173` adresinde açılır.

Yayın için derleme:
```
npm run build
```

## Hazırlayan
Ahmet Furkan Demir
