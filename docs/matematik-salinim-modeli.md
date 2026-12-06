# Matematik katkısı — sıcaklık ve pH salınımının enerji ve verime etkisi

Bu model (`src/math/oscillationImpact.js`), sıcaklık ve pH değerlerinin hedef nominal noktadan sapması ile hedef bant dışına taşmasının elektrik güç tüketimi (kW) ve biyolojik reaksiyon verimi (%) üzerindeki etkisini hesaplar.

## Nominal referans değerleri

| Parametre | Varsayılan değer | Açıklama |
| --- | --- | --- |
| `nominalTempC` ($T_{\text{nom}}$) | `30,0 °C` | Hedef optimum sıcaklık (`28–32 °C` bandı, yarı bant `2,0 °C`) |
| `nominalPh` ($\text{pH}_{\text{nom}}$) | `2,5` | Hedef optimum pH (`2,0–3,0` bandı, yarı bant `0,5`) |
| `basePowerKw` ($P_0$) | `42,0 kW` | İdeal çalışma taban gücü |
| `nominalYieldPct` ($Y_0$) | `%80,0` | Baz reaksiyon verimi |

## Model katsayıları

| Katsayı | Değer | Birim | Açıklama |
| --- | --- | --- | --- |
| `alphaTemp` ($\alpha_T$) | `0,015` | $(°\text{C})^{-2}$ | Sıcaklık sapması karesel güç katsayısı |
| `alphaPh` ($\alpha_{\text{pH}}$) | `0,08` | $(\text{pH})^{-2}$ | pH sapması karesel güç katsayısı |
| `alphaInteraction` ($\alpha_{\text{int}}$) | `0,01` | $(°\text{C}\cdot\text{pH})^{-1}$ | Eşzamanlı sıcaklık–pH etkileşim katsayısı |
| `betaTempKw` ($\beta_T$) | `1,5` | $\text{kW}/°\text{C}$ | Sıcaklık bant aşımı ceza katsayısı |
| `betaPhKw` ($\beta_{\text{pH}}$) | `3,0` | $\text{kW}/\text{pH}$ | pH bant aşımı ceza katsayısı |
| `gammaTemp` ($\gamma_T$) | `0,02` | $(°\text{C})^{-2}$ | Sıcaklık sapması üstel verim düşüş hızı |
| `gammaPh` ($\gamma_{\text{pH}}$) | `0,18` | $(\text{pH})^{-2}$ | pH sapması üstel verim düşüş hızı |
| `deltaOverrunPct` ($\delta$) | `2,0` | $\%/\text{birim}$ | Hedef bant dışı aşım verim cezası |

## Formüller

Önce nominal noktadan sapmalar ve bant dışı aşımlar hesaplanır:

- $\Delta T = T - T_{\text{nom}}$, $\quad \Delta\text{pH} = \text{pH} - \text{pH}_{\text{nom}}$
- $a_T = \max(0,\ |\Delta T| - b_T)$, $\quad a_{\text{pH}} = \max(0,\ |\Delta\text{pH}| - b_{\text{pH}})$

**Güç tüketimi (kW):**

$$P(T,\text{pH}) = P_0 \cdot \left(1 + \alpha_T \Delta T^2 + \alpha_{\text{pH}} \Delta\text{pH}^2 + \alpha_{\text{int}} |\Delta T||\Delta\text{pH}|\right) + \beta_T a_T + \beta_{\text{pH}} a_{\text{pH}}$$

**Biyolojik reaksiyon verimi (%):**

$$Y(T,\text{pH}) = \operatorname{clamp}\!\left(Y_0 \cdot \exp\!\left(-(\gamma_T \Delta T^2 + \gamma_{\text{pH}} \Delta\text{pH}^2)\right) - \delta (a_T + a_{\text{pH}}),\ 0,\ 100\right)$$

## Örnek doğrulama tablosu

| Durum | Girdi ($T$, pH) | Güç $P$ (kW) | Ek güç $\Delta P$ (kW) | Verim $Y$ (%) | Verim kaybı (%) |
| --- | --- | --- | --- | --- | --- |
| Nominal | `30,0 °C`, `2,5` | `42,00` | `0,00` | `80,00` | `0,00` |
| İdeal bant sınırı | `32,0 °C`, `3,0` | `45,78` | `+3,78` | `70,60` | `9,40` |
| Bant dışı sapma | `35,0 °C`, `3,5` | `69,21` | `+27,21` | `33,53` | `46,47` |
