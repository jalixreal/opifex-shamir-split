<div align="center">

# OPİFEX SHAMIR SPLIT

**Gizli anahtarları GF(256) Shamir Secret Sharing ile N parçaya bölen ve K parça ile birleştiren kripto CLI**

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Zero Deps](https://img.shields.io/badge/Dependencies-Zero-8B5CF6?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
[![Opifex](https://img.shields.io/badge/Web-opifex.com.tr-7C3AED?style=for-the-badge)](https://opifex.com.tr/)

</div>

---

## Önizleme

<div align="center">
  <img src="preview.svg" alt="OPİFEX SHAMIR SPLIT Önizleme" width="100%" />
</div>

## Özellikler

- **Gerçek GF(256) Matematiği:** Her bayt için rastgele polinom üretir ve Lagrange interpolasyonu ile çözer
- **K-of-N Eşik Güvenliği:** Örneğin 5 parçadan herhangi 3'ü olmadan tek bir bit bile çözülemez
- **Sıfır Bağımlılık:** Node.js yerleşik crypto.randomBytes ile kriptografik güvenlik

## Kullanım

```bash
node opifex_shamir.js split 5 3 "gizli-anahtar"
node opifex_shamir.js combine <parca1> <parca2> <parca3>
```

## Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.

---

<div align="center">

⚡ **[Opifex](https://opifex.com.tr/)** tarafından geliştirildi · **[opifex.com.tr](https://opifex.com.tr/)**

</div>
